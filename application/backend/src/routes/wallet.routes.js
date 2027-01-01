import { Router } from 'express';
import WalletController from '../controllers/WalletController.js';
import { authenticate } from '../middleware/auth.js';
const router=Router(); router.use(authenticate);
router.get('/',WalletController.getBalance);
router.post('/deposit',WalletController.deposit);
router.get('/transactions',WalletController.getTransactions);
export default router;
