import * as categoryService from '../services/category.service.js';

export const getAllCategories = async (req, res) => {
  try {
    const categories = await categoryService.getAllCategories();
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy danh mục' });
  }
};

export const getCategoryById = async (req, res) => {
  try {
    const category = await categoryService.getCategoryById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Không tìm thấy danh mục' });
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi lấy danh mục' });
  }
};

export const createCategory = async (req, res) => {
  try {
    const url = `/uploads/categories/${req.file.filename}`;
    const cate_data = {
      name: req.body.name,
      slug: req.body.slug,
      image_url: req.file.image_url,
      image_link: url,
      description: req.body.description
    };
    const category = await categoryService.createCategory(cate_data);
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi tạo danh mục' });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const updated = await categoryService.updateCategory(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Không tìm thấy danh mục' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi cập nhật danh mục' });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const deleted = await categoryService.deleteCategory(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Không tìm thấy danh mục' });
    res.json({ message: 'Xóa danh mục thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi xóa danh mục' });
  }
};
