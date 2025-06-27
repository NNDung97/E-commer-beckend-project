import express from 'express';
import {
  createOrder,
  createOrderFromCart,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
  cancelOrderByUser,
  assignShipper,
  updateShippingStatus,
} from '../controllers/order.controller.js';
import { verifyAccessToken } from '../middlewares/auth.middleware.js';
import { authorizeRole } from '../middlewares/role.guard.middleware.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: API quản lý đơn hàng
 */

/**
 * @swagger
 * /api/orders:
 *   post:
 *     summary: Tạo mới một đơn hàng (OLD yêu cầu đăng nhập)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - items
 *               - payment_method
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     product_id:
 *                       type: integer
 *                     quantity:
 *                       type: integer
 *                     price:
 *                       type: number
 *               payment_method:
 *                 type: string
 *                 enum:
 *                   - cod
 *                   - online
 *                 description: 'cod = Thanh toán khi nhận hàng, online = Thanh toán trước'
 *     responses:
 *       201:
 *         description: Đơn hàng đã được tạo
 *       400:
 *         description: Dữ liệu không hợp lệ
 */
router.post('/', verifyAccessToken, createOrder);

// **MỚI** Tạo order từ giỏ hàng
/**
 * @swagger
 * /api/orders/from-cart:
 *   post:
 *     summary: Tạo đơn hàng từ giỏ hàng của user (NEW yêu cầu đăng nhập)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               payment_method:
 *                 type: string
 *                 enum: [cod, online]
 *                 description: Phương thức thanh toán (mặc định cod)
 *             example:
 *               payment_method: cod
 *     responses:
 *       201:
 *         description: Order đã được tạo thành công
 *       400:
 *         description: Giỏ hàng trống hoặc dữ liệu không hợp lệ
 *       500:
 *         description: Lỗi server
 */
router.post('/from-cart', verifyAccessToken, createOrderFromCart);

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Lấy danh sách đơn hàng (admin xem all, user xem của mình)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Danh sách đơn hàng
 */
router.get('/', verifyAccessToken, getAllOrders);

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Lấy chi tiết đơn hàng (admin hoặc chủ đơn)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Chi tiết đơn hàng
 *       403:
 *         description: Không có quyền xem
 *       404:
 *         description: Không tìm thấy đơn hàng
 */
router.get('/:id', verifyAccessToken, getOrderById);

/**
 * @swagger
 * /api/orders/{id}/status:
 *   put:
 *     summary: Cập nhật trạng thái đơn hàng (admin only)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum:
 *                   - pending
 *                   - paid
 *                   - confirmed
 *                   - shipped
 *                   - completed
 *                   - cancelled
 *                   - returned
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *       400:
 *         description: Dữ liệu không hợp lệ hoặc không tìm thấy
 */
router.put('/:id/status', verifyAccessToken, authorizeRole(['staff', 'admin']), updateOrderStatus);

/**
 * @swagger
 * /api/orders/{id}/cancel:
 *   put:
 *     summary: User tự hủy đơn hàng (nếu đủ điều kiện)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Đơn hàng đã được hủy thành công
 *       400:
 *         description: Không thể hủy đơn hàng
 */
router.put('/:id/cancel', verifyAccessToken, cancelOrderByUser);

/**
 * @swagger
 * /api/orders/{id}/assign:
 *   post:
 *     summary: Staff phân công shipper cho đơn hàng
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - shipper_id
 *             properties:
 *               shipper_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Phân công shipper thành công
 *       400:
 *         description: Dữ liệu không hợp lệ hoặc shipper không tồn tại
 */
router.post('/:id/assign', verifyAccessToken, authorizeRole('staff'), assignShipper);

/**
 * @swagger
 * /api/orders/{id}/shipping-status:
 *   put:
 *     summary: Shipper cập nhật trạng thái giao hàng
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - shipping_status
 *             properties:
 *               shipping_status:
 *                 type: string
 *                 enum:
 *                   - unassigned
 *                   - assigned
 *                   - picking_up
 *                   - in_transit
 *                   - delivered
 *                   - delivery_failed
 *                   - returned
 *                   - incident
 *     responses:
 *       200:
 *         description: Cập nhật trạng thái giao hàng thành công
 *       400:
 *         description: Dữ liệu không hợp lệ hoặc không có quyền
 */
router.put('/:id/shipping-status', verifyAccessToken, authorizeRole('shipper'), updateShippingStatus);

/**
 * @swagger
 * /api/orders/{id}:
 *   delete:
 *     summary: Xóa mềm đơn hàng (admin only)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Xóa thành công
 *       404:
 *         description: Không tìm thấy đơn hàng
 */
router.delete('/:id', verifyAccessToken, authorizeRole('admin'), deleteOrder);

export default router;
