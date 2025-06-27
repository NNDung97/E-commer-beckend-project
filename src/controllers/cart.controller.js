import * as cartService from '../services/cart.service.js';

/**
 * Lấy toàn bộ mục trong giỏ hàng của user
 */
export const getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const items = await cartService.getCartByUser(userId);
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Thêm sản phẩm vào giỏ hàng
 */
export const addCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { product_id, quantity = 1 } = req.body;

    if (!product_id) {
      return res.status(400).json({ message: 'product_id là bắt buộc' });
    }
    if (quantity <= 0) {
      return res.status(400).json({ message: 'quantity phải lớn hơn 0' });
    }

    const item = await cartService.addToCart(userId, product_id, quantity);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/**
 * Cập nhật số lượng mục giỏ hàng
 */
export const updateCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const cartId = req.params.id;
    const { quantity } = req.body;

    if (quantity <= 0) {
      return res.status(400).json({ message: 'quantity phải lớn hơn 0' });
    }

    const item = await cartService.updateCartItem(cartId, userId, quantity);
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/**
 * Xóa một mục khỏi giỏ hàng
 */
export const removeCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const cartId = req.params.id;

    await cartService.removeCartItem(cartId, userId);
    res.json({ message: 'Đã xóa mục giỏ hàng' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/**
 * Xóa toàn bộ giỏ hàng của user
 */
export const clearUserCart = async (req, res) => {
  try {
    const userId = req.user.id;
    await cartService.clearCart(userId);
    res.json({ message: 'Đã xóa toàn bộ giỏ hàng' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};