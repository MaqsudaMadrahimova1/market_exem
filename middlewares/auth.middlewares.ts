import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || "xullas_shu_kodlar";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: "Kirish rad etildi. Token topilmadi!" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    
    (req as any).user = decoded;
    
    next();
  } catch (error) {
    res.status(403).json({ message: "Token yaroqsiz yoki muddati o'tgan!" });
  }
};