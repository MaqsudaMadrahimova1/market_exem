import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/db.js';
import { Category } from './category.js';


export class Product extends Model {
  declare name: string;
  declare sku: string;
  declare price: number;
  declare discountPrice: number | null;
  declare isFlashSale: boolean;
  declare saleEndDate: Date | null;
  declare images: string[]; 
  declare colors: string[] | null;
  declare sizes: string[] | null;
  declare rating: number;
  declare reviewsCount: number;
  declare isNewArrival: boolean;
  declare categoryId: number;
}

Product.init({
    name: 
    { type: DataTypes.STRING, allowNull: false },
    sku: 
    { type: DataTypes.STRING, unique: true }, 
    price:
     { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    discountPrice:
     { type: DataTypes.DECIMAL(10, 2), allowNull: true },
    
    isFlashSale:
     { type: DataTypes.BOOLEAN, defaultValue: false },
    saleEndDate: 
    { type: DataTypes.DATE, allowNull: true },
  
    images: 
    { type: DataTypes.JSON }, 
    colors: 
    { type: DataTypes.JSON }, 
    sizes: 
    { type: DataTypes.JSON },  
    rating: 
    { type: DataTypes.FLOAT, defaultValue: 0 },
    reviewsCount: 
    { type: DataTypes.INTEGER, defaultValue: 0 },
    isNewArrival: 
    { type: DataTypes.BOOLEAN, defaultValue: true } 
  },
  {
   sequelize,
   modelName: "Product",
   timestamps:true
}
);

Category.hasMany(Product, { foreignKey: 'categoryId' });
Product.belongsTo(Category, { foreignKey: 'categoryId' });