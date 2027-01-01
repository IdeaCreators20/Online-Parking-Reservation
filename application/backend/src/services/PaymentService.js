import { withTransaction, query } from '../config/database.js';
import Payment from '../models/Payment.js';
import WalletService from './WalletService.js';
import { AppError } from '../utils/errors.js';
export default {
  createPayment(data, db=null) {
    return Payment.create({userId:data.userId,reservationId:data.reservationId,amount:data.amount,type:data.type,method:data.method},db || undefined);
  },
  async processWalletPayment(paymentId, userId, db, description) {
    const [payment]=await Payment.find(paymentId,db);
    if(!payment || Number(payment.user_id)!==Number(userId)) throw new AppError('پرداخت پیدا نشد.',404);
    if(payment.payment_status==='SUCCESS') return {paymentId:Number(paymentId),status:'SUCCESS'};
    if(payment.payment_method!=='WALLET' || payment.payment_status!=='PENDING') throw new AppError('روش یا وضعیت پرداخت معتبر نیست.');
    await WalletService.changeBalance(userId,Number(payment.amount),'PAYMENT',Number(paymentId),description,db);
    await Payment.success(paymentId,`WALLET-${paymentId}`,db);
    return {paymentId:Number(paymentId),status:'SUCCESS'};
  },
  async verifyPayment(paymentId,requester=null) {
    if(process.env.PAYMENT_GATEWAY_MODE!=='mock') throw new AppError('اتصال درگاه واقعی هنوز پیکربندی نشده است.',503);
    return withTransaction(async db=>{
      const [p]=await Payment.find(paymentId,db);
      if(!p|| (requester && requester.role!=='ADMIN' && Number(p.user_id)!==Number(requester.user_id))) throw new AppError('پرداخت پیدا نشد.',404);
      if(p.payment_status==='SUCCESS') return {paymentId:Number(paymentId),status:'SUCCESS'};
      if(p.payment_status!=='PENDING') throw new AppError('این پرداخت قابل تأیید نیست.');
      if(p.payment_type==='INITIAL') { const [reservation]=await query('SELECT status,expires_at FROM reservations WHERE reservation_id=? FOR UPDATE',[p.reservation_id],db); if(!reservation || reservation.status!=='PENDING_PAYMENT' || new Date(reservation.expires_at)<new Date()) throw new AppError('مهلت پرداخت یا رزرو به پایان رسیده است.'); }
      await Payment.success(paymentId,`MOCK-${paymentId}-${Date.now()}`,db);
      if(p.payment_type==='TOPUP') {
        await WalletService.changeBalance(p.user_id,Number(p.amount),'DEPOSIT',Number(paymentId),'شارژ کیف پول از درگاه',db);
      } else if(p.payment_type==='INITIAL') {
        await query(`UPDATE reservations SET status='RESERVED',reserved_at=NOW(),expires_at=DATE_ADD(NOW(),INTERVAL ? MINUTE) WHERE reservation_id=? AND status='PENDING_PAYMENT'`,[Number(process.env.RESERVATION_GRACE_MINUTES||60),p.reservation_id],db);
        await query(`UPDATE parking_spaces ps JOIN reservations r ON r.space_id=ps.space_id SET ps.status='RESERVED' WHERE r.reservation_id=? AND r.status='RESERVED'`,[p.reservation_id],db);
      } else if(p.payment_type==='FINAL') {
        const [r]=await query('SELECT space_id FROM reservations WHERE reservation_id=?',[p.reservation_id],db);
        await query(`UPDATE reservations SET status='COMPLETED' WHERE reservation_id=?`,[p.reservation_id],db);
        await query(`UPDATE parking_spaces SET status='AVAILABLE' WHERE space_id=?`,[r.space_id],db);
        await query(`UPDATE traffic SET exit_at=NOW(),cost=(SELECT final_cost FROM reservations WHERE reservation_id=?),status='CLOSED' WHERE reservation_id=?`,[p.reservation_id,p.reservation_id],db);
      }
      return {paymentId:Number(paymentId),status:'SUCCESS'};
    });
  },
  async history(userId) { return Payment.history(userId); }
};
