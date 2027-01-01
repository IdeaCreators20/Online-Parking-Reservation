import { withTransaction, query } from '../config/database.js';
import Wallet from '../models/Wallet.js';
import Transaction from '../models/Transaction.js';
import { AppError } from '../utils/errors.js';
export default {
  async getBalance(userId) { const rows=await Wallet.balance(userId); return rows[0] || {balance:0}; },
  async getTransactions(userId) { return Transaction.list(userId); },
  async changeBalance(userId,amount,type,paymentId=null,description=null,db=null) {
    const execute=async conn=>{
      const rows=await Wallet.findForUser(userId,conn);
      if(!rows.length) throw new AppError('کیف پول پیدا نشد.',404);
      const wallet=rows[0], delta=type==='DEPOSIT'||type==='REFUND'?amount:-amount;
      const next=Number(wallet.balance)+delta;
      if(next<0) throw new AppError('موجودی کیف پول کافی نیست.',400);
      await Wallet.setBalance(wallet.wallet_id,next,conn);
      await Transaction.create({walletId:wallet.wallet_id,paymentId,type,amount,balanceAfter:next,description},conn);
      return next;
    };
    return db ? execute(db) : withTransaction(execute);
  },
  async deposit(userId,amount) {
    const value=Number(amount); if(!Number.isFinite(value)||value<10000) throw new AppError('مبلغ شارژ باید حداقل ۱۰٬۰۰۰ ریال باشد.');
    const p=await query(`INSERT INTO payments(user_id,reservation_id,amount,payment_type,payment_method,payment_status) VALUES(?,NULL,?,'TOPUP','GATEWAY','PENDING')`,[userId,value]);
    return {paymentId:p.insertId,amount:value,status:'PENDING'};
  }
};
