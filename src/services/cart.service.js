import { Cart, Product } from '../models/index.js';

/**
 * Lấy tất cả mục trong giỏ hàng của user (status='active')
 */
export const getCartByUser = async (userId) => {
  return await Cart.findAll({
    where: { user_id: userId, status: 'active' },
    include: [{ model: Product, as: 'product' }],
  });
};

/**
 * Thêm hoặc cập nhật mục giỏ hàng
 * Nếu đã tồn tại, cộng dồn quantity; nếu chưa, tạo mới.
 */
export const addToCart = async (userId, productId, quantity = 1) => {
  // Kiểm tra sản phẩm tồn tại
  const product = await Product.findByPk(productId);
  if (!product) throw new Error('Không tìm thấy sản phẩm');

  // Kiểm tra đã có trong giỏ chưa
  const existing = await Cart.findOne({
    where: { user_id: userId, product_id: productId, status: 'active' },
  });
  if (existing) {
    existing.quantity += quantity;
    return await existing.save();
  }
  return await Cart.create({ user_id: userId, product_id: productId, quantity });
};

/**
 * Cập nhật số lượng một mục giỏ hàng
 */
export const updateCartItem = async (cartId, userId, quantity) => {
  const item = await Cart.findByPk(cartId);
  if (!item || item.user_id !== userId || item.status !== 'active') {
    throw new Error('Không tìm thấy mục giỏ hàng hoặc không có quyền');
  }
  item.quantity = quantity;
  return await item.save();
};

/**
 * Xóa mềm một mục khỏi giỏ hàng (thay status)
 */
export const removeCartItem = async (cartId, userId) => {
  const item = await Cart.findByPk(cartId);
  if (!item || item.user_id !== userId || item.status !== 'active') {
    throw new Error('Không tìm thấy mục giỏ hàng hoặc không có quyền');
  }
  item.status = 'removed';
  return await item.save();
};

/**
 * Xóa toàn bộ giỏ hàng của user
 */
export const clearCart = async (userId) => {
  await Cart.update(
    { status: 'removed' },
    { where: { user_id: userId, status: 'active' } }
  );
};