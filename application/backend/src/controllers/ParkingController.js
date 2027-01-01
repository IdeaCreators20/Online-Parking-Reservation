import ParkingService from '../services/ParkingService.js';
import Traffic from '../models/Traffic.js';
import { asyncHandler } from '../utils/errors.js';
export default {
  getSpaces: asyncHandler(async(req,res)=>res.json({success:true,data:await ParkingService.getAllSpaces()})),
  getAvailableSpaces: asyncHandler(async(req,res)=>res.json({success:true,data:await ParkingService.getAvailableSpaces()})),
  updateSpaceStatus: asyncHandler(async(req,res)=>res.json({success:true,data:await ParkingService.updateSpaceStatus(req.params.id,req.body.status)})),
  getTariffs: asyncHandler(async(req,res)=>res.json({success:true,data:await ParkingService.getTariffs()})),
  updateTariff: asyncHandler(async(req,res)=>res.status(201).json({success:true,data:await ParkingService.updateTariff(req.body)})),
  getTraffic: asyncHandler(async(req,res)=>res.json({success:true,data:await Traffic.list()}))
};
