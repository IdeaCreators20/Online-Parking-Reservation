import PaymentService from '../services/PaymentService.js';
import { asyncHandler } from '../utils/errors.js';
export default {
  verifyPayment: asyncHandler(async(req,res)=>res.json({success:true,data:await PaymentService.verifyPayment(req.params.id,req.user)})),
  getPayments: asyncHandler(async(req,res)=>res.json({success:true,data:await PaymentService.history(req.user.user_id)}))
};
