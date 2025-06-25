const mysql = require('mysql2/promise');
require('dotenv').config(); // Đọc biến môi trường từ .env

const pool = mysql.createPool({
  host: process.env.DB_HOST,        // ví dụ: localhost hoặc IP server
  user: process.env.DB_USER,        // ví dụ: root
  password: process.env.DB_PASSWORD,// mật khẩu
  database: process.env.DB_NAME,    // tên database
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
