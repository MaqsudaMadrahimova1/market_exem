import type { Request, Response } from 'express'; 
import { Wishlist } from '../model/wishlist.js';

export const toggleWishlist = async (req: Request, res: Response) => {
  try {
    const { productId } = req.body;
    
  
    const userId = (req as any).user.id as number;
    const item = await Wishlist.findOne({ 
      where: { userId, productId } 
    });

    if (item) {
      await item.destroy();
      return res.status(200).json({ 
        status: 'removed', 
        message: "Saralanganlardan o'chirildi" 
      });
    }

    await Wishlist.create({ userId, productId });

    res.status(201).json({ 
      status: 'added', 
      message: "Saralanganlarga qo'shildi" 
    });

  } catch (error: any) {
    res.status(500).json({ 
      error: "Serverda xatolik yuz berdi", 
      details: error.message 
    });
  }
};