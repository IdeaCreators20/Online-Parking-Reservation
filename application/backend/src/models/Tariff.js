import { query } from '../config/database.js';
export default {
  active: db => query('SELECT * FROM tariffs WHERE is_active=1 AND effective_from<=NOW() AND (effective_until IS NULL OR effective_until>NOW()) ORDER BY effective_from DESC LIMIT 1',[],db),
  all: () => query('SELECT * FROM tariffs ORDER BY created_at DESC'),
  async create(d,db) {
    await query('UPDATE tariffs SET is_active=0,effective_until=NOW() WHERE is_active=1',[],db);
    return query('INSERT INTO tariffs(first_hour_price,additional_hour_price,effective_from,is_active) VALUES(?,?,?,1)',[d.firstHourPrice,d.additionalHourPrice,d.effectiveFrom || new Date()],db);
  }
};
