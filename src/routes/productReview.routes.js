import express from 'express';
import {
  createProductReview,
  getProductReviews,
  deleteProductReview,
  getDeletedReviews,
  restoreReview
} from '../controllers/productReview.controller.js';
import { verifyAccessToken } from '../middlewares/auth.middleware.js';
import { authorizeRole } from '../middlewares/role.guard.middleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/product-reviews/{productId}:
 *   post:
 *     summary: Thêm đánh giá cho sản phẩm (Chỉ user hoặc admin)
 *     tags:
 *       - Product Reviews
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - rating
 *             properties:
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *               comment:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tạo review thành công
 *       400:
 *         description: Dữ liệu không hợp lệ
 *       401:
 *         description: Chưa đăng nhập
 *       403:
 *         description: Không có quyền
 */
router.post('/:productId', verifyAccessToken, authorizeRole('user', 'admin'), createProductReview);

/**
 * @swagger
 * /api/product-reviews/{productId}:
 *   get:
 *     summary: Lấy danh sách review của sản phẩm
 *     tags:
 *       - Product Reviews
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Danh sách review
 *       404:
 *         description: Không tìm thấy sản phẩm
 */
router.get('/:productId', getProductReviews);

/**
 * @swagger
 * /api/product-reviews/{id}:
 *   delete:
 *     summary: Xoá mềm review (Chỉ admin and owner)
 *     tags:
 *       - Product Reviews
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Xoá thành công (soft delete)
 *       401:
 *         description: Chưa đăng nhập
 *       403:
 *         description: Không có quyền
 *       404:
 *         description: Không tìm thấy review
 */
router.delete('/:id', verifyAccessToken, authorizeRole('admin'), deleteProductReview);

/**
 * @swagger
 * /api/product-reviews/deleted/all:
 *   get:
 *     summary: Lấy danh sách review đã xoá (Chỉ admin)
 *     tags:
 *       - Product Reviews
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Danh sách review đã xoá
 *       401:
 *         description: Chưa đăng nhập
 *       403:
 *         description: Không có quyền
 */
router.get('/deleted/all', verifyAccessToken, authorizeRole('admin'), getDeletedReviews);

/**
 * @swagger
 * /api/product-reviews/restore/{id}:
 *   patch:
 *     summary: Khôi phục review đã xoá (Chỉ admin)
 *     tags:
 *       - Product Reviews
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Khôi phục thành công
 *       401:
 *         description: Chưa đăng nhập
 *       403:
 *         description: Không có quyền
 *       404:
 *         description: Không tìm thấy review
 */
router.patch('/restore/:id', verifyAccessToken, authorizeRole('admin'), restoreReview);

export default router;
