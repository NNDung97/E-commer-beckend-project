import express from 'express';
import * as userController from '../controllers/user.controller.js';
import { verifyAccessToken } from '../middlewares/auth.middleware.js';
import { authorizeRole } from '../middlewares/role.guard.middleware.js';

const router = express.Router();

router.get('/',verifyAccessToken,authorizeRole('admin') ,userController.getAllUsers); // Lấy danh sách người dùng
router.get('/:id',verifyAccessToken, authorizeRole('admin','user'), userController.getUserById); // Lấy thông tin người dùng
router.get('/email/:email',verifyAccessToken, authorizeRole('admin','user'), userController.getUserByEmail); // Lấy thông tin người dùng theo email
router.post('/', userController.createUser); // Tạo người dùng mới
router.put('/:id', verifyAccessToken, authorizeRole('admin','user'), userController.updateUser); // Cập nhật thông tin người dùng
router.delete('/:id', verifyAccessToken, authorizeRole('admin'), userController.deleteUser);

export default router;