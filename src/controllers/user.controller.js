import * as userService from '../services/user.service.js';

export const getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
}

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
  const userId = req.params.id;
  const userData = req.body;
  try {
    const updatedUser = await userService.updateUser(userId, userData);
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