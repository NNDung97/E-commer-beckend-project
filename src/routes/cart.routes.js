// src/routes/cart.routes.js
import express from 'express';
import {
  getCart,
  addCartItem,
  updateCartItem,
  removeCartItem,
  clearUserCart,
} from '../controllers/cart.controller.js';
import { verifyAccessToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Carts
 *   description: API cho giỏ hàng
 */

/**
 * @swagger
 * /api/carts:
 *   get:
 *     summary: Lấy giỏ hàng của user hiện tại
 *     tags: [Carts]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Danh sách mục trong giỏ hàng
 */
router.get('/', verifyAccessToken, getCart);

/**
 * @swagger
 * /api/carts:
 *   post:
 *     summary: Thêm vào giỏ hàng
 *     tags: [Carts]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *               - quantity
 *             properties:
 *               product_Id:
 *                 type: integer
 *               quantity:
 *                 type: integer
 *             example:
 *               productId: 5
 *               quantity: 2
 *     responses:
 *       201:
 *         description: Đã thêm vào giỏ hàng
 *       400:
 *         description: Dữ liệu không hợp lệ
 */
router.post('/', verifyAccessToken, addCartItem);

/**
 * @swagger
 * /api/carts/{id}:
 *   put:
 *     summary: Cập nhật số lượng trong giỏ hàng
 *     tags: [Carts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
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
 *               - quantity
 *             properties:
 *               quantity:
 *                 type: integer
 *             example:
 *               quantity: 3
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *       400:
 *         description: Dữ liệu không hợp lệ hoặc không có quyền
 */
router.put('/:id', verifyAccessToken, updateCartItem);

/**
 * @swagger
 * /api/carts/{id}:
 *   delete:
 *     summary: Xoá mục khỏi giỏ hàng
 *     tags: [Carts]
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
 *         description: Xoá thành công
 *       400:
 *         description: Không có quyền hoặc không tìm thấy
 */
router.delete('/:id', verifyAccessToken, removeCartItem);

/**
 * @swagger
 * /api/carts/clear:
 *   delete:
 *     summary: Xoá toàn bộ giỏ hàng
 *     tags: [Carts]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Đã xoá toàn bộ giỏ hàng
 */
router.delete('/clear', verifyAccessToken, clearUserCart);

export default router;
