const express = require('express');
const app = express();
const productRoutes = require('./routes/product');
require('dotenv').config();

app.use(express.json());
app.use('/api/products', productRoutes);

module.exports = app;
