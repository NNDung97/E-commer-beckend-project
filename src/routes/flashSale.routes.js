import { Router } from "express";
import * as flashSaleController from "../controllers/flashSale.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: FlashSales
 *   description: Quản lý Flash Sale
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     FlashSale:
 *       type: object
 *       properties:
 *         id: { type: integer, example: 1 }
 *         name: { type: string, example: "Black Friday Sale" }
 *         start_time: { type: string, format: date-time, example: "2025-09-15T00:00:00Z" }
 *         end_time: { type: string, format: date-time, example: "2025-09-16T00:00:00Z" }
 *         created_at: { type: string, format: date-time }
 *         updated_at: { type: string, format: date-time }
 */

/**
import express from "express";
import * as flashSaleController from "../controllers/flashSale.controller.js";

const router = express.Router();

/**
 * @swagger
 * /api/flashsales:
 *   get:
 *     summary: Lấy danh sách flash sales
 *     tags: [FlashSales]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 5
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *     responses:
 *       200:
 *         description: Danh sách flash sales
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                 page:
 *                   type: integer
 *                 limit:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/FlashSale'
 *       500:
 *         description: Lỗi server
 *   post:
 *     summary: Tạo mới flash sale
 *     tags: [FlashSales]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FlashSale'
 *     responses:
 *       201:
 *         description: Tạo flash sale thành công
 *       400:
 *         description: Dữ liệu không hợp lệ
 */
router.get("/", flashSaleController.getAllFlashSales);
router.post("/", flashSaleController.createFlashSale);

/**
 * @swagger
 * /api/flashsales/{id}:
 *   get:
 *     summary: Lấy thông tin flash sale theo ID
 *     tags: [FlashSales]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Thông tin flash sale
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/FlashSale' }
 *       404: { description: Không tìm thấy }
 *   put:
 *     summary: Cập nhật flash sale
 *     tags: [FlashSales]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/FlashSale' }
 *     responses:
 *       200: { description: Cập nhật thành công }
 *       400: { description: Dữ liệu không hợp lệ }
 *       404: { description: Không tìm thấy }
 *   delete:
 *     summary: Xóa flash sale
 *     tags: [FlashSales]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Xóa thành công }
 *       404: { description: Không tìm thấy }
 */
router.get("/:id", flashSaleController.getFlashSaleById);
router.put("/:id", flashSaleController.updateFlashSale);
router.delete("/:id", flashSaleController.deleteFlashSale);

export default router;
