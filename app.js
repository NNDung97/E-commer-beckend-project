import express from 'express';
import dotenv from 'dotenv';
import productRoutes from './src/routes/product.routes.js';

dotenv.config();

const app = express();

app.use(express.json());

// Định tuyến API
app.use('/api/products', productRoutes);

// Middleware lỗi 404
app.use((req, res) => {
  res.status(404).json({ message: 'Not found' });
});

export default app;

