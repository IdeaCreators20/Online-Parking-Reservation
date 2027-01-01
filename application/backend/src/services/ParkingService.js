import ParkingSpace from '../models/ParkingSpace.js';
import { withTransaction } from '../config/database.js';
import Tariff from '../models/Tariff.js';
import { AppError } from '../utils/errors.js';
export default {
  getAllSpaces: () => ParkingSpace.all(),
  getAvailableSpaces: async () => (await ParkingSpace.all()).filter(s=>s.status==='AVAILABLE'),
  async getSpaceStatus(id) { const s=(await ParkingSpace.all()).find(x=>x.spaceId===Number(id)); if(!s) throw new AppError('جایگاه پیدا نشد.',404); return s.status; },
  async updateSpaceStatus(id,status) {
    if(!['AVAILABLE','OUT_OF_SERVICE'].includes(status)) throw new AppError('وضعیت درخواستی معتبر نیست.');
    const space=(await ParkingSpace.all()).find(s=>s.spaceId===Number(id));
    if(!space) throw new AppError('جایگاه پیدا نشد.',404);
    if(space.status==='RESERVED'||space.status==='OCCUPIED') throw new AppError('وضعیت جایگاه دارای رزرو فعال را نمی‌توان دستی تغییر داد.');
    const result=await ParkingSpace.updateStatus(id,status); if(!result.affectedRows) throw new AppError('وضعیت جایگاه تغییر کرده است؛ صفحه را تازه‌سازی کنید.',409); return {spaceId:Number(id),status};
  },
  getTariffs: () => Tariff.all(),
  async updateTariff(data) {
    const first=Number(data.firstHourPrice), extra=Number(data.additionalHourPrice);
    if(!Number.isFinite(first)||first<=0||!Number.isFinite(extra)||extra<0) throw new AppError('مقادیر تعرفه معتبر نیستند.');
    await withTransaction(db=>Tariff.create({firstHourPrice:first,additionalHourPrice:extra},db));
    const rows=await Tariff.active(); return rows[0];
  }
};
