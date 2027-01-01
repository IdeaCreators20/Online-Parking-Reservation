import { query } from '../config/database.js';
export default {
  findForUser: (id,db) => query('SELECT * FROM wallets WHERE user_id=? FOR UPDATE',[id],db),
  balance: id => query('SELECT wallet_id AS walletId,balance,updated_at AS updatedAt FROM wallets WHERE user_id=?',[id]),
  create: (id,db) => query('INSERT INTO wallets(user_id,balance) VALUES(?,0)',[id],db),
  setBalance: (id,value,db) => query('UPDATE wallets SET balance=? WHERE wallet_id=?',[value,id],db)
};
