import Product from './product.model.js';
import Category from './category.model.js';

// Khóa ngoại: product.category_id → category.id
Category.hasMany(Product, { foreignKey: 'category_id' });
Product.belongsTo(Category, { foreignKey: 'category_id' });

export { Product, Category };
