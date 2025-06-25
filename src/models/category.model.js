import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Category = sequelize.define('Category', {
  name: { type: DataTypes.STRING, allowNull: false },
  description: DataTypes.TEXT
}, {
  tableName: 'categories',
  timestamps: true,
  underscored: true
});

export default Category;
