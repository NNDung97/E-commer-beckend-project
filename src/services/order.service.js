// /src/services/order.service.js
import { Order, OrderItem, Product, User } from '../models/index.js';

/** Giảm tồn kho theo mỗi item */
async function decreaseStock(items, transaction) {
  for (const item of items) {
    const product = await Product.findByPk(item.product_id, { transaction });
    if (!product) throw new Error(`Không tìm thấy sản phẩm ID=${item.product_id}`);
    if (product.quantity < item.quantity) {
      throw new Error(
        `Sản phẩm ID=${item.product_id} chỉ còn ${product.quantity} nhưng bạn đặt ${item.quantity}`
      );
    }
    product.quantity -= item.quantity;
    await product.save({ transaction });
  }
}

/** Phục hồi tồn kho khi order paid bị hủy */
async function restock(items, transaction) {
  for (const item of items) {
    const product = await Product.findByPk(item.product_id, { transaction });
    if (!product) continue;
    product.quantity += item.quantity;
    await product.save({ transaction });
  }
}

/**
 * Tạo Order mới
 */
export const createOrder = async (userId, items, payment_method = 'cod') => {
  return await Order.sequelize.transaction(async (t) => {
    const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const order = await Order.create({
      user_id: userId,
      total_price: totalPrice,
      payment_method,
      status: 'pending',
    }, { transaction: t });

    const data = items.map(i => ({
      order_id: order.id,
      product_id: i.product_id,
      quantity: i.quantity,
      price: i.price,
    }));
    await OrderItem.bulkCreate(data, { transaction: t });
    return order;
  });
};

/** Lấy danh sách order */
export const getAllOrders = async (user) => {
  const where = user.userrole === 'admin' ? {} : { user_id: user.id };
  return await Order.findAll({
    where,
    include: [{ model: OrderItem, as: 'items' }],
  });
};

/** Lấy order theo ID */
export const getOrderById = async (orderId, user) => {
  const condition = {
    id: orderId,
    ...(user.userrole !== 'admin' ? { user_id: user.id } : {})
  };
  const order = await Order.findOne({
    where: condition,
    include: [{ model: OrderItem, as: 'items' }],
  });
  if (!order) {
    throw new Error(
      user.userrole === 'admin'
        ? 'Không tìm thấy đơn hàng'
        : 'Không tìm thấy đơn hàng hoặc bạn không có quyền xem'
    );
  }
  return order;
};

/**
 * Cập nhật status và quản lý tồn kho theo payment_method
 */
export const updateOrderStatus = async (orderId, newStatus) => {
  return await Order.sequelize.transaction(async (t) => {
    const order = await Order.findByPk(orderId, {
      include: [{ model: OrderItem, as: 'items' }],
      transaction: t,
    });
    if (!order) throw new Error('Không tìm thấy đơn hàng');

    const prev = order.status;
    order.status = newStatus;
    await order.save({ transaction: t });

    // online → paid
    if (order.payment_method === 'online' && prev !== 'paid' && newStatus === 'paid') {
      await decreaseStock(order.items, t);
    }
    // cod → confirmed
    if (order.payment_method === 'cod' && prev !== 'confirmed' && newStatus === 'confirmed') {
      await decreaseStock(order.items, t);
    }
    // online paid → cancelled
    if (order.payment_method === 'online' && prev === 'paid' && newStatus === 'cancelled') {
      await restock(order.items, t);
    }
    // cod confirmed → cancelled
    if (order.payment_method === 'cod' && prev === 'confirmed' && newStatus === 'cancelled') {
      await restock(order.items, t);
    }

    return order;
  });
};

/** Xóa mềm */
export const deleteOrder = async (orderId) => {
  const order = await Order.findByPk(orderId);
  if (!order) throw new Error('Không tìm thấy đơn hàng');
  await order.destroy();
  return true;
};

/** User tự hủy đơn */
export const cancelOrderByUser = async (orderId, userId) => {
  const order = await Order.findByPk(orderId);
  if (!order) throw new Error('Không tìm thấy đơn hàng');
  if (order.user_id !== userId) throw new Error('Bạn không có quyền hủy đơn hàng này');

  const oneHourAgo = Date.now() - 3600_000;
  if (order.status === 'shipped') throw new Error('Đơn hàng đã giao, không thể hủy');
  if (order.createdAt.getTime() > oneHourAgo) {
    throw new Error('Chỉ được hủy sau ít nhất 1 tiếng kể từ khi đặt');
  }

  order.status = 'cancelled';
  await order.save();
  await order.destroy();
  return { message: 'Đơn hàng đã được hủy thành công' };
};

/** Staff phân công shipper */
export const assignShipper = async (orderId, shipperId) => {
  const order = await Order.findByPk(orderId);
  if (!order) throw new Error('Không tìm thấy đơn hàng');
  if (order.status !== 'confirmed') {
    throw new Error('Chỉ phân công khi đơn đã được xác nhận');
  }
  const shipper = await User.findByPk(shipperId);
  if (!shipper || shipper.userrole !== 'shipper') {
    throw new Error('Người này không phải shipper');
  }
  order.shipper_id = shipperId;
  order.shipping_status = 'assigned';
  await order.save();
  return order;
};

/**
 * Shipper cập nhật trạng thái giao hàng
 * Và giảm tồn kho khi đến lấy hàng (picking_up)
 */
export const updateShippingStatus = async (orderId, shipperId, newStatus) => {
  return await Order.sequelize.transaction(async (t) => {
    const order = await Order.findByPk(orderId, {
      include: [{ model: OrderItem, as: 'items' }],
      transaction: t,
    });
    if (!order) throw new Error('Không tìm thấy đơn hàng');
    if (order.shipper_id !== shipperId) {
      throw new Error('Bạn không có quyền cập nhật đơn này');
    }

    // Ép thứ tự các bước
    const steps = ['assigned','picking_up','in_transit','delivered','delivery_failed','returned','incident'];
    const prevIdx = steps.indexOf(order.shipping_status);
    const nextIdx = steps.indexOf(newStatus);
    if (nextIdx !== prevIdx + 1) {
      throw new Error(`Không thể chuyển từ ${order.shipping_status} → ${newStatus}`);
    }

    order.shipping_status = newStatus;

    // Giảm tồn kho khi shipper đến lấy hàng
    if (newStatus === 'picking_up') {
      await decreaseStock(order.items, t);
    }

    // Đồng bộ order.status
    if (newStatus === 'in_transit') {
      order.status = 'shipped';
    } else if (newStatus === 'delivered') {
      order.status = 'completed';
    } else if (newStatus === 'delivery_failed') {
      order.status = 'pending'; // hoặc 'returned'
    }

    await order.save({ transaction: t });
    return order;
  });
};
