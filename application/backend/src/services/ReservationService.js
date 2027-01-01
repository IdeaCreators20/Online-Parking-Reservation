import { withTransaction, query } from '../config/database.js';
import Reservation from '../models/Reservation.js';
import ParkingSpace from '../models/ParkingSpace.js';
import Tariff from '../models/Tariff.js';
import PaymentService from './PaymentService.js';
import { AppError } from '../utils/errors.js';
import Vehicle from '../models/Vehicle.js';

const INITIAL_MINUTES=Number(process.env.RESERVATION_GRACE_MINUTES||60);
const roundHours=ms=>Math.max(1,Math.ceil(ms/3600000));
const cost=(hours,first,extra)=>Number(first)+(Math.max(0,hours-1)*Number(extra));

export default {
  async createReservation(userId,{vehicleId,spaceId,paymentMethod='GATEWAY'}) {
    if(!['WALLET','GATEWAY'].includes(paymentMethod)) throw new AppError('روش پرداخت معتبر نیست.');
    return withTransaction(async db=>{
      const [vehicle]=await Vehicle.findOwned(vehicleId,userId,db);
      if(!vehicle) throw new AppError('خودروی انتخاب‌شده متعلق به شما نیست.',404);
      const [space]=await ParkingSpace.find(spaceId,db);
      if(!space||space.status!=='AVAILABLE') throw new AppError('این جایگاه دیگر آزاد نیست.',409);
      const [active]=await query(`SELECT reservation_id FROM reservations WHERE user_id=? AND status IN ('PENDING_PAYMENT','RESERVED','OCCUPIED') LIMIT 1 FOR UPDATE`,[userId],db);
      if(active) throw new AppError('شما در حال حاضر یک رزرو فعال دارید.');
      const [tariff]=await Tariff.active(db);
      if(!tariff) throw new AppError('تعرفه فعالی برای پارکینگ تعریف نشده است.',503);
      const created=await Reservation.create({userId,vehicleId,spaceId,tariffId:tariff.tariff_id,firstHourPrice:tariff.first_hour_price,additionalHourPrice:tariff.additional_hour_price},db);
      const reservationId=created.insertId;
      await query(`UPDATE reservations SET expires_at=DATE_ADD(NOW(),INTERVAL 15 MINUTE) WHERE reservation_id=?`,[reservationId],db);
      await query(`UPDATE parking_spaces SET status='RESERVED' WHERE space_id=?`,[spaceId],db);
      const payment=await PaymentService.createPayment({userId,reservationId,amount:tariff.first_hour_price,type:'INITIAL',method:paymentMethod},db);
      if(paymentMethod==='WALLET') {
        await PaymentService.processWalletPayment(payment.insertId,userId,db,'پرداخت اولیه رزرو');
        await query(`UPDATE reservations SET status='RESERVED',reserved_at=NOW(),expires_at=DATE_ADD(NOW(),INTERVAL ? MINUTE) WHERE reservation_id=?`,[INITIAL_MINUTES,reservationId],db);
        await query(`UPDATE parking_spaces SET status='RESERVED' WHERE space_id=?`,[spaceId],db);
      }
      return {reservationId,paymentId:payment.insertId,amount:Number(tariff.first_hour_price),paymentStatus:paymentMethod==='WALLET'?'SUCCESS':'PENDING',message:paymentMethod==='WALLET'?'رزرو با موفقیت ثبت شد.':'برای تکمیل رزرو، پرداخت را تأیید کنید.'};
    });
  },
  getUserReservations: userId=>Reservation.byUser(userId),
  getAllReservations: ()=>Reservation.all(),
  async cancelReservation(reservationId,userId) {
    return withTransaction(async db=>{
      const [r]=await Reservation.find(reservationId,db);
      if(!r||Number(r.user_id)!==Number(userId)) throw new AppError('رزرو پیدا نشد.',404);
      if(r.status!=='RESERVED') throw new AppError('فقط رزرو در انتظار مراجعه قابل لغو است.');
      await query(`UPDATE reservations SET status='CANCELLED' WHERE reservation_id=?`,[reservationId],db);
      await query(`UPDATE parking_spaces SET status='AVAILABLE' WHERE space_id=? AND status='RESERVED'`,[r.space_id],db);
      return {reservationId,status:'CANCELLED'};
    });
  },
  async expireReservations() {
    await withTransaction(async db=>{
      const expired=await query(`SELECT reservation_id,space_id FROM reservations WHERE status IN ('PENDING_PAYMENT','RESERVED') AND expires_at<NOW() FOR UPDATE`,[],db);
      for(const r of expired) {
        await query(`UPDATE reservations SET status=IF(status='PENDING_PAYMENT','CANCELLED','EXPIRED') WHERE reservation_id=?`,[r.reservation_id],db);
        await query(`UPDATE parking_spaces SET status='AVAILABLE' WHERE space_id=? AND status='RESERVED'`,[r.space_id],db);
      }
    });
  },
  async registerEntry(reservationId,adminId) {
    return withTransaction(async db=>{
      const [r]=await Reservation.find(reservationId,db);
      if(!r||r.status!=='RESERVED') throw new AppError('رزرو معتبر و تأییدشده‌ای برای ورود وجود ندارد.');
      if(new Date(r.expires_at)<new Date()) throw new AppError('مهلت مراجعه به پایان رسیده است.');
      await query(`UPDATE reservations SET status='OCCUPIED',actual_entry=NOW(),entry_by_admin_id=? WHERE reservation_id=?`,[adminId,reservationId],db);
      await query(`UPDATE parking_spaces SET status='OCCUPIED' WHERE space_id=?`,[r.space_id],db);
      await query(`INSERT INTO traffic(reservation_id,entry_at,status) VALUES(?,NOW(),'OPEN')`,[reservationId],db);
      return {reservationId,status:'OCCUPIED'};
    });
  },
  async registerExit(reservationId,adminId,paymentMethod='WALLET') {
    return withTransaction(async db=>{
      const [r]=await Reservation.find(reservationId,db);
      if(!r||r.status!=='OCCUPIED') throw new AppError('خودرویی با این رزرو در پارکینگ حضور ندارد.');
      if(!['WALLET','GATEWAY'].includes(paymentMethod)) throw new AppError('روش پرداخت معتبر نیست.');
      const hours=roundHours(Date.now()-new Date(r.reserved_at).getTime());
      const total=cost(hours,r.first_hour_price,r.additional_hour_price);   
	const initialRows = await query(
	  `SELECT COALESCE(SUM(amount),0) AS paid
	   FROM payments
	   WHERE reservation_id=?
	   AND payment_type='INITIAL'
	   AND payment_status='SUCCESS'`,
	  [reservationId], db);
	const initialPaid = Number(initialRows[0]?.paid ?? 0);
	const remaining = Math.max(0, total - initialPaid);
	const payment=remaining>0 ? await PaymentService.createPayment({userId:r.user_id,reservationId,amount:remaining,type:'FINAL',method:paymentMethod},db) : null;
      await query(`UPDATE reservations SET actual_exit=NOW(),exit_by_admin_id=?,final_cost=? WHERE reservation_id=?`,[adminId,total,reservationId],db);
      if(paymentMethod==='WALLET' || remaining===0) {
        if(payment) await PaymentService.processWalletPayment(payment.insertId,r.user_id,db,'تسویه نهایی رزرو');
        await query(`UPDATE reservations SET status='COMPLETED' WHERE reservation_id=?`,[reservationId],db);
        await query(`UPDATE parking_spaces SET status='AVAILABLE' WHERE space_id=?`,[r.space_id],db);
        await query(`UPDATE traffic SET exit_at=NOW(),cost=?,status='CLOSED' WHERE reservation_id=?`,[total,reservationId],db);
      }
      return {reservationId,paymentId:payment?.insertId || null,totalCost:total,initialPaid,remaining,paymentStatus:paymentMethod==='WALLET'?'SUCCESS':(remaining>0?'PENDING':'SUCCESS')};
    });
  }
};
