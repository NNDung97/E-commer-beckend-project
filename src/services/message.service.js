import Message from '../models/message.model.js';
import User from '../models/user.model.js';
import { Op } from 'sequelize';

// Gửi tin nhắn
export const sendMessage = async (senderId, receiverId, content) => {
  return await Message.create({ sender_id: senderId, receiver_id: receiverId, content });
};

// Lấy lịch sử tin nhắn giữa 2 người
export const getMessagesBetweenUsers = async (userA, userB) => {
  return await Message.findAll({
    where: {
      [Op.or]: [
        { sender_id: userA, receiver_id: userB },
        { sender_id: userB, receiver_id: userA },
      ],
    },
    order: [['created_at', 'ASC']],
    include: [
      { model: User, as: 'sender', attributes: ['id', 'username', 'useremail'] },
      { model: User, as: 'receiver', attributes: ['id', 'username', 'useremail'] },
    ],
  });
};

// Lấy danh sách user từng nhắn với admin (distinct theo user_id)
export const getUsersWhoMessagedAdmin = async (adminId) => {
  const users = await Message.findAll({
    where: {
      receiver_id: adminId,
    },
    attributes: ['sender_id'],
    group: ['sender_id'],
    include: [{ model: User, as: 'sender', attributes: ['id', 'username', 'useremail'] }],
  });

  return users.map(msg => msg.sender);
};
