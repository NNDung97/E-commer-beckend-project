// services/flashSaleItem.service.js
import { FlashSaleItem, FlashSale } from "../models/index.js";

export const createFlashSaleItem = async (data) => {
  return await FlashSaleItem.create(data);
};

export const getAllFlashSaleItems = async () => {
  return await FlashSaleItem.findAll({
    include: [{ model: FlashSale }],
  });
};

export const getFlashSaleItemById = async (id) => {
  return await FlashSaleItem.findByPk(id, {
    include: [{ model: FlashSale }],
  });
};

export const updateFlashSaleItem = async (id, data) => {
  const item = await FlashSaleItem.findByPk(id);
  if (!item) return null;
  await item.update(data);
  return item;
};

export const deleteFlashSaleItem = async (id) => {
  const item = await FlashSaleItem.findByPk(id);
  if (!item) return null;
  await item.destroy();
  return true;
};
