import { query } from '../config/database.js';
export default {
  findOwned: (id,userId,db) => query('SELECT * FROM vehicles WHERE vehicle_id=? AND user_id=?',[id,userId],db),
  list: userId => query('SELECT vehicle_id AS vehicleId,user_id AS userId,plate,model,created_at AS createdAt FROM vehicles WHERE user_id=? ORDER BY vehicle_id DESC',[userId]),
  create: (userId, plate, model) => query('INSERT INTO vehicles(user_id,plate,model) VALUES(?,?,?)',[userId,plate,model || null]),
  remove: (id,userId) => query(`DELETE FROM vehicles WHERE vehicle_id=? AND user_id=? AND NOT EXISTS (SELECT 1 FROM reservations WHERE vehicle_id=? )`,[id,userId,id])
};
