import Cart from '../models/cart.model.js';

export const createCart = async (cartData) => {
  try {
    const cart = await Cart.create(cartData);
    return cart;
  } catch (error) {
    throw new Error('Error creating cart: ' + error.message);
  }
}

export const getCartByUserId = async (userId) => {
  try {
    const cart = await Cart.findAll({
      where: { user_id: userId },
      order: [['created_at', 'DESC']]
    });
    return cart;
  } catch (error) {
    throw new Error('Error fetching cart: ' + error.message);
  }
}

export const updateCart = async (cartId, updateData) => {
  try {
    const [updated] = await Cart.update(updateData, {
      where: { id: cartId }
    });
    if (updated) {
      return await Cart.findByPk(cartId);
    }
    throw new Error('Cart not found');
  } catch (error) {
    throw new Error('Error updating cart: ' + error.message);
  }
}

export const deleteCart = async (cartId) => {
  try {
    const deleted = await Cart.destroy({
      where: { id: cartId }
    });
    if (deleted) {
      return { message: 'Cart deleted successfully' };
    }
    throw new Error('Cart not found');
  } catch (error) {
    throw new Error('Error deleting cart: ' + error.message);
  }
}

export const clearCartByUserId = async (userId) => {
  try {
    const deleted = await Cart.destroy({
      where: { user_id: userId }
    });
    if (deleted) {
      return { message: 'Cart cleared successfully' };
    }
    throw new Error('Cart not found');
  } catch (error) {
    throw new Error('Error clearing cart: ' + error.message);
  }
}