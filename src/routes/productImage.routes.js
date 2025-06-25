import express from 'express';
import upload from '../middlewares/productImageUpload.middleware.js';
import { uploadProductImages, getImagesByProductId } from '../controllers/productImage.controller.js';

const router = express.Router();

// Upload nhiều ảnh cho product
router.post('/upload', upload.array('images', 5), uploadProductImages);

// Lấy tất cả ảnh của 1 product
router.get('/:productId', getImagesByProductId);

export default router;

