import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Product from './product.model.js';
import User from './user.model.js';

const ProductReview = sequelize.define('ProductReview', {
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 5,
    },
  },
  comment: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'product_reviews',
  timestamps: true,
  underscored: true,
  paranoid: true,             // ✅ BẬT SOFT DELETE
  deletedAt: 'deleted_at',    // ✅ CỘT DÙNG LÀM SOFT DELETE
});

ProductReview.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });
ProductReview.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

export default ProductReview;
