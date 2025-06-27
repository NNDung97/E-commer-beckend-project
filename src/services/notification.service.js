import { Notification, User } from '../models/index.js';

/**
 * Gửi notification đến 1 user
 */
export const sendToUser = async (userId, message) => {
  const user = await User.findByPk(userId);
  if (!user) throw new Error('Không tìm thấy user');
  return await Notification.create({ user_id: userId, message });
};

// Lấy danh sách notification của 1 user
export const getNotificationsByUser = async (userId) => {
  return await Notification.findAll({
    where: { user_id: userId },
    order: [['created_at', 'DESC']],
  });
};

/**
 * Gửi notification đến tất cả user theo role
 */
export const sendToRole = async (role, message) => {
  // Lấy tất cả user có userrole = role
  const users = await User.findAll({ where: { userrole: role } });
  if (users.length === 0) throw new Error(`Không tìm thấy user nào với role = ${role}`);

  // Tạo nhiều notification cùng lúc
  const payload = users.map(u => ({
    user_id: u.id,
    message,
  }));
  return await Notification.bulkCreate(payload);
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
