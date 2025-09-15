import { Router } from "express";
import * as flashSaleOrderController from "../controllers/flashSaleOrder.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: FlashSaleOrders
 *   description: Quản lý đơn hàng flash sale
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     FlashSaleOrder:
 *       type: object
 *       properties:
 *         id: { type: integer, example: 5 }
 *         user_id: { type: integer, example: 3 }
 *         status: { type: string, enum: [pending, paid, cancelled], example: pending }
 *         created_at: { type: string, format: date-time }
 */

/**
 * @swagger
 * /api/flash-sale-orders:
 *   get:
 *     summary: Lấy danh sách đơn hàng flash sale
 *     tags: [FlashSaleOrders]
 *     parameters:
 *       - in: query
 *         name: user_id
 *         schema: { type: integer }
 *         description: Lọc theo user ID
 *     responses:
 *       200:
 *         description: Danh sách orders
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/FlashSaleOrder' }
 *   post:
 *     summary: Tạo đơn hàng flash sale
 *     tags: [FlashSaleOrders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id: { type: integer }
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     flash_sale_item_id: { type: integer }
 *                     quantity: { type: integer }
 *     responses:
 *       201: { description: Tạo thành công }
 */
router.get("/", flashSaleOrderController.getAllOrders);
/**
 * @swagger
 * tags:
 *   name: FlashSaleOrders
 *   description: API quản lý đơn hàng flash sale
 *
 * /api/flash-sale-orders:
 *   get:
 *     summary: Lấy danh sách đơn hàng flash sale
 *     tags: [FlashSaleOrders]
 *     parameters:
 *       - in: query
 *         name: user_id
 *         schema:
 *           type: integer
 *         description: Lọc đơn hàng theo user_id
 *     responses:
 *       200:
 *         description: Danh sách đơn hàng
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/FlashSaleOrder'
 *
 *   post:
 *     summary: Tạo đơn hàng flash sale
 *     tags: [FlashSaleOrders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - items
 *             properties:
 *               user_id:
 *                 type: integer
 *                 example: 123
 *               items:
 *                 type: array
 *                 description: Danh sách sản phẩm trong đơn hàng
 *                 items:
 *                   type: object
 *                   required:
 *                     - flash_sale_item_id
 *                     - quantity
 *                   properties:
 *                     flash_sale_item_id:
 *                       type: integer
 *                       example: 10
 *                     quantity:
 *                       type: integer
 *                       example: 2
 *     responses:
 *       201:
 *         description: Tạo đơn hàng thành công
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FlashSaleOrder'
 *       400:
 *         description: Lỗi tạo đơn hàng (stock không đủ, item không tồn tại...)
 */
router.post("/", flashSaleOrderController.createOrder);

/**
 * @swagger
 * /api/flash-sale-orders/{id}:
 *   get:
 *     summary: Lấy thông tin đơn hàng theo ID
 *     tags: [FlashSaleOrders]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: integer }
 *         required: true
 *     responses:
 *       200:
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/FlashSaleOrder' }
 *       404: { description: Không tìm thấy }
 *   delete:
 *     summary: Xóa đơn hàng
 *     tags: [FlashSaleOrders]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: integer }
 *         required: true
 *     responses:
 *       200: { description: Xóa thành công }
 *       404: { description: Không tìm thấy }
 */
router.get("/:id", flashSaleOrderController.getOrderById);
router.delete("/:id", flashSaleOrderController.deleteOrder);

/**
 * @swagger
 * /api/flash-sale-orders/{id}/status:
 *   put:
 *     summary: Cập nhật trạng thái đơn hàng
 *     tags: [FlashSaleOrders]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: integer }
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status: { type: string, enum: [pending, paid, cancelled] }
 *     responses:
 *       200: { description: Cập nhật thành công }
 */
router.put("/:id/status", flashSaleOrderController.updateOrderStatus);

export default router;
