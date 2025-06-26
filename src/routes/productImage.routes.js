import express from 'express';
import upload from '../middlewares/productImageUpload.middleware.js';
import { uploadProductImages, getImagesByProductId } from '../controllers/productImage.controller.js';

const router = express.Router();

/**
 * @swagger
 * /api/product-images/upload:
 *   post:
 *     summary: Upload nhiều ảnh cho một sản phẩm
 *     tags:
 *       - Product Images
 *     consumes:
 *       - multipart/form-data
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *               - images
 *             properties:
 *               productId:
 *                 type: integer
 *                 description: ID của sản phẩm
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Danh sách file ảnh cần upload
 *     responses:
 *       201:
 *         description: Upload thành công
 *       400:
 *         description: Thiếu productId hoặc không có file ảnh
 */
router.post('/upload', upload.array('images', 5), uploadProductImages);

/**
 * @swagger
 * /api/product-images/{productId}:
 *   get:
 *     summary: Lấy danh sách ảnh của một sản phẩm
 *     tags:
 *       - Product Images
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID của sản phẩm
 *     responses:
 *       200:
 *         description: Danh sách ảnh của sản phẩm
 *       404:
 *         description: Không tìm thấy ảnh cho sản phẩm
 */
router.get('/:productId', getImagesByProductId);

export default router;
