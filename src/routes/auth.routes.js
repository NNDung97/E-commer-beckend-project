import express from 'express';
import * as authController from '../controllers/auth.controller.js';
import { verifyAccessToken } from '../middlewares/auth.middleware.js';
import { authorizeRole } from '../middlewares/role.guard.middleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Đăng nhập
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               usernameoremail:
 *                 type: string
 *               userpassword:
 *                 type: string
 *     responses:
 *       200:
 *         description: Đăng nhập thành công
 *       401:
 *         description: Sai thông tin đăng nhập
 */
router.post('/login', authController.login);

/**
 * @swagger
 * /api/auth/google-login:
 *   post:
 *     summary: Đăng nhập bằng tài khoản Google
 *     tags:
 *       - Auth
 *     description: 
 *       Nhận `id_token` từ Google và xác thực người dùng. Nếu chưa có tài khoản, hệ thống sẽ tự tạo mới dựa trên email Google.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - idToken
 *             properties:
 *               idToken:
 *                 type: string
 *                 description: ID token từ Google Sign-In
 *                 example: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
 *     responses:
 *       200:
 *         description: Đăng nhập Google thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Google login success
 *                 accessToken:
 *                   type: string
 *                 refreshToken:
 *                   type: string
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     username:
 *                       type: string
 *                     useremail:
 *                       type: string
 *       401:
 *         description: ID token không hợp lệ
 *       500:
 *         description: Lỗi khi xử lý đăng nhập
 */
router.post('/google-login', authController.googleLogin);

/**
 * @swagger
 * /api/auth/facebook-login:
 *   post:
 *     summary: Đăng nhập bằng tài khoản Facebook
 *     tags:
 *       - Auth
 *     description: 
 *       Nhận `access_token` từ Facebook và xác thực người dùng. Nếu chưa có tài khoản, hệ thống sẽ tạo mới bằng thông tin Facebook.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - accessToken
 *             properties:
 *               accessToken:
 *                 type: string
 *                 description: Access token từ Facebook Login
 *                 example: EAAGm0PX4ZCpsBAJHZ...
 *     responses:
 *       200:
 *         description: Đăng nhập Facebook thành công
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Facebook login success
 *                 accessToken:
 *                   type: string
 *                 refreshToken:
 *                   type: string
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     username:
 *                       type: string
 *                     useremail:
 *                       type: string
 *       400:
 *         description: Không thể lấy email từ Facebook
 *       401:
 *         description: Facebook token không hợp lệ
 *       500:
 *         description: Lỗi khi xử lý đăng nhập
 */
router.post('/facebook-login', authController.facebookLogin);

/**
 * @swagger
 * /api/auth/refresh-token:
 *   post:
 *     summary: Làm mới Access Token
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               refreshToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: Token mới trả về
 */
router.post('/refresh-token', authController.refreshAccessToken);

/**
 * @swagger
 * /api/auth/profile:
 *   get:
 *     summary: Lấy thông tin user hiện tại
 *     tags:
 *       - Auth
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Thông tin user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 username:
 *                   type: string
 *                 useremail:
 *                   type: string
 *                 userrole:
 *                   type: string
 *       401:
 *         description: Chưa đăng nhập hoặc token hết hạn
 *       404:
 *         description: Không tìm thấy user
 */
router.get('/profile', verifyAccessToken, authController.getProfile);

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Đăng xuất
 *     tags:
 *       - Auth
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               refreshToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: Đăng xuất thành công
 *       401:
 *         description: Chưa đăng nhập
 */
router.post('/logout', verifyAccessToken, authController.logout);

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Đăng ký người dùng mới
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               useremail:
 *                 type: string
 *               userpassword:
 *                 type: string
 *     responses:
 *       201:
 *         description: Đăng ký thành công
 *       400:
 *         description: Dữ liệu không hợp lệ
 */
router.post('/register', authController.Register);

/**
 * @swagger
 * /api/auth/admin/register:
 *   post:
 *     summary: Đăng ký người dùng mới
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *               useremail:
 *                 type: string
 *               userpassword:
 *                 type: string
 *               userrole:
 *                 type: string
 *     responses:
 *       201:
 *         description: Đăng ký thành công
 *       400:
 *         description: Dữ liệu không hợp lệ
 */
// router.post('/admin/register', verifyAccessToken, authorizeRole('admin'), authController.StaffRegister);
router.post('/admin/register',verifyAccessToken, authorizeRole('admin'), authController.StaffRegister);

/**
 * @swagger
 * /verify-email:
 *   get:
 *     summary: Xác minh tài khoản từ token gửi trong email
 *     tags:
 *       - Auth
 *     parameters:
 *       - in: query
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *         description: JWT token được gửi qua email
 *     responses:
 *       200:
 *         description: Xác minh email thành công
 *       400:
 *         description: Token không hợp lệ hoặc đã hết hạn
 *       404:
 *         description: Không tìm thấy người dùng tương ứng
 */
router.get('/verify-email', authController.verifyEmail);

/**
 * @swagger
 * /api/auth/forgot-password:
 *   post:
 *     summary: Yêu cầu đặt lại mật khẩu (gửi email chứa liên kết hoặc mã xác thực)
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - useremail
 *             properties:
 *               useremail:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *     responses:
 *       200:
 *         description: Email đặt lại mật khẩu đã được gửi (nếu tồn tại)
 *       400:
 *         description: Thiếu thông tin hoặc dữ liệu không hợp lệ
 *       500:
 *         description: Lỗi server khi gửi email
 */
router.post('/forgot-password', authController.forgotPassword);

/**
 * @swagger
 * /api/auth/reset-password:
 *   post:
 *     summary: Đặt lại mật khẩu bằng token hoặc mã xác nhận
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - token
 *               - newPassword
 *             properties:
 *               useremail:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               token:
 *                 type: string
 *                 description: Token hoặc mã xác thực gửi qua email
 *                 example: abc123
 *               newPassword:
 *                 type: string
 *                 format: password
 *                 description: Mật khẩu mới
 *                 example: NewPassword@123
 *     responses:
 *       200:
 *         description: Mật khẩu đã được đặt lại thành công
 *       400:
 *         description: Token không hợp lệ hoặc thiếu dữ liệu
 *       500:
 *         description: Lỗi server khi đặt lại mật khẩu
 */
router.post('/reset-password', authController.resetPassword);

/**
 * @swagger
 * /api/auth/verify-OTP:
 *   post:
 *     summary: Xác minh mã OTP
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               useremail:
 *                 type: string
 *                 format: email
 *               token:
 *                 type: string
 *     responses:
 *       200:
 *         description: Xác minh OTP thành công
 *       400:
 *         description: OTP không hợp lệ hoặc đã hết hạn
 *       404:
 *         description: Không tìm thấy người dùng tương ứng
 */
router.post('/verify-OTP', authController.verifyOTP);

export default router;