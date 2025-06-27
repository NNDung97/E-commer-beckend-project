import * as orderService from '../services/order.service.js';
import * as cartService  from '../services/cart.service.js';

const VALID_PAYMENT_METHODS = ['cod', 'online'];

export const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { items, payment_method = 'cod' } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res
        .status(400)
        .json({ message: 'Danh sách sản phẩm không được để trống' });
    }

    if (!VALID_PAYMENT_METHODS.includes(payment_method)) {
      return res
        .status(400)
        .json({ message: 'Phương thức thanh toán không hợp lệ' });
    }

    const newOrder = await orderService.createOrder(
      userId,
      items,
      payment_method
    );
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Tạo đơn hàng từ giỏ hàng của user
 */
export const createOrderFromCart = async (req, res) => {
  try {
    const userId = req.user.id;

    // 1) Lấy toàn bộ mục trong cart của user
    const cartItems = await cartService.getCartByUser(userId);
    if (cartItems.length === 0) {
      return res.status(400).json({ message: 'Giỏ hàng của bạn đang trống' });
    }

    // 2) Chuyển thành định dạng items cho orderService
    const items = cartItems.map(ci => ({
      product_id: ci.product_id,
      quantity:   ci.quantity,
      price:      ci.product.price,
    }));

    // 3) Lấy phương thức thanh toán (mặc định 'cod')
    const paymentMethod = req.body.payment_method || 'cod';

    // 4) Tạo order
    const newOrder = await orderService.createOrder(userId, items, paymentMethod);

    // 5) Xóa sạch cart sau khi tạo order
    await cartService.clearCart(userId);

    // 6) Trả về order mới
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await orderService.getAllOrders(req.user);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await orderService.getOrderById(req.params.id, req.user);
    res.json(order);
  } catch (error) {
    const statusCode = error.message.includes('quyền') ? 403 : 404;
    res.status(statusCode).json({ message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const updated = await orderService.updateOrderStatus(
      req.params.id,
      req.body.status
    );
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    await orderService.deleteOrder(req.params.id);
    res.json({ message: 'Xóa đơn hàng thành công' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const cancelOrderByUser = async (req, res) => {
  try {
    const result = await orderService.cancelOrderByUser(
      req.params.id,
      req.user.id
    );
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Staff phân công shipper
export const assignShipper = async (req, res) => {
  try {
    const { shipper_id } = req.body;
    const assignment = await orderService.assignShipper(
      req.params.id,
      shipper_id
    );
    res.json(assignment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Shipper cập nhật trạng thái giao hàng
export const updateShippingStatus = async (req, res) => {
  try {
    const shipperId = req.user.id;
    const { shipping_status } = req.body;
    const shippingUpdate = await orderService.updateShippingStatus(
      req.params.id,
      shipperId,
      shipping_status
    );
    res.json(shippingUpdate);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
