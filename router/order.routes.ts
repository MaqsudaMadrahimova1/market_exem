import { Router } from 'express';
import { createOrder } from '../controller/order.controller.js';
import { authMiddleware } from '../middlewares/auth.middlewares.js';

const orderRouter = Router();
orderRouter.post('/place-order', authMiddleware, createOrder);

export default orderRouter;