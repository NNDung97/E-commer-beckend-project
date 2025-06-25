import { Product, Category } from '../models/index.js';
import slugify from 'slugify';
import { Op } from 'sequelize';

export const getAllProducts = async (search) => {
  const whereClause = search
    ? {
        name: {
          [Op.like]: `%${search}%`
        }
      }
    : {};

  const products = await Product.findAll({
    where: whereClause,
    include: [
      {
        model: Category,
        as: 'category',
        attributes: ['id', 'name', 'description']
      }
    ]
  });

  return products;
};

export const getProductBySlug = async (slug) => {
  return await Product.findOne({ where: { slug } });
};

export const getProductById = async (id) => {
  return await Product.findByPk(id, {
    include: Category
  });
};

export const createProduct = async (data) => {
  const { name, description, price, quantity, image_url, category_id } = data;

  // Tạo slug từ name
  const slug = slugify(name, { lower: true, strict: true });

  // Kiểm tra slug trùng (tùy chọn)
  const existing = await Product.findOne({ where: { slug } });
  if (existing) {
    throw new Error('Sản phẩm đã tồn tại với tên này!');
  }

  // Tạo sản phẩm
  const product = await Product.create({
    name,
    slug,
    description,
    price,
    quantity,
    image_url,
    category_id
  });

  return product; // hoặc product.toJSON()
};

export const updateProduct = async (id, data) => {
  const product = await Product.findByPk(id);
  if (!product) return null;

  // Nếu có thay đổi tên → tạo slug mới
  if (data.name) {
    data.slug = slugify(data.name, { lower: true, strict: true });
  }

  await product.update(data);
  return product;
};

export const deleteProduct = async (id) => {
  const product = await Product.findByPk(id);
  if (!product) return false;

  await product.destroy(); // sẽ cập nhật deleted_at nếu paranoid: true
  return true;
};

// Lấy danh sách sản phẩm đã xóa
export const getDeletedProducts = async () => {
  const products = await Product.findAll({
    where: {},
    paranoid: false,
    where: {
      deleted_at: {
        [Op.not]: null,
      },
    },
  });
  return products;
};

// Khôi phục sản phẩm đã xóa
export const restoreProduct = async (id) => {
  const product = await Product.findByPk(id, { paranoid: false });
  if (!product || !product.deleted_at) return false;

  await product.restore();
  return true;
};

