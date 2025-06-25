import Category from '../models/category.model.js';
import slugify from 'slugify';
import { Op } from 'sequelize';

// Lấy tất cả danh mục
export const getAllCategories = async () => {
  return await Category.findAll({
    order: [['created_at', 'DESC']]
  });
};

// Lấy danh mục theo ID
export const getCategoryById = async (id) => {
  return await Category.findByPk(id);
};

// Lấy danh mục theo slug
export const getCategoryBySlug = async (slug) => {
  return await Category.findOne({ where: { slug } });
};

// Tạo danh mục mới
export const createCategory = async (data) => {
  const slug = slugify(data.name, { lower: true, strict: true });
  const category = await Category.create({
    ...data,
    slug
  });
  return category;
};

// Cập nhật danh mục
export const updateCategory = async (id, data) => {
  const category = await Category.findByPk(id);
  if (!category) return null;

  // Nếu đổi tên → tạo lại slug
  if (data.name) {
    data.slug = slugify(data.name, { lower: true, strict: true });
  }

  await category.update(data);
  return category;
};

// Xóa danh mục
export const deleteCategory = async (id) => {
  const category = await Category.findByPk(id);
  if (!category) return false;

  await category.destroy();
  return true;
};
