import { query } from '../config/database.js';
export default {
  create: (d,db) => query(`INSERT INTO payments(user_id,reservation_id,amount,payment_type,payment_method,payment_status) VALUES(?,?,?,?,?,'PENDING')`,
    [d.userId,d.reservationId || null,d.amount,d.type,d.method || 'GATEWAY'],db),
  find: (id,db) => query('SELECT * FROM payments WHERE payment_id=? FOR UPDATE',[id],db),
  history: userId => query('SELECT payment_id AS paymentId,reservation_id AS reservationId,amount,payment_type AS type,payment_method AS method,payment_status AS status,gateway_reference AS transactionReference,paid_at AS paidAt,created_at AS createdAt FROM payments WHERE user_id=? ORDER BY created_at DESC',[userId]),
  success: (id,ref,db) => query(`UPDATE payments SET payment_status='SUCCESS',gateway_reference=?,paid_at=NOW() WHERE payment_id=?`,[ref,id],db)
};
