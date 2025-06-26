import express from 'express';
import { sendMessage, getChatWithUser, getAllUsersMessagedAdmin } from '../controllers/message.controller.js';
import { verifyAccessToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/messages/send:
 *   post:
 *     summary: Gửi tin nhắn (user hoặc admin)
 *     tags:
 *       - Messages
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               receiverId:
 *                 type: integer
 *               content:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tin nhắn gửi thành công
 */
router.post('/send', verifyAccessToken, sendMessage);

/**
 * @swagger
 * /api/messages/{userId}:
 *   get:
 *     summary: Lấy lịch sử chat giữa admin và 1 user
 *     tags:
 *       - Messages
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Danh sách tin nhắn
 */
router.get('/:userId', verifyAccessToken, getChatWithUser);

/**
 * @swagger
 * /api/messages/admin/users:
 *   get:
 *     summary: Lấy danh sách user đã từng nhắn với admin (Chỉ admin)
 *     tags:
 *       - Messages
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Danh sách user
 */
router.get('/admin/users', verifyAccessToken, getAllUsersMessagedAdmin);

export default router;
