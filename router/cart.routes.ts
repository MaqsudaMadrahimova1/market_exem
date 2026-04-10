import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middlewares.js';
import { addToCart, getMyCart } from '../controller/cart.controller.js';

const router = Router();

router.post('/add', authMiddleware, addToCart);
router.get('/my', authMiddleware, getMyCart);

export default router;