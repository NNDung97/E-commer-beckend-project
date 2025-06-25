import { Product, Category } from '../models/index.js';

export const getAllProducts = async () => {
  const products = await Product.findAll({
    include: {
      model: Category,
      attributes: ['id', 'name', 'description'] // chọn cột nào từ category muốn hiển thị
    }
  });

  return products;
};

export const getProductById = async (id) => {
  return await Product.findByPk(id, {
    include: Category
  });
};

export const createProduct = async (data) => {
  return await Product.create(data);
};

export const updateProduct = async (id, data) => {
  const product = await Product.findByPk(id);
  if (!product) return null;
  await product.update(data);
  return product;
};

export const deleteProduct = async (id) => {
  const deleted = await Product.destroy({ where: { id } });
  return deleted > 0;
};
