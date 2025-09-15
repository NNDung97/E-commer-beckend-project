import path from 'path';
import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './src/config/swagger.js';
import cors from 'cors';
// Import Routes
import productRoutes from './src/routes/product.routes.js';
import categoryRoutes from './src/routes/category.routes.js';
import userRouter from './src/routes/user.routes.js';
import productImageRoutes from './src/routes/productImage.routes.js';
import productReviewRoutes from './src/routes/productReview.routes.js';
import authRouter from './src/routes/auth.routes.js';
import messageRoutes from './src/routes/message.routes.js';
import notificationRoutes from './src/routes/notification.routes.js';
import orderRoutes from './src/routes/order.routes.js';
import cartRoutes from './src/routes/cart.routes.js';
import paymentRoutes from './src/routes/payment.routes.js';
import slideRoutes from './src/routes/slide.routes.js';
import flashSaleRoutes from './src/routes/flashSale.routes.js';
import flashSaleItemRoutes from './src/routes/flashSaleItem.routes.js';
import flashSaleOrderRoutes from './src/routes/flashSaleOrder.routes.js';
import flashSaleOrderItemRoutes from './src/routes/flashSaleOrderItem.routes.js';

dotenv.config();

const app = express();

// Middleware parse body and cookies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',  // port của Vite/Vue dev server
  credentials: true,
}));

// Static uploads
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// API Routes
app.use('/api/users', userRouter);
app.use('/api/products', productRoutes);
app.use('/api/product-images', productImageRoutes);
app.use('/api/product-reviews', productReviewRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/auth', authRouter);
app.use('/api/orders', orderRoutes);
app.use('/api/carts', cartRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/slides', slideRoutes);
app.use('/api/flashsales', flashSaleRoutes);
app.use('/api/flashsale-items', flashSaleItemRoutes);
app.use('/api/flash-sale-orders', flashSaleOrderRoutes);
app.use('/api/flash-sale-order-items', flashSaleOrderItemRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Not found' });
});

export default app;
