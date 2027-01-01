import WalletService from '../services/WalletService.js';
import { asyncHandler } from '../utils/errors.js';
export default {
  getBalance: asyncHandler(async(req,res)=>res.json({success:true,data:await WalletService.getBalance(req.user.user_id)})),
  deposit: asyncHandler(async(req,res)=>res.status(201).json({success:true,data:await WalletService.deposit(req.user.user_id,req.body.amount)})),
  getTransactions: asyncHandler(async(req,res)=>res.json({success:true,data:await WalletService.getTransactions(req.user.user_id)}))
};
