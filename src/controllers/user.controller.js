import * as userService from '../services/user.service.js';
import fs from 'fs';
import path from 'path';

export const getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
}

export const getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const sortBy = req.query.sortBy || "id";
    const sortDir = req.query.sortDir === "desc" ? "DESC" : "ASC";

    const result = await userService.getUsersPerPage({ page, limit, search, sortBy, sortDir });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};


export const getUserById = async (req, res) => {
  const userId = req.params.id;
  try {
    const userData = await userService.getUserById(userId);
    res.status(200).json(userData);
  } catch (error) {
    res.status(404).json({ message: 'User not found', error: error.message });
  }
}

export const getUserByEmail = async (req, res) => {
  const userEmail = req.params.email;
    try {
        const userData = await userService.getUserByEmail(userEmail);
        res.status(200).json(userData);
    } catch (error) {
        res.status(404).json({ message: 'User not found', error: error.message });
    }
}

export const createUser = async (req, res) => {
  const userData = req.body;
  try {
    const newUser = await userService.createUser(userData);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: 'Error creating user', error: error.message });
  }
}

export const updateUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const userData = req.body;
    console.log("check file",req.file);
    
    if (req.file) {
          // Lấy ảnh cũ để xóa file ảnh cũ
          const oldimage = await userService.getUserById(userId);
          if (oldimage && oldimage.avatar_url) {
            const filename = path.basename(oldimage.avatar_url);

            const oldFilePath = path.resolve("uploads", "users", filename);
            fs.unlink(oldFilePath, (err) => {
              if (err) console.error('Xóa file cũ thất bại:', err.message);
            });
          }
          userData.avatar_url = `/uploads/users/${req.file.filename}`;
        }
    const updatedUser = await userService.updateUser(userId, userData);
    if (!updatedUser) return res.status(404).json({ message: 'Không tìm thấy người dùng' });
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(404).json({ message: 'Error updating user', error: error.message });
  }
}

export const deleteUser = async (req, res) => {
  const userId = req.params.id;
  try {
    await userService.deleteUser(userId);
    res.status(204).send();
  } catch (error) {
    res.status(404).json({ message: 'Error deleting user', error: error.message });
  }
}