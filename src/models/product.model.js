import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Category from './category.model.js';

const Product = sequelize.define('Product', {
  name: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT,
  price: DataTypes.FLOAT,
  quantity: DataTypes.INTEGER,
  image_url: DataTypes.STRING,
  slug: DataTypes.STRING,
}, {
  tableName: 'products',
  timestamps: true,
  underscored: true,
  paranoid: true,         // <-- bật soft delete
  deletedAt: 'deleted_at' // <-- cột trong DB
});

Product.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });

export default Product;
