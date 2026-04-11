import {type Request, type Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../model/user.js';

const JWT_SECRET = process.env.JWT_SECRET || "xullas_shu_kodlar";


export const signUp = async (req: Request, res: Response) => {
  try {
    const { fullName, email, password,role} = req.body;
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Bu email bilan ro'yxatdan o'tilgan." });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ 
      fullName, 
      email, 
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Muvaffaqiyatli ro'yxatdan o'tdingiz!",
      user: { 
        id: newUser.id, 
        fullName: newUser.fullName, 
        email: newUser.email,
      }
    });
  } catch (error: any) {
    res.status(500).json({ message: "Serverda xatolik:", error: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "Foydalanuvchi topilmadi!" });
    }

  
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Parol noto'g'ri!" });
    }


    const token = jwt.sign(
      { id: user.id, email: user.email }, 
      JWT_SECRET, 
      { expiresIn: '24h' }
    );

    res.status(200).json({ 
      message: "Xush kelibsiz!", 
      token, 
      user: { 
        id: user.id, 
        fullName: user.fullName,
        email: user.email
      } 
    });
  } catch (error: any) {
    res.status(500).json({ message: "Serverda xatolik:", error: error.message });
  }
};