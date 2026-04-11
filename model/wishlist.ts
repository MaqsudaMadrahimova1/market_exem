import { DataTypes, Model, type Optional } from 'sequelize';
import { sequelize } from '../config/db.js';

interface WishlistAttributes {
  id: number;
  userId: number;
  productId: number;
}

interface WishlistCreationAttributes extends Optional<WishlistAttributes, 'id'> {}

export class Wishlist extends Model<WishlistAttributes, WishlistCreationAttributes> 
  implements WishlistAttributes {
  public id!: number;
  public userId!: number;
  public productId!: number;
}

Wishlist.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  productId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  sequelize,
  modelName: 'Wishlist',
  tableName: 'wishlists',
  timestamps: true 
});