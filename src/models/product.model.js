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

  // ✅ Thêm mới field status
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'active',
  },

}, {
  tableName: 'products',
  timestamps: true,
  underscored: true,
  paranoid: true,
  deletedAt: 'deleted_at'
});

// Quan hệ với Category
Product.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });

export default Product;
