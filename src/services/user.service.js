import user from '../models/user.model.js';
import { Op } from "sequelize";
import { sanitizeUserData, removeEmptyFields } from '../utils/sanitize.js'; 

export const getAllUsers = async () => {
  try {
    const users = await user.findAll();
    return users;
  } catch (error) {
    throw new Error('Error fetching users: ' + error.message);
  }
}

export const getUsersPerPage = async ({ page, limit, search, sortBy, sortDir }) => {
  const offset = (page - 1) * limit;

  const { count, rows } = await user.findAndCountAll({
    where: search
      ? {
          [Op.or]: [
            { displayname: { [Op.like]: `%${search}%` } },
            { useremail: { [Op.like]: `%${search}%` } },
          ],
        }
      : {},
    offset,
    limit,
    order: [[sortBy, sortDir]],
  });

  return {
    data: rows,
    total: count,
    page,
    limit,
  };
};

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
  console.log('Raw Data:', userData)

  try {
    // 1. Sanitize data
    const cleanData = sanitizeUserData(userData)

    // 2. Remove undefined/null fields (optional)
    const filteredData = removeEmptyFields(cleanData)

    console.log('Clean Data:', filteredData)

    // 3. Update DB
    const [updated] = await user.update(filteredData, {
      where: { id }
    })

    if (!updated) {
      throw new Error('User not found or no changes made')
    }

    return updated
  } catch (error) {
    throw new Error('Error updating user: ' + error.message)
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