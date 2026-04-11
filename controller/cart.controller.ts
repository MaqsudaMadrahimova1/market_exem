import type { Request, Response } from 'express';
import { Cart } from '../model/cart.js';
import { Product } from '../model/product.js';
import { Wishlist } from '../model/wishlist.js'; 
export const addToCart = async (req: Request, res: Response) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const userId = (req as any).user.id; 

    let cartItem = await Cart.findOne({ where: { userId, productId } });

    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {

      cartItem = await Cart.create({ userId, productId, quantity });
    }

    await Wishlist.destroy({ 
      where: { userId, productId } 
    });

    res.status(201).json({ 
      message: "Mahsulot savatga qo'shildi va tanlanganlardan olib tashlandi", 
      cartItem 
    });

  } catch (error: any) {
    res.status(500).json({ 
      message: "Savatga qo'shishda xatolik yuz berdi", 
      error: error.message 
    });
  }
};

export const getMyCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    
    const cartItems = await Cart.findAll({
      where: { userId },
      include: [{ 
        model: Product, 
        attributes: ['name', 'price', 'discountPrice', 'image'] 
      }]
    });

    const totalAmount = cartItems.reduce((sum, item: any) => {
      const price = item.Product.discountPrice || item.Product.price;
      return sum + (price * item.quantity);
    }, 0);

    res.status(200).json({ cartItems, totalAmount });
  } catch (error: any) {
    res.status(500).json({ 
      message: "Savatni yuklashda xatolik", 
      error: error.message 
    });
  }
};