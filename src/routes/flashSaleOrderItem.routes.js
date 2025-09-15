import { Router } from "express";
import * as flashSaleOrderItemController from "../controllers/flashSaleOrderItem.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: FlashSaleOrderItems
 *   description: Quản lý chi tiết sản phẩm trong đơn hàng flash sale
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     FlashSaleOrderItem:
 *       type: object
 *       properties:
 *         id: { type: integer, example: 20 }
 *         order_id: { type: integer, example: 5 }
 *         flash_sale_item_id: { type: integer, example: 12 }
 *         quantity: { type: integer, example: 2 }
 *         price: { type: number, example: 199000 }
 */

/**
 * @swagger
 * /api/flash-sale-order-items:
 *   get:
 *     summary: Lấy danh sách chi tiết đơn hàng
 *     tags: [FlashSaleOrderItems]
 *     parameters:
 *       - in: query
 *         name: order_id
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Danh sách chi tiết đơn hàng
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/FlashSaleOrderItem' }
 *   post:
 *     summary: Thêm sản phẩm vào đơn hàng flash sale
 *     tags: [FlashSaleOrderItems]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/FlashSaleOrderItem' }
 *     responses:
 *       201: { description: Tạo thành công }
 */
router.get("/", flashSaleOrderItemController.getAllOrderItems);
router.post("/", flashSaleOrderItemController.createOrderItem);

/**
 * @swagger
 * /api/flash-sale-order-items/{id}:
 *   get:
 *     summary: Lấy chi tiết sản phẩm đơn hàng theo ID
 *     tags: [FlashSaleOrderItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Chi tiết sản phẩm đơn hàng
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FlashSaleOrderItem'
 *       404:
 *         description: Không tìm thấy sản phẩm
 *
 *   put:
 *     summary: Cập nhật chi tiết sản phẩm đơn hàng
 *     tags: [FlashSaleOrderItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/FlashSaleOrderItem' }
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FlashSaleOrderItem'
 *       400:
 *         description: Dữ liệu không hợp lệ
 *       404:
 *         description: Không tìm thấy sản phẩm
 *
 *   delete:
 *     summary: Xóa sản phẩm khỏi đơn hàng
 *     tags: [FlashSaleOrderItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Xóa thành công
 *       404:
 *         description: Không tìm thấy sản phẩm
 */

router.get("/:id", flashSaleOrderItemController.getOrderItemById);
router.put("/:id", flashSaleOrderItemController.updateOrderItem);
router.delete("/:id", flashSaleOrderItemController.deleteOrderItem);

export default router;
