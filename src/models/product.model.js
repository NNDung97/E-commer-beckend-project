import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Product = sequelize.define('Product', {
  name: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT,
  price: DataTypes.FLOAT,
  quantity: DataTypes.INTEGER,
  image_url: DataTypes.STRING,
}, {
  tableName: 'products',
  timestamps: true,
  underscored: true,
});

export default Product;
