import express from 'express';
import * as cartController from '../controllers/cart.controller.js';
import { verifyAccessToken } from '../middlewares/auth.middleware.js';
import { authorizeRole } from '../middlewares/role.guard.middleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/carts:
 *    post:
 *      summary: Thêm sản phẩm vào giỏ hàng
 *      tags:
 *        - Cart
 *      security:
 *        - bearerAuth: []
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                user_id:
 *                  type: integer
 *                product_id:
 *                  type: integer
 *                quantity:
 *                  type: integer
 *              required:
 *                - user_id
 *                - product_id
 *                - quantity
 *      responses:
 *       '201':
 *         description: Đã thêm vào giỏ hàng thành công
 *       '400':
 *         description: Lỗi đầu vào
 *       '401':
 *         description: Không xác thực
 */
router.post('/', verifyAccessToken, cartController.createCart);

/**
 * @swagger
 * /api/carts/{userId}:
 *    get:
 *      summary: Lấy giỏ hàng của người dùng
 *      tags:
 *        - Cart
 *      security:
 *        - bearerAuth: []
 *      parameters:
 *        - in: path
 *          name: userId
 *          required: true
 *          schema:
 *            type: integer
 *      responses:
 *       '200':
 *         description: Giỏ hàng của người dùng
 *       '401':
 *         description: Không xác thực
 */
router.get('/:userId', verifyAccessToken, cartController.getCartByUserId);

/**
 * @swagger
 * /api/carts/{cartId}:
 *    put:
 *      summary: Cập nhật giỏ hàng
 *      tags:
 *        - Cart
 *      security:
 *        - bearerAuth: []
 *      parameters:
 *        - in: path
 *          name: cartId
 *          required: true
 *          schema:
 *            type: integer
 *      requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              properties:
 *                quantity:
 *                  type: integer
 *              required:
 *                - quantity
 *      responses:
 *       '200':
 *         description: Cập nhật giỏ hàng thành công
 *       '400':
 *         description: Lỗi đầu vào
 */
router.put('/:cartId', verifyAccessToken, cartController.updateCart);

/**
 * @swagger
 * /api/carts/{cartId}:
 *    delete:
 *      summary: Xóa giỏ hàng
 *      tags:
 *        - Cart
 *      security:
 *        - bearerAuth: []
 *      parameters:
 *        - in: path
 *          name: cartId
 *          required: true
 *          schema:
 *            type: integer
 *      responses:
 *       '200':
 *         description: Xóa giỏ hàng thành công
 *       '404':
 *         description: Giỏ hàng không tìm thấy
 */
router.delete('/:cartId', verifyAccessToken, cartController.deleteCart);

/**
 * @swagger
 * /api/carts/clear/{userId}:
 *    delete:
 *      summary: Xóa giỏ hàng của người dùng
 *      tags:
 *        - Cart
 *      security:
 *        - bearerAuth: []
 *      parameters:
 *        - in: path
 *          name: userId
 *          required: true
 *          schema:
 *            type: integer
 *      responses:
 *       '200':
 *         description: Xóa giỏ hàng thành công
 *       '404':
 *         description: Giỏ hàng không tìm thấy
 */
router.delete('/clear/:userId', verifyAccessToken, cartController.clearCartByUserId);

export default router;