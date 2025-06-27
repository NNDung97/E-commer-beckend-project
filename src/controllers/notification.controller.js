import * as notificationService from '../services/notification.service.js';

/**
 * Admin gửi notification tới user hoặc role
 */
export const sendNotification = async (req, res) => {
  try {
    const { userId, role, message } = req.body;

    if (!message || (!userId && !role)) {
      return res.status(400).json({
        message: 'Phải truyền ít nhất một trong hai: userId hoặc role, kèm message'
      });
    }

    let result;
    if (userId) {
      result = await notificationService.sendToUser(userId, message);
    } else {
      result = await notificationService.sendToRole(role, message);
    }

    res.status(201).json({ message: 'Đã gửi notification', data: result });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Lấy danh sách notification của user
export const getUserNotifications = async (req, res) => {
  try {
    const userId = req.user.id;
    const notifications = await notificationService.getNotificationsByUser(userId);
    res.json(notifications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy danh sách notification' });
  }
};

// Đánh dấu là đã đọc
export const markNotificationAsRead = async (req, res) => {
  try {
    const userId = req.user.id;
    const notifId = req.params.id;

    const notif = await notificationService.markAsRead(notifId, userId);

    if (!notif) {
      return res.status(404).json({ message: 'Notification không tồn tại hoặc không thuộc user' });
    }

    res.json({ message: 'Đánh dấu đã đọc thành công' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi cập nhật' });
  }
};

// Đếm số chưa đọc
export const getUnreadCount = async (req, res) => {
  try {
    const userId = req.user.id;
    const count = await notificationService.countUnreadNotifications(userId);
    res.json({ unreadCount: count });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi đếm' });
  }
};
