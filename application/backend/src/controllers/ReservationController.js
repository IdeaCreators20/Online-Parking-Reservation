import ReservationService from '../services/ReservationService.js';
import { asyncHandler } from '../utils/errors.js';
export default {
  createReservation: asyncHandler(async(req,res)=>res.status(201).json({success:true,data:await ReservationService.createReservation(req.user.user_id,req.body)})),
  cancelReservation: asyncHandler(async(req,res)=>res.json({success:true,data:await ReservationService.cancelReservation(req.params.id,req.user.user_id)})),
  getReservations: asyncHandler(async(req,res)=>{
    const data=req.user.role==='ADMIN'?await ReservationService.getAllReservations():await ReservationService.getUserReservations(req.user.user_id);
    res.json({success:true,data});
  }),
  registerEntry: asyncHandler(async(req,res)=>res.json({success:true,data:await ReservationService.registerEntry(req.params.id,req.user.user_id)})),
  registerExit: asyncHandler(async(req,res)=>res.json({success:true,data:await ReservationService.registerExit(req.params.id,req.user.user_id,req.body.paymentMethod||'WALLET')}))
};
