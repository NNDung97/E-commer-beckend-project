// services/flashSale.service.js
import { FlashSale, FlashSaleItem, Product } from "../models/index.js";

export const createFlashSale = async (data) => {
  return await FlashSale.create(data);
};

export const getAllFlashSales = async () => {
  return await FlashSale.findAll({
    include: [
      {
        model: FlashSaleItem,
        as: "items", // alias phải trùng với define trong association
        include: [{ model: Product, as: "product" }], // bao gồm thông tin sản phẩm
      },
    ],
  });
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
