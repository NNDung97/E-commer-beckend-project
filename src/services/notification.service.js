import Notification from '../models/notification.model.js';
import { Op } from 'sequelize';

// Gửi thông báo
export const createNotification = async (userId, message) => {
  return await Notification.create({
    user_id: userId,
    message,
  });
};

// Lấy danh sách notification của 1 user
export const getNotificationsByUser = async (userId) => {
  return await Notification.findAll({
    where: { user_id: userId },
    order: [['created_at', 'DESC']],
  });
};

// Đánh dấu là đã đọc
export const markAsRead = async (notificationId, userId) => {
  const notification = await Notification.findOne({
    where: {
      id: notificationId,
      user_id: userId,
    },
  });
  if (!notification) return null;

  notification.is_read = true;
  await notification.save();
  return notification;
};

// Đếm số notification chưa đọc
export const countUnreadNotifications = async (userId) => {
  return await Notification.count({
    where: {
      user_id: userId,
      is_read: false,
    },
  });
};
