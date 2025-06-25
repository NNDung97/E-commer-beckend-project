import user from '../models/user.model.js';

export const getAllUsers = async () => {
  try {
    const users = await user.findAll();
    return users;
  } catch (error) {
    throw new Error('Error fetching users: ' + error.message);
  }
}

export const getUserByEmail = async (email) => {
  try {
    const userData = await user.findOne({ where: { useremail: email } });
    if (!userData) {
        throw new Error('User not found');
        }
    return userData;
  } catch (error) {
    throw new Error('Error fetching user by email: ' + error.message);
  }
}

export const getUserById = async (id) => {
  try {
    const userData = await user.findByPk(id);
    if (!userData) {
      throw new Error('User not found');
    }
    return userData;
  } catch (error) {
    throw new Error('Error fetching user: ' + error.message);
  }
}

export const createUser = async (userData) => {
  try {
    const newUser = await user.create(userData);
    return newUser;
  } catch (error) {
    throw new Error('Error creating user: ' + error.message);
  }
}

export const updateUser = async (id, userData) => {
  try {
    const [updated] = await user.update(userData, {
      where: { id }
    });
    if (!updated) {
      throw new Error('User not found or no changes made');
    }
    return updated;
  } catch (error) {
    throw new Error('Error updating user: ' + error.message);
  }
}

export const deleteUser = async (id) => {
  try {
    const deleted = await user.destroy({
      where: { id }
    });
    if (!deleted) {
      throw new Error('User not found');
    }
    return deleted;
  } catch (error) {
    throw new Error('Error deleting user: ' + error.message);
  }
}