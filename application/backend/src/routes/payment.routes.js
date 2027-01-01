import { Router } from 'express';
import PaymentController from '../controllers/PaymentController.js';
import { authenticate } from '../middleware/auth.js';
const router=Router(); router.use(authenticate);
router.get('/',PaymentController.getPayments);
router.post('/:id/verify',PaymentController.verifyPayment);
export default router;
