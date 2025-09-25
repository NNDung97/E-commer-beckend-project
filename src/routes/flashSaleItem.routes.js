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

// /**
//  * @swagger
//  * /api/flashsale-items/by-flashsale/{flashSaleId}:
//  *   get:
//  *     summary: Lấy danh sách sản phẩm trong flash sale
//  *     tags: [FlashSaleItems]
//  *     parameters:
//  *       - in: path
//  *         name: flashSaleId
//  *         required: true
//  *         schema:
//  *           type: integer
//  *     responses:
//  *       200:
//  *         description: Danh sách sản phẩm trong flash sale
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: array
//  *               items:
//  *                 $ref: '#/components/schemas/FlashSaleItem'
//  */
// router.get("/by-flashsale/:flashSaleId", (req, res) =>
//   flashSaleItemController.getByFlashSale(req, res)
// );

// /**
//  * @swagger
//  * /api/flashsale-items/{id}:
//  *   get:
//  *     summary: Lấy chi tiết sản phẩm flash sale theo ID
//  *     tags: [FlashSaleItems]
//  *     parameters:
//  *       - in: path
//  *         name: id
//  *         required: true
//  *         schema:
//  *           type: integer
//  *     responses:
//  *       200:
//  *         description: Thông tin sản phẩm flash sale
//  *         content:
//  *           application/json:
//  *             schema:
//  *               $ref: '#/components/schemas/FlashSaleItem'
//  */
// router.get("/:id", (req, res) =>
//   flashSaleItemController.getFlashSaleItemById(req, res)
// );

/**
 * @swagger
 * /api/flashsale-items/{flashSaleId}/items:
 *   post:
 *     summary: Tạo sản phẩm flash sale mới
 *     tags: [FlashSaleItems]
 *     parameters:
 *       - in: path
 *         name: flashSaleId
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID của flash sale
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               product_id:
 *                 type: integer
 *               sale_price:
 *                 type: number
 *               stock:
 *                 type: integer
 *             example:
 *               product_id: 123
 *               sale_price: 99000
 *               stock: 10
 *     responses:
 *       201:
 *         description: Tạo item flash sale thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 flash_sale_id:
 *                   type: integer
 *                 product_id:
 *                   type: integer
 *                 sale_price:
 *                   type: number
 *                 quantity:
 *                   type: integer
 *       500:
 *         description: Lỗi server
 */
router.post("/:flashSaleId/items",(req, res) => flashSaleItemController.createFlashSaleItem(req, res));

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
  flashSaleItemController.updateFlashSaleItem(req, res)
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
  flashSaleItemController.deleteFlashSaleItem(req, res)
);

export default router;
