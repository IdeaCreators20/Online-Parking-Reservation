import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { withTransaction } from '../config/database.js';
import User from '../models/User.js';
import { query } from '../config/database.js';
import { AppError } from '../utils/errors.js';

const publicUser = u => ({ userId:u.user_id ?? u.userId, name:u.name, phone:u.phone, username:u.username, role:u.role });
export default {
  async register({name,phone,username,password}) {
    name=String(name||'').trim(); phone=String(phone||'').replace(/\s/g,''); username=String(username||'').trim().toLowerCase();
    if (!name || !phone || !username || !password) throw new AppError('تمام فیلدها الزامی هستند.');
    if (!/^09\d{9}$/.test(phone)) throw new AppError('شماره موبایل معتبر نیست.');
    if (!/^[a-zA-Z0-9_.-]{3,30}$/.test(username)) throw new AppError('نام کاربری باید ۳ تا ۳۰ کاراکتر و شامل حروف انگلیسی یا عدد باشد.');
    if (password.length < 6) throw new AppError('رمز عبور باید حداقل ۶ کاراکتر باشد.');
    const exists = await query('SELECT user_id FROM users WHERE username=? OR phone=?',[username,phone]);
    if (exists.length) throw new AppError('نام کاربری یا شماره موبایل قبلاً ثبت شده است.',409);
    const passwordHash=await bcrypt.hash(password,12);
    const userId=await withTransaction(async db=>{
      const result=await User.create({name,phone,username,passwordHash,role:'USER'},db);
      await query('INSERT INTO wallets(user_id,balance) VALUES(?,0)',[result.insertId],db);
      return result.insertId;
    });
    const [user]=await User.findById(userId);
    return this.issue(user);
  },
  async login({username,password}) {
    const rows=await User.findByUsername(String(username||'').trim().toLowerCase());
    if (!rows.length || !(await bcrypt.compare(String(password||''),rows[0].password_hash))) throw new AppError('نام کاربری یا رمز عبور اشتباه است.',401);
    if (!rows[0].is_active) throw new AppError('حساب کاربری غیرفعال است.',403);
    return this.issue(rows[0]);
  },
  issue(user) {
    const token=jwt.sign({userId:user.user_id ?? user.userId},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'1d'});
    return {token,user:publicUser(user)};
  },
  async me(id) { const rows=await User.findById(id); return rows[0]; }
};
