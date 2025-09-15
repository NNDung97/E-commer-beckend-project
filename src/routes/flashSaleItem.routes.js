// routes/flashSaleItemRoutes.js
import express from "express";
import * as flashSaleItemController from "../controllers/flashSaleItem.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: FlashSaleItems
 *   description: API quản lý sản phẩm trong Flash Sale
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     FlashSaleItem:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         flash_sale_id: { type: integer }
 *         product_id: { type: integer }
 *         sale_price: { type: number }
 *         stock: { type: integer }
 *         max_per_user: { type: integer }
 *       example:
 *         id: 10
 *         flash_sale_id: 1
 *         product_id: 101
 *         sale_price: 199000
 *         stock: 50
 *         max_per_user: 2
 */

/**
 * @swagger
 * /api/flashsale-items/by-flashsale/{flashSaleId}:
 *   get:
 *     summary: Lấy danh sách sản phẩm trong flash sale
 *     tags: [FlashSaleItems]
 *     parameters:
 *       - in: path
 *         name: flashSaleId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Danh sách sản phẩm trong flash sale
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/FlashSaleItem'
 */
router.get("/by-flashsale/:flashSaleId", (req, res) =>
  flashSaleItemController.getByFlashSale(req, res)
);

/**
 * @swagger
 * /api/flashsale-items/{id}:
 *   get:
 *     summary: Lấy chi tiết sản phẩm flash sale theo ID
 *     tags: [FlashSaleItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Thông tin sản phẩm flash sale
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FlashSaleItem'
 */
router.get("/:id", (req, res) =>
  flashSaleItemController.getById(req, res)
);

/**
 * @swagger
 * /api/flashsale-items:
 *   post:
 *     summary: Thêm sản phẩm vào flash sale
 *     tags: [FlashSaleItems]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FlashSaleItem'
 *     responses:
 *       201:
 *         description: Sản phẩm flash sale được tạo
 */
router.post("/", (req, res) =>
  flashSaleItemController.create(req, res)
);

/**
 * @swagger
 * /api/flashsale-items/{id}:
 *   put:
 *     summary: Cập nhật sản phẩm flash sale
 *     tags: [FlashSaleItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FlashSaleItem'
 *     responses:
 *       200:
 *         description: Sản phẩm flash sale đã được cập nhật
 */
router.put("/:id", (req, res) =>
  flashSaleItemController.update(req, res)
);

/**
 * @swagger
 * /api/flashsale-items/{id}:
 *   delete:
 *     summary: Xóa sản phẩm flash sale
 *     tags: [FlashSaleItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Sản phẩm flash sale đã bị xóa
 */
router.delete("/:id", (req, res) =>
  flashSaleItemController.delete(req, res)
);

export default router;
