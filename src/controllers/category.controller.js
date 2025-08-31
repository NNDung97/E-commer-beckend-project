import * as categoryService from '../services/category.service.js';
import fs from 'fs';
import path from 'path';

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
    console.log("check file",req.file);

    if (!req.file) {
      return res.status(400).json({ message: 'Chưa chọn file' });
    }

    const url = `/uploads/categories/${req.file.filename}`;
    const cate_data = {
      name: req.body.name,
      image_url: req.file.filename,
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
    const { id } = req.params;
    const cate_data = {
      name: req.body.name,
      description: req.body.description
    };
    // Nếu có file mới, cập nhật ảnh và xóa ảnh cũ
    if (req.file) {
      // Lấy ảnh cũ để xóa file ảnh cũ
      const oldimage = await categoryService.getCategoryById(id);
      if (oldimage && oldimage.image_url) {
        const oldFilePath = path.resolve('uploads', 'categories', oldimage.image_url);
        fs.unlink(oldFilePath, (err) => {
          if (err) console.error('Xóa file cũ thất bại:', err.message);
        });
      }
      cate_data.image_url = req.file.filename;
      cate_data.image_link = `/uploads/categories/${req.file.filename}`;
    }
    const updated = await categoryService.updateCategory(id, cate_data);
    if (!updated) return res.status(404).json({ message: 'Không tìm thấy danh mục' });
    res.json(updated);
  } catch (error) {
    if (req.file) {
      const filePath = path.join('uploads', 'categories', req.file.filename);
      fs.unlink(filePath, (err) => {
        if (err) console.error('Xóa file thất bại:', err);
      });
    }
    res.status(500).json({ message: 'Lỗi khi cập nhật danh mục' });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const oldimage = await categoryService.getCategoryById(req.params.id);

    const deleted = await categoryService.deleteCategory(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Không tìm thấy danh mục" });

    if (oldimage && oldimage.image_url) {
      const oldFilePath = path.resolve("uploads", "categories", oldimage.image_url);
      fs.unlink(oldFilePath, (err) => {
        if (err && err.code !== "ENOENT") {
          console.error("Xóa file cũ thất bại:", err.message);
        }
      });
    }

    res.json({ message: "Xóa danh mục thành công", id: req.params.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi khi xóa danh mục" });
  }
};
