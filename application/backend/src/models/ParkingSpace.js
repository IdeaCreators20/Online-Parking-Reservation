import { query } from '../config/database.js';
export default {
  all: () => query('SELECT space_id AS spaceId,space_code AS spaceNumber,status,note FROM parking_spaces ORDER BY space_id'),
  find: (id, db) => query('SELECT * FROM parking_spaces WHERE space_id=? FOR UPDATE',[id],db),
  updateStatus: (id,status) => query(`UPDATE parking_spaces SET status=? WHERE space_id=? AND status IN ('AVAILABLE','OUT_OF_SERVICE')`,[status,id])
};
