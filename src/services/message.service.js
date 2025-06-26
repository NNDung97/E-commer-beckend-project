import Message from '../models/message.model.js';
import User from '../models/user.model.js';
import { Op } from 'sequelize';

// Gửi tin nhắn
export const sendMessage = async (senderId, receiverId, content) => {
  return await Message.create({ sender_id: senderId, receiver_id: receiverId, content });
};

// Lấy lịch sử tin nhắn giữa 2 người
export const getMessagesBetweenUsers = async (user1Id, user2Id) => {
  return await Message.findAll({
    where: {
      [Op.or]: [
        { sender_id: user1Id, receiver_id: user2Id },
        { sender_id: user2Id, receiver_id: user1Id },
      ],
    },
    order: [['created_at', 'ASC']],
    include: [
      { model: User, as: 'sender', attributes: ['id', 'name', 'email'] },
      { model: User, as: 'receiver', attributes: ['id', 'name', 'email'] },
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
    include: [{ model: User, as: 'sender', attributes: ['id', 'name', 'email'] }],
  });

  return users.map(msg => msg.sender);
};
