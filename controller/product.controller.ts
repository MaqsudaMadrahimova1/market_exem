import type { Request, Response } from 'express';
import { Product } from '../model/product.js';
import { Category } from '../model/category.js';

export const getProducts = async (req: Request, res: Response) => {
  try {
    const { category, isFlashSale } = req.query;
    let filter: any = {};

    if (category) filter.categoryId = category;
    if (isFlashSale) filter.isFlashSale = true;

    const products = await Product.findAll({
      where: filter,
      include: [{ model: Category, as: 'category', attributes: ['name'] }],
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json(products);
  } catch (error: any) {
    res.status(500).json({ message: "Mahsulotlarni yuklashda xatolik", error: error.message });
  }
};