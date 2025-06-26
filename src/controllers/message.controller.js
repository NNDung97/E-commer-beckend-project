import * as messageService from '../services/message.service.js';

// Gửi tin nhắn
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
    res.status(500).json({ message: 'Lỗi khi gửi tin nhắn' });
  }
};

// Lấy lịch sử tin nhắn giữa user và admin
export const getChatWithUser = async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);
    const currentUserId = req.user.id;

    // Chỉ admin hoặc chính user mới xem được
    if (req.user.role !== 'admin' && userId !== currentUserId) {
      return res.status(403).json({ message: 'Không có quyền' });
    }

    const messages = await messageService.getMessagesBetweenUsers(currentUserId, userId);
    res.json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy chat' });
  }
};

// Lấy danh sách user từng nhắn (admin-only)
export const getAllUsersMessagedAdmin = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Chỉ admin được phép xem' });
    }

    const users = await messageService.getUsersWhoMessagedAdmin(req.user.id);
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy danh sách users' });
  }
};
