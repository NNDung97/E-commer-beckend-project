import db from '../config/db.js';

export const getAllProducts = async () => {
  const [rows] = await db.query(`
    SELECT 
      p.id, p.name, p.description, p.price, p.quantity, p.image_url, 
      p.created_at, p.updated_at,
      c.id AS category_id, c.name AS category_name, c.description AS category_description
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
  `);

  return rows.map(product => ({
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price,
    quantity: product.quantity,
    image_url: product.image_url,
    created_at: product.created_at,
    updated_at: product.updated_at,
    category: {
      id: product.category_id,
      name: product.category_name,
      description: product.category_description
    }
  }));
};

export const getProductById = async (id) => {
  const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
  return rows[0];
};

export const createProduct = async (data) => {
  const { name, description, price, quantity, image_url, category_id } = data;
  const [result] = await db.query(
    'INSERT INTO products (name, description, price, quantity, image_url, category_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, NOW(), NOW())',
    [name, description, price, quantity, image_url, category_id]
  );
  return { id: result.insertId, ...data };
};

export const updateProduct = async (id, data) => {
  const { name, description, price, quantity, image_url, category_id } = data;
  const [result] = await db.query(
    'UPDATE products SET name = ?, description = ?, price = ?, quantity = ?, image_url = ?, category_id = ?, updated_at = NOW() WHERE id = ?',
    [name, description, price, quantity, image_url, category_id, id]
  );
  return result.affectedRows > 0;
};

export const deleteProduct = async (id) => {
  const [result] = await db.query('DELETE FROM products WHERE id = ?', [id]);
  return result.affectedRows > 0;
};
