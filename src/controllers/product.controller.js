const db = require('../config/db');

exports.getAllProducts = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Lỗi server' });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Không tìm thấy' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Lỗi server' });
  }
};

exports.createProduct = async (req, res) => {
  const { name, description, price, quantity, image_url, category_id } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO products (name, description, price, quantity, image_url, category_id) VALUES (?, ?, ?, ?, ?, ?)',
      [name, description, price, quantity, image_url, category_id]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: 'Lỗi khi thêm sản phẩm' });
  }
};

exports.updateProduct = async (req, res) => {
  const { name, description, price, quantity, image_url, category_id } = req.body;
  try {
    await db.query(
      'UPDATE products SET name=?, description=?, price=?, quantity=?, image_url=?, category_id=? WHERE id=?',
      [name, description, price, quantity, image_url, category_id, req.params.id]
    );
    res.json({ message: 'Cập nhật thành công' });
  } catch (err) {
    res.status(500).json({ error: 'Lỗi cập nhật' });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    await db.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ message: 'Đã xoá' });
  } catch (err) {
    res.status(500).json({ error: 'Lỗi xoá' });
  }
};
