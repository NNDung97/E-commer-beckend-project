import * as notificationService from '../services/notification.service.js';

// Gửi notification (Chỉ admin)
export const sendNotification = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ admin được gửi thông báo' });
    }

    const { userId, message } = req.body;

    if (!userId || !message) {
      return res.status(400).json({ message: 'Thiếu userId hoặc message' });
    }

    const notif = await notificationService.createNotification(userId, message);
    res.status(201).json(notif);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi gửi thông báo' });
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
