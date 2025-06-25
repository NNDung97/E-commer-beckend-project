import express from 'express';
import * as authController from '../controllers/auth.controller.js';
import { verifyAccessToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/login', authController.login); // Đăng nhập
router.post('/refresh-token', authController.refreshAccessToken); // Làm mới token
router.get('/profile', verifyAccessToken, authController.getProfile); // Lấy thông tin người dùng đã đăng nhập
router.post('/logout', verifyAccessToken, authController.logout); // Đăng xuất
router.post('/register', authController.Register); // Đăng ký người dùng mới

export default router;