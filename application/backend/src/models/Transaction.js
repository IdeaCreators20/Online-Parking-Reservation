import { query } from '../config/database.js';
export default {
  create: (d,db) => query(`INSERT INTO wallet_transactions(wallet_id,payment_id,transaction_type,amount,balance_after,transaction_status,description) VALUES(?,?,?,?,?,?,?)`,
    [d.walletId,d.paymentId || null,d.type,d.amount,d.balanceAfter,d.status || 'SUCCESS',d.description || null],db),
  list: userId => query(`SELECT wt.transaction_id AS transactionId,wt.transaction_type AS type,wt.amount,wt.balance_after AS balanceAfter,wt.transaction_status AS status,wt.description,wt.created_at AS createdAt FROM wallet_transactions wt JOIN wallets w ON w.wallet_id=wt.wallet_id WHERE w.user_id=? ORDER BY wt.created_at DESC`,[userId])
};
