import { query } from '../config/database.js';
export default {
  list: () => query(`SELECT t.traffic_id AS trafficId,t.reservation_id AS reservationId,t.entry_at AS entryAt,t.exit_at AS exitAt,t.cost,t.status,r.status AS reservationStatus,u.name AS driver,v.plate,ps.space_code AS spaceNumber FROM traffic t JOIN reservations r ON r.reservation_id=t.reservation_id JOIN users u ON u.user_id=r.user_id JOIN vehicles v ON v.vehicle_id=r.vehicle_id JOIN parking_spaces ps ON ps.space_id=r.space_id ORDER BY t.traffic_id DESC`)
};
