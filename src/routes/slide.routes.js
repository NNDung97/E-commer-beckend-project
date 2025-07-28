import express from 'express';
import upload from '../middlewares/uploadslide.middleware.js';
import { uploadSlide, getSlides, deleteSlide } from '../controllers/slide.controller.js';

const router = express.Router();
/**
 * @swagger
 * tags:
 *   name: Slide
 *   description: Quản lý slide
 */

/**
 * @swagger
 * /api/slides/upload:
 *   post:
 *     summary: Upload ảnh slide
 *     tags: [Slide]
 *     consumes:
 *       - multipart/form-data
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Upload thành công
 */
router.post('/upload', upload.single('image'), uploadSlide);

/**
 * @swagger
 * /api/slides:
 *   get:
 *     summary: Lấy danh sách slide
 *     tags: [Slide]
 *     responses:
 *       200:
 *         description: Danh sách slide
 */
router.get('/', getSlides);

/**
 * @swagger
 * /api/slides/{id}:
 *   delete:
 *     summary: Xóa slide theo id
 *     tags: [Slide]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Đã xóa slide
 */
router.delete('/:id', deleteSlide);


export default router;
