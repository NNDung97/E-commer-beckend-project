// services/flashSaleItem.service.js
import { FlashSaleItem, FlashSale, Product } from "../models/index.js";

export const createFlashSaleItem = async (data) => {
  try {
    const item = await FlashSaleItem.create(data);
    await item.reload({
      include: [{ model: Product, as: "product" }],
    });
    return item;
  } catch (error) {
    throw new Error("Failed to create flash sale item: " + error.message);
  }
};

// export const getAllFlashSaleItems = async () => {
//   return await FlashSaleItem.findAll({
//     include: [{ model: FlashSale }],
//   });
// };

// export const getFlashSaleItemById = async (id) => {
//   return await FlashSaleItem.findByPk(id, {
//     include: [{ model: FlashSale, as: "flashSale" }],
//   });
// };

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
