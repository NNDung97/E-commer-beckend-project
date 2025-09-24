// services/flashSale.service.js
import { FlashSale, FlashSaleItem, Product } from "../models/index.js";

export const createFlashSale = async (data) => {
  return await FlashSale.create(data);
};

export const getAllFlashSales = async (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;

  const { count, rows } = await FlashSale.findAndCountAll({
    limit,
    offset,
    distinct: true, // để tránh sai count khi join bảng con
    include: [
      {
        model: FlashSaleItem,
        as: "items",
        include: [{ model: Product, as: "product" }],
      },
    ],
    order: [["start_time", "DESC"]], // sắp xếp theo ngày bắt đầu mới nhất
  });

  return {
    total: count,              // tổng số flash sale
    page,
    limit,
    totalPages: Math.ceil(count / limit),
    data: rows,                // dữ liệu flash sale ở trang hiện tại
  };
};

export const getFlashSaleById = async (id) => {
  return await FlashSale.findByPk(id, {
    include: [{ model: FlashSaleItem, as: "items" }],
  });
};

export const updateFlashSale = async (id, data) => {
  const flashSale = await FlashSale.findByPk(id);
  if (!flashSale) return null;
  await flashSale.update(data);
  return flashSale;
};

export const deleteFlashSale = async (id) => {
  const flashSale = await FlashSale.findByPk(id);
  if (!flashSale) return null;
  await flashSale.destroy();
  return true;
};
