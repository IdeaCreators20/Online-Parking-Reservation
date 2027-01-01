import AuthService from '../services/AuthService.js';
import { asyncHandler } from '../utils/errors.js';
export default {
  register: asyncHandler(async(req,res)=>res.status(201).json({success:true,data:await AuthService.register(req.body)})),
  login: asyncHandler(async(req,res)=>res.json({success:true,data:await AuthService.login(req.body)})),
  me: asyncHandler(async(req,res)=>res.json({success:true,data:await AuthService.me(req.user.user_id)}))
};
