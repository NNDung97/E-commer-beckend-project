import express from 'express';
import {
  sendNotification,
  getUserNotifications,
  getUnreadCount,
  markNotificationAsRead
} from '../controllers/notification.controller.js';
import { verifyAccessToken } from '../middlewares/auth.middleware.js';
import { authorizeRole } from '../middlewares/role.guard.middleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Notifications
 *   description: API cho notifications
 */

/**
 * @swagger
 * /api/notifications/send:
 *   post:
 *     summary: Admin gửi notification đến user hoặc toàn bộ user theo role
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
 *                 description: ID user nhận notification (ưu tiên nếu có)
 *               role:
 *                 type: string
 *                 description: 'Gửi đến tất cả user có userrole này (vd: "staff", "shipper")'
 *               message:
 *                 type: string
 *                 description: Nội dung notification
 *             example:
 *               # Gửi đến 1 user
 *               userId: 42
 *               message: 'Bạn vừa nhận được thưởng KPI tháng 6!'
 *             oneOf:
 *               - required: [userId, message]
 *               - required: [role, message]
 *     responses:
 *       201:
 *         description: Đã gửi notification
 *       400:
 *         description: Thiếu userId/role hoặc message không hợp lệ
 */
router.post(
  '/send',
  verifyAccessToken,
  authorizeRole(['admin']),
  sendNotification
);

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
 *       401:
 *         description: Chưa đăng nhập
 */
router.get(
  '/',
  verifyAccessToken,
  getUserNotifications
);

/**
 * @swagger
 * /api/notifications/unread-count:
 *   get:
 *     summary: Đếm số notification chưa đọc của user hiện tại
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Số lượng notification chưa đọc
 */
router.get(
  '/unread-count',
  verifyAccessToken,
  getUnreadCount
);

/**
 * @swagger
 * /api/notifications/mark-as-read/{id}:
 *   patch:
 *     summary: Đánh dấu một notification là đã đọc
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID của notification
 *     responses:
 *       200:
 *         description: Đã đánh dấu notification là đã đọc
 *       400:
 *         description: Lỗi dữ liệu hoặc không có quyền
 */
router.patch(
  '/mark-as-read/:id',
  verifyAccessToken,
  markNotificationAsRead
);

export default router;
