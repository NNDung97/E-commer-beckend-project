import express from 'express';
import {
  getAllProducts,
  getProductBySlug,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getDeletedProducts,     
  restoreProduct,
  updateProductStatus,
  lowStockWarning
} from '../controllers/product.controller.js';

const router = express.Router();

// Route xem & khôi phục sản phẩm đã xóa
router.get('/deleted', getDeletedProducts);       
router.patch('/restore/:id', restoreProduct);   

// Lấy danh sách sản phẩm tồn kho thấp
router.get('/low-stock', lowStockWarning);

// Các route còn lại
router.get('/', getAllProducts);
router.get('/slug/:slug', getProductBySlug);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.put('/:id/status', updateProductStatus);
router.delete('/:id', deleteProduct);

export default router;
