import { query } from '../config/database.js';
export default {
  findByUsername: username => query('SELECT * FROM users WHERE username=? LIMIT 1',[username]),
  findById: id => query('SELECT user_id AS userId,name,phone,username,role,created_at AS createdAt FROM users WHERE user_id=?',[id]),
  create: (data, db) => query('INSERT INTO users(name,phone,username,password_hash,role) VALUES(?,?,?,?,?)',[data.name,data.phone,data.username,data.passwordHash,data.role || 'USER'],db)
};
