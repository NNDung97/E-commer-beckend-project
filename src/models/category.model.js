import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Category = sequelize.define('Category', {
  name: { type: DataTypes.STRING, allowNull: false },
  slug: { type: DataTypes.STRING },
  image_url: { type: DataTypes.STRING },
  image_link: { type: DataTypes.STRING },
  description: DataTypes.TEXT,
}, {
  tableName: 'categories',
  timestamps: true,
  underscored: true
});

export default Category;
