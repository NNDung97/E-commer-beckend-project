import express from 'express';
import {
  getAllProducts,
  getProductBySlug,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getDeletedProducts,     
  restoreProduct          
} from '../controllers/product.controller.js';

const router = express.Router();

// Route xem & khôi phục sản phẩm đã xóa
router.get('/deleted', getDeletedProducts);       
router.patch('/restore/:id', restoreProduct);   

// Các route có sẵn
router.get('/', getAllProducts);
router.get('/slug/:slug', getProductBySlug);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export default router;
