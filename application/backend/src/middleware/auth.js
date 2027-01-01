import jwt from 'jsonwebtoken';
import { query } from '../config/database.js';
import { AppError } from '../utils/errors.js';

export async function authenticate(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) throw new AppError('ابتدا وارد حساب کاربری شوید.', 401);
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const users = await query('SELECT user_id, name, phone, username, role FROM users WHERE user_id=? AND is_active=1', [payload.userId]);
    if (!users.length) throw new AppError('حساب کاربری معتبر نیست.', 401);
    req.user = users[0];
    next();
  } catch (error) {
    next(error instanceof AppError ? error : new AppError('نشست شما معتبر نیست؛ دوباره وارد شوید.', 401));
  }
}
export const requireAdmin = (req, res, next) => {
  if (req.user?.role !== 'ADMIN') return next(new AppError('دسترسی مدیر لازم است.', 403));
  next();
};
