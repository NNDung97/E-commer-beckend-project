import path from 'path';
import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import productRoutes from './src/routes/product.routes.js';
import categoryRoutes from './src/routes/category.routes.js';

dotenv.config();

const app = express();

app.use(express.json());

// Định tuyến API
app.use('/api/users',userRouter)
app.use('/api/products', productRoutes);
app.use('/api/product-images', productImageRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/auth', authRouter);

// Middleware lỗi 404
app.use((req, res) => {
  res.status(404).json({ message: 'Not found' });
});

export default app;