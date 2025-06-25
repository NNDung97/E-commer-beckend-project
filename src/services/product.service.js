import { Product, Category } from '../models/index.js';
import slugify from 'slugify';
import { Op } from 'sequelize';

export const getAllProducts = async (query) => {
  const {
    page = 1,
    limit = 10,
    search,
    category,
    sort = 'created_desc'
  } = query;

  const offset = (page - 1) * limit;
  const whereClause = {};

  // Tìm kiếm theo tên
  if (search) {
    whereClause.name = { [Op.like]: `%${search}%` };
  }

  // Lọc theo status nếu có
  if (query.status) {
    whereClause.status = query.status;
  }

  // Lọc theo category
  const include = [
    {
      model: Category,
      as: 'category',
      attributes: ['id', 'name', 'slug'],
    }
  ];

  if (category) {
    include[0].where = {
      [Op.or]: [
        { slug: category },
        { id: !isNaN(category) ? parseInt(category) : null }
      ]
    };
    include[0].required = true; // Nếu muốn chỉ lấy sản phẩm có category match
  }

  // Sắp xếp
  let order = [['created_at', 'DESC']];
  if (sort === 'price_asc') order = [['price', 'ASC']];
  if (sort === 'price_desc') order = [['price', 'DESC']];
  if (sort === 'name_asc') order = [['name', 'ASC']];
  if (sort === 'created_asc') order = [['created_at', 'ASC']];

  const { rows, count } = await Product.findAndCountAll({
    where: whereClause,
    include,
    offset: parseInt(offset),
    limit: parseInt(limit),
    order
  });

  return {
    products: rows,
    total: count,
    currentPage: parseInt(page),
    totalPages: Math.ceil(count / limit)
  };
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

export const updateProductStatus = async (id, newStatus) => {
  const product = await Product.findByPk(id);
  if (!product) return null;

  product.status = newStatus;
  await product.save();

  return product;
};

export const getLowStockProducts = async (minQuantity = 10) => {
  const products = await Product.findAll({
    where: {
      quantity: {
        [Op.lt]: minQuantity,
      },
      status: 'active',          // ✅ Optional: Chỉ lấy sản phẩm đang active
    },
    include: [{
      model: Category,
      as: 'category',
      attributes: ['id', 'name', 'slug'],
    }],
  });

  return products;
};