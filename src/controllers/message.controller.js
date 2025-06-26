import * as messageService from '../services/message.service.js';
import User from '../models/user.model.js';

// ✅ Gửi tin nhắn
export const sendMessage = async (req, res) => {
  try {
    const senderId = req.user.id;
    const { receiverId, content } = req.body;

    if (!receiverId || !content) {
      return res.status(400).json({ message: 'Thiếu receiverId hoặc nội dung' });
    }

    const message = await messageService.sendMessage(senderId, receiverId, content);
    res.status(201).json(message);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi gửi tin nhắn', error: error.message });
  }
};

// ✅ Lấy lịch sử chat giữa currentUser và targetUser
export const getChatWithUser = async (req, res) => {
  try {
    const targetUserId = parseInt(req.params.userId);
    const currentUserId = req.user.id;
    const isAdmin = req.user.userrole === 'admin';

    // Nếu không phải admin → chỉ cho phép xem chat với admin
    if (!isAdmin) {
      const targetUser = await User.findByPk(targetUserId);
      if (!targetUser || targetUser.userrole !== 'admin') {
        return res.status(403).json({ message: 'Chỉ được phép xem chat với admin' });
      }
    }

    const messages = await messageService.getMessagesBetweenUsers(currentUserId, targetUserId);
    res.json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy chat', error: error.message });
  }
};

// ✅ Lấy danh sách user đã nhắn với admin (Admin only)
export const getAllUsersMessagedAdmin = async (req, res) => {
  try {
    if (req.user.userrole !== 'admin') {
      return res.status(403).json({ message: 'Chỉ admin được phép xem' });
    }

    const users = await messageService.getUsersWhoMessagedAdmin(req.user.id);
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy danh sách users', error: error.message });
  }
};
