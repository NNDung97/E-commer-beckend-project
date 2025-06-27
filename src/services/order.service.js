import { Order, OrderItem, Product } from '../models/index.js';

/**
 * Giảm tồn kho khi order chuyển sang paid
 */
async function decreaseStock(orderItems, transaction) {
  for (const item of orderItems) {
    const product = await Product.findByPk(item.product_id, { transaction });
    if (!product) throw new Error(`Không tìm thấy sản phẩm ID=${item.product_id}`);
    if (product.quantity < item.quantity) {
      throw new Error(`Sản phẩm ID=${item.product_id} chỉ còn ${product.quantity} nhưng bạn đặt ${item.quantity}`);
    }
    product.quantity -= item.quantity;
    await product.save({ transaction });
  }
}

/**
 * Phục hồi tồn kho khi order đã paid bị huỷ
 */
async function restock(orderItems, transaction) {
  for (const item of orderItems) {
    const product = await Product.findByPk(item.product_id, { transaction });
    if (!product) continue;
    product.quantity += item.quantity;
    await product.save({ transaction });
  }
}

export const createOrder = async (userId, items) => {
  return await Order.sequelize.transaction(async (t) => {
    let totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const newOrder = await Order.create({
      user_id: userId,
      total_price: totalPrice,
      status: 'pending',
    }, { transaction: t });

    const orderItemsData = items.map(i => ({
      order_id: newOrder.id,
      product_id: i.product_id,
      quantity: i.quantity,
      price: i.price,
    }));
    await OrderItem.bulkCreate(orderItemsData, { transaction: t });

    return newOrder;
  });
};

export const getAllOrders = async (user) => {
  const where = user.role === 'admin' ? {} : { user_id: user.id };
  return await Order.findAll({ where, include: [{ model: OrderItem, as: 'items' }] });
};

export const getOrderById = async (orderId, user) => {
  const condition = { id: orderId, ...(user.role !== 'admin' ? { user_id: user.id } : {}) };
  const order = await Order.findOne({ where: condition, include: [{ model: OrderItem, as: 'items' }] });
  if (!order) {
    throw new Error(user.role === 'admin'
      ? 'Không tìm thấy đơn hàng'
      : 'Không tìm thấy đơn hàng hoặc bạn không có quyền xem');
  }
  return order;
};

/**
 * Cập nhật status và quản lý tồn kho:
 * - paid  ← giảm stock
 * - cancelled (từ paid) ← restock
 */
export const updateOrderStatus = async (orderId, newStatus) => {
  return await Order.sequelize.transaction(async (t) => {
    const order = await Order.findByPk(orderId, {
      include: [{ model: OrderItem, as: 'items' }],
      transaction: t
    });
    if (!order) throw new Error('Không tìm thấy đơn hàng');

    const prev = order.status;
    order.status = newStatus;
    await order.save({ transaction: t });

    if (prev !== 'paid' && newStatus === 'paid') {
      await decreaseStock(order.items, t);
    }
    if (prev === 'paid' && newStatus === 'cancelled') {
      await restock(order.items, t);
    }

    return order;
  });
};

export const deleteOrder = async (orderId) => {
  const order = await Order.findByPk(orderId);
  if (!order) throw new Error('Không tìm thấy đơn hàng');
  await order.destroy();
  return true;
};

export const cancelOrderByUser = async (orderId, userId) => {
  const order = await Order.findByPk(orderId);
  if (!order) throw new Error('Không tìm thấy đơn hàng');
  if (order.user_id !== userId) throw new Error('Bạn không có quyền hủy đơn hàng này');

  const oneHourAgo = Date.now() - 3600_000;
  if (order.status === 'shipped') throw new Error('Đơn hàng đã được giao đi, không thể hủy');
  if (order.createdAt.getTime() > oneHourAgo) throw new Error('Chỉ có thể hủy sau ít nhất 1 tiếng kể từ khi đặt');

  order.status = 'cancelled';
  await order.save();
  await order.destroy();
  return { message: 'Đơn hàng đã được hủy thành công' };
};
