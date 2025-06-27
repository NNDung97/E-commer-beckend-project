import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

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
  paranoid: true,
  deletedAt: 'deleted_at',
});

export default ProductReview;
