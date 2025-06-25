import * as productService from '../services/product.service.js';

export const getAllProducts = async (req, res) => {
  try {
    const { search } = req.query;
    const products = await productService.getAllProducts(search);
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy danh sách sản phẩm' });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await productService.getProductById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};

export const getProductBySlug = async (req, res) => {
  const { slug } = req.params;
  try {
    const product = await productService.getProductBySlug(slug);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    }
  } catch (err) {
    res.status(500).json({ message: 'Lỗi server', error: err.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message || 'Lỗi khi tạo sản phẩm' });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const updated = await productService.updateProduct(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Không tìm thấy sản phẩm để cập nhật' });
    res.json({ message: 'Cập nhật thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const success = await productService.deleteProduct(req.params.id);
    if (!success) {
      return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    }
    res.json({ message: 'Sản phẩm đã được xoá (soft)' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi server' });
  }
};

// Xem sản phẩm đã xóa
export const getDeletedProducts = async (req, res) => {
  try {
    const deleted = await productService.getDeletedProducts();
    res.json(deleted);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy sản phẩm đã xóa' });
  }
};

// Khôi phục sản phẩm đã xóa
export const restoreProduct = async (req, res) => {
  try {
    const success = await productService.restoreProduct(req.params.id);
    if (!success) {
      return res.status(404).json({ message: 'Không tìm thấy sản phẩm để khôi phục' });
    }
    res.json({ message: 'Khôi phục thành công' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi khôi phục sản phẩm' });
  }
};
