import { query } from '../config/database.js';
export default {
  find: (id, db) => query('SELECT * FROM reservations WHERE reservation_id=? FOR UPDATE',[id],db),
  byUser: id => query(`SELECT r.*, ps.space_code, v.plate FROM reservations r JOIN parking_spaces ps ON ps.space_id=r.space_id JOIN vehicles v ON v.vehicle_id=r.vehicle_id WHERE r.user_id=? ORDER BY r.created_at DESC`,[id]),
  all: () => query(`SELECT r.*,u.name,u.phone,v.plate,ps.space_code FROM reservations r JOIN users u ON u.user_id=r.user_id JOIN vehicles v ON v.vehicle_id=r.vehicle_id JOIN parking_spaces ps ON ps.space_id=r.space_id ORDER BY r.created_at DESC`),
  create: (d,db) => query(`INSERT INTO reservations(user_id,vehicle_id,space_id,tariff_id,first_hour_price,additional_hour_price,status) VALUES(?,?,?,?,?,?, 'PENDING_PAYMENT')`,[d.userId,d.vehicleId,d.spaceId,d.tariffId,d.firstHourPrice,d.additionalHourPrice],db)
};
