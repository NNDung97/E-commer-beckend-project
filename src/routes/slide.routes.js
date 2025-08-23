import express from 'express';
import upload from '../middlewares/uploadslide.middleware.js';
import { uploadSlide, getSlides, deleteSlide, updateSlide } from '../controllers/slide.controller.js';
import { verifyAccessToken } from '../middlewares/auth.middleware.js';
import { authorizeRole } from '../middlewares/role.guard.middleware.js';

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
*  post:
*    summary: Upload ảnh slide
*    tags:
*      - Slide
*    security:
*      - bearerAuth: []
*    requestBody:
*      required: true
*      content:
*        multipart/form-data:
*          schema:
*            type: object
*            properties:
*              title:
*                type: string
*              description:
*                type: string
*              image:
*                type: string
*                format: binary
*    responses:
*      '201':
*        description: Upload thành công
*      '400':
*        description: Dữ liệu không hợp lệ
*      '401':
*        description: Không có quyền truy cập (Unauthorized)
*      '500':
*        description: Lỗi server
*
 */
// router.post('/upload/:folder', upload.single('image'),verifyAccessToken, authorizeRole('admin'), uploadSlide);
router.post('/upload', (req, res, next) => {
  req.params.folder = 'slides';
  next();
}, upload.single('image'), uploadSlide);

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
*  delete:
*    summary: Xóa slide theo id
*    tags:
*      - Slide
*    security:
*      - bearerAuth: []
*    parameters:
*      - in: path
*        name: id
*        required: true
*        schema:
*          type: string
*    responses:
*      '200':
*        description: Đã xóa slide
*      '400':
*        description: ID không hợp lệ
*      '401':
*        description: Không có quyền truy cập
*      '404':
*        description: Slide không tồn tại
*      '500':
*        description: Lỗi server
 */
router.delete('/:id', deleteSlide);

/**
 * @swagger
 * /api/slides/update/{id}:
 *   put:
 *     summary: Cập nhật slide theo id
 *     tags:
 *       - Slide
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Cập nhật slide thành công
 *       400:
 *         description: Dữ liệu không hợp lệ
 *       401:
 *         description: Không có quyền truy cập (Unauthorized)
 *       500:
 *         description: Lỗi server
 */
router.put('/update/:id',(req, res, next) => {
  req.params.folder = 'slides';
  next();
}, 
upload.single('image'), verifyAccessToken, authorizeRole('admin'), updateSlide);
// router.put('/update/:id', upload.fields([{ name: 'image', maxCount: 1 }]), updateSlide);

export default router;