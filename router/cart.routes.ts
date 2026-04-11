import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middlewares.js';
import { addToCart, getMyCart } from '../controller/cart.controller.js';

const cartRouter = Router();

cartRouter.post('/add', authMiddleware, addToCart);
cartRouter.get('/my', authMiddleware, getMyCart);

export default cartRouter;