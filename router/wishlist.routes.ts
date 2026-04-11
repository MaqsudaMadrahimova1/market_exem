import { Router } from 'express';
import { toggleWishlist } from '../controller/wishlist.controller.js';
import { authMiddleware } from '../middlewares/auth.middlewares.js';

const wishlistRouter = Router();

wishlistRouter.post('/toggle', authMiddleware, toggleWishlist);

export default wishlistRouter;