import express from 'express';
import {
  createPayPalOrder,
  capturePayPalOrder,
} from '../controllers/payment.controller.js';
import { verifyAccessToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: API cho thanh toán PayPal
 */

/**
 * @swagger
 * /api/payments/paypal/create:
 *   post:
 *     summary: Tạo PayPal Order
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *             properties:
 *               orderId:
 *                 type: integer
 *                 description: ID đơn hàng
 *             example:
 *               orderId: 123
 *     responses:
 *       200:
 *         description: Thông tin PayPal Order trả về
 *       400:
 *         description: Dữ liệu không hợp lệ
 */
router.post('/paypal/create', verifyAccessToken, createPayPalOrder);

/**
 * @swagger
 * /api/payments/paypal/capture:
 *   post:
 *     summary: Capture PayPal Order
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *             properties:
 *               orderId:
 *                 type: string
 *                 description: PayPal Order ID cần capture
 *             example:
 *               orderId: "5O190127TN364715T"
 *     responses:
 *       200:
 *         description: Kết quả capture
 *       400:
 *         description: Dữ liệu không hợp lệ
 */
router.post('/paypal/capture', verifyAccessToken, capturePayPalOrder);

export default router;