import express from 'express';
import * as notificationController from '../controllers/notification.controller.js';
import { verifyAccessToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/notifications:
 *   get:
 *     summary: Lấy danh sách notification của user hiện tại
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Danh sách notifications
 */
router.get('/', verifyAccessToken, notificationController.getUserNotifications);

/**
 * @swagger
 * /api/notifications/unread-count:
 *   get:
 *     summary: Đếm số notification chưa đọc
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Số lượng chưa đọc
 */
router.get('/unread-count', verifyAccessToken, notificationController.getUnreadCount);

/**
 * @swagger
 * /api/notifications/mark-as-read/{id}:
 *   patch:
 *     summary: Đánh dấu notification đã đọc
 *     tags: [Notifications]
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
 *         description: Thành công
 */
router.patch('/mark-as-read/:id', verifyAccessToken, notificationController.markNotificationAsRead);

/**
 * @swagger
 * /api/notifications/send:
 *   post:
 *     summary: Admin gửi notification đến user
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: integer
 *               message:
 *                 type: string
 *     responses:
 *       201:
 *         description: Đã gửi notification
 */
router.post('/send', verifyAccessToken, notificationController.sendNotification);

export default router;
