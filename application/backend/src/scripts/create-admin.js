import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { query } from '../config/database.js';
dotenv.config();
const [,,name='مدیر سیستم',phone='09000000000',username='admin',password='Admin@12345']=process.argv;
try {
  const hash=await bcrypt.hash(password,12);
  await query(`INSERT INTO users(name,phone,username,password_hash,role) VALUES(?,?,?,?,'ADMIN')
    ON DUPLICATE KEY UPDATE name=VALUES(name),password_hash=VALUES(password_hash),role='ADMIN',is_active=1`,
    [name,phone,username.toLowerCase(),hash]);
  const rows=await query('SELECT user_id FROM users WHERE username=?',[username.toLowerCase()]);
  await query('INSERT IGNORE INTO wallets(user_id,balance) VALUES(?,0)',[rows[0].user_id]);
  console.log(`Admin ready. Username: ${username}`);
  process.exit(0);
} catch(e) { console.error(e); process.exit(1); }
