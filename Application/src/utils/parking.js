const DATA_KEY = 'parasten_parking_data';
const USERS_KEY = 'parking_users';
const CURRENT_USER_KEY = 'parking_user';

const now = () => new Date().toISOString();
const read = (key, fallback) => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
};
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

export function getUsers() { return read(USERS_KEY, []); }
export function saveUsers(users) { write(USERS_KEY, users); }
export function getCurrentUser() { const user = read(CURRENT_USER_KEY, null); return user?.authenticated === true && user?.sessionVersion === 2 ? user : null; }
export function setCurrentUser(user) { write(CURRENT_USER_KEY, user); }
export function logout() { localStorage.removeItem(CURRENT_USER_KEY); }

export function getData() {
  let data = read(DATA_KEY, null);
  if (!data || !Array.isArray(data.spots)) {
    data = {
      spots: ['free','occupied','free','free','free','occupied','occupied','occupied','free','free','free','free','occupied','free','reserved','reserved','free','occupied','free','repair','occupied','occupied','repair','free','occupied','repair','reserved','free','occupied','free','occupied','free','occupied','free','reserved','occupied','free','occupied','free','repair','occupied','free','free','occupied','free','occupied','free','reserved','occupied','free'].map((status, i) => ({ id: `P${String(i + 1).padStart(2, '0')}`, status, note: '' })),
      vehicles: [], reservations: [], transactions: [], traffic: [], walletBalances: {},
    };
    write(DATA_KEY, data);
  }
  data.vehicles ||= []; data.reservations ||= []; data.transactions ||= []; data.traffic ||= []; data.walletBalances ||= {};
  return data;
}
export function saveData(data) { write(DATA_KEY, data); window.dispatchEvent(new Event('parking-data-updated')); }
export function subscribeData(callback) {
  window.addEventListener('storage', callback);
  window.addEventListener('parking-data-updated', callback);
  return () => { window.removeEventListener('storage', callback); window.removeEventListener('parking-data-updated', callback); };
}
export function normalizeDigits(value) {
  return String(value ?? '').replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}
export function formatMoney(value) { return new Intl.NumberFormat('fa-IR').format(Number(value) || 0); }
export function getUserVehicles(username) { return getData().vehicles.filter(v => v.owner === username); }
export function addVehicle(vehicle, username) {
  const data = getData();
  const plate = `${vehicle.part2}-${vehicle.letter}-${vehicle.part3}-${vehicle.region}`;
  if (data.vehicles.some(v => v.owner === username && v.plate === plate)) throw new Error('این خودرو قبلاً ثبت شده است.');
  const item = { id: crypto.randomUUID(), owner: username, ...vehicle, plate, createdAt: now() };
  data.vehicles.push(item); saveData(data); return item;
}
export function deleteVehicle(id, username) {
  const data = getData();
  if (data.reservations.some(r => r.vehicleId === id && r.status === 'active')) throw new Error('ابتدا رزرو فعال این خودرو را لغو کنید.');
  data.vehicles = data.vehicles.filter(v => v.id !== id || v.owner !== username); saveData(data);
}
export function getActiveReservation(username) { return getData().reservations.find(r => r.username === username && r.status === 'active') || null; }
export function createReservation(username, vehicleId, spotId, hours) {
  const data = getData();
  const vehicle = data.vehicles.find(v => v.id === vehicleId && v.owner === username);
  const spot = data.spots.find(s => s.id === spotId);
  if (!vehicle) throw new Error('خودروی انتخاب‌شده معتبر نیست.');
  if (!spot || spot.status !== 'free') throw new Error('این جای پارک دیگر آزاد نیست.');
  if (data.reservations.some(r => r.username === username && r.status === 'active')) throw new Error('شما یک رزرو فعال دارید.');
  const price = Number(hours) * 50000;
  const reservation = { id: crypto.randomUUID(), username, vehicleId, vehiclePlate: vehicle.plate, spotId, hours: Number(hours), price, status: 'active', createdAt: now(), expiresAt: new Date(Date.now() + Number(hours) * 3600000).toISOString() };
  spot.status = 'reserved';
  data.reservations.unshift(reservation);
  data.traffic.unshift({ id: reservation.id, username, driver: getUsers().find(u => u.username === username)?.name || username, plate: vehicle.plate, spotId, type: 'رزرو آنلاین', status: 'در حال توقف', entryAt: reservation.createdAt, exitAt: null, cost: price, reservationId: reservation.id });
  saveData(data); return reservation;
}
export function cancelReservation(id, username) {
  const data = getData();
  const reservation = data.reservations.find(r => r.id === id && r.username === username && r.status === 'active');
  if (!reservation) throw new Error('رزرو فعال پیدا نشد.');
  reservation.status = 'cancelled'; reservation.cancelledAt = now();
  const spot = data.spots.find(s => s.id === reservation.spotId);
  if (spot?.status === 'reserved') spot.status = 'free';
  const traffic = data.traffic.find(t => t.id === id); if (traffic) traffic.status = 'لغو شده';
  saveData(data);
}
export function getUserHistory(username) {
  const data = getData();
  return [...data.reservations.filter(r => r.username === username), ...data.transactions.filter(t => t.username === username)]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}
export function getBalance(username) { return Number(getData().walletBalances[username] || 0); }
export function addWalletCredit(username, amount) {
  const data = getData(); const value = Number(amount);
  if (!Number.isFinite(value) || value < 10000) throw new Error('مبلغ باید حداقل ۱۰٬۰۰۰ ریال باشد.');
  data.walletBalances[username] = Number(data.walletBalances[username] || 0) + value;
  data.transactions.unshift({ id: crypto.randomUUID(), username, type: 'شارژ کیف پول', amount: value, status: 'موفق', createdAt: now() });
  saveData(data); return data.walletBalances[username];
}
export function updateSpotStatus(spotId, status) {
  const data = getData(); const spot = data.spots.find(s => s.id === spotId);
  if (!spot) throw new Error('جای پارک پیدا نشد.');
  if (status === 'free' && data.reservations.some(r => r.spotId === spotId && r.status === 'active')) throw new Error('برای آزاد کردن این جایگاه ابتدا رزرو فعال را لغو کنید.');
  spot.status = status; saveData(data);
}
export function upsertTraffic(item) {
  const data = getData();
  if (item.id) { const index = data.traffic.findIndex(t => t.id === item.id); if (index >= 0) data.traffic[index] = { ...data.traffic[index], ...item }; }
  else data.traffic.unshift({ ...item, id: crypto.randomUUID(), entryAt: now() });
  saveData(data);
}
export function deleteTraffic(id) { const data = getData(); data.traffic = data.traffic.filter(t => t.id !== id); const reservation = data.reservations.find(r => r.id === id && r.status === 'active'); if (reservation) { reservation.status = 'cancelled'; reservation.cancelledAt = now(); const spot = data.spots.find(s => s.id === reservation.spotId); if (spot?.status === 'reserved') spot.status = 'free'; } saveData(data); }
export function getAdminStats() {
  const data = getData();
  return {
    free: data.spots.filter(s => s.status === 'free').length,
    occupied: data.spots.filter(s => s.status === 'occupied').length,
    reserved: data.spots.filter(s => s.status === 'reserved').length,
    repair: data.spots.filter(s => s.status === 'repair').length,
    income: data.transactions.reduce((sum, t) => sum + (t.type === 'شارژ کیف پول' ? t.amount : 0), 0),
    active: data.traffic.filter(t => t.status === 'در حال توقف').length,
  };
}
