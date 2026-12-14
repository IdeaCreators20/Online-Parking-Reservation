import { getUsers, saveUsers, setCurrentUser } from './parking.js';

const ADMIN = { username: 'admin', password: 'Admin@12345', name: 'مدیر سیستم', phone: '', role: 'admin' };
const hash = async (value) => {
  if (globalThis.crypto?.subtle) {
    const bytes = new TextEncoder().encode(value);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  return `local:${value}`;
};
export async function ensureAdmin() {
  const users = getUsers();
  if (!users.some(u => u.username === ADMIN.username)) {
    users.push({ ...ADMIN, passwordHash: await hash(ADMIN.password) });
    saveUsers(users);
  }
}
export async function login(username, password) {
  await ensureAdmin();
  const clean = username.trim().toLowerCase();
  const user = getUsers().find(u => u.username.toLowerCase() === clean);
  if (!user || user.passwordHash !== await hash(password)) throw new Error('نام کاربری یا رمز عبور اشتباه است.');
  const session = { username: user.username, name: user.name, role: user.role, phone: user.phone || '', authenticated: true, sessionVersion: 2 };
  setCurrentUser(session); return session;
}
export async function register({ name, phone, username, password }) {
  await ensureAdmin();
  const users = getUsers(); const clean = username.trim().toLowerCase();
  if (clean === 'admin' || users.some(u => u.username.toLowerCase() === clean)) throw new Error('این نام کاربری قبلاً استفاده شده است.');
  const user = { username: clean, name: name.trim(), phone: phone.trim(), role: 'user', passwordHash: await hash(password) };
  users.push(user); saveUsers(users);
  const session = { username: user.username, name: user.name, role: user.role, phone: user.phone, authenticated: true, sessionVersion: 2 };
  setCurrentUser(session); return session;
}
