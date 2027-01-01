import { Router } from 'express';
import Vehicle from '../models/Vehicle.js';
import { authenticate } from '../middleware/auth.js';
import { asyncHandler,AppError } from '../utils/errors.js';
const router=Router(); router.use(authenticate);
router.get('/',asyncHandler(async(req,res)=>res.json({success:true,data:await Vehicle.list(req.user.user_id)})));
router.post('/',asyncHandler(async(req,res)=>{
  const plate=String(req.body.plate||'').trim().toUpperCase();
  if(!plate) throw new AppError('شماره پلاک الزامی است.');
  const result=await Vehicle.create(req.user.user_id,plate,req.body.model);
  res.status(201).json({success:true,data:{vehicleId:result.insertId,plate,model:req.body.model||null}});
}));
router.delete('/:id',asyncHandler(async(req,res)=>{
  const result=await Vehicle.remove(req.params.id,req.user.user_id);
  if(!result.affectedRows) throw new AppError('خودرو پیدا نشد یا در سوابق رزرو استفاده شده است.',409);
  res.json({success:true,message:'خودرو حذف شد.'});
}));
export default router;
