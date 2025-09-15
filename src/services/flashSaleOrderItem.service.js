// services/flashSaleOrderItem.service.js
import { FlashSaleOrderItem, FlashSaleItem } from "../models/index.js";

export const createOrderItem = async (data) => {
  const flashSaleItem = await FlashSaleItem.findByPk(data.flash_sale_item_id);
  if (!flashSaleItem) {
    throw new Error("FlashSaleItem not found");
  }

  if (flashSaleItem.stock < data.quantity) {
    throw new Error("Not enough stock");
  }
  // Tính giá
  const price = flashSaleItem.sale_price;

  // Trừ stock
  await flashSaleItem.update({
    stock: flashSaleItem.stock - data.quantity,
  });
  // Tạo order item với giá
  return await FlashSaleOrderItem.create({
    ...data,
    price,
  });
};

export const getAllOrderItems = async () => {
  return await FlashSaleOrderItem.findAll({
    include: [{ model: FlashSaleItem, as: 'flashSaleItem' }],
  });
};

export const getOrderItemById = async (id) => {
  return await FlashSaleOrderItem.findByPk(id, {
    include: [{ model: FlashSaleItem, as: 'flashSaleItem' }],
  });
};

export const updateOrderItem = async (id, data) => {
  const item = await FlashSaleOrderItem.findByPk(id);
  if (!item) return null;
  await item.update(data);
  return item;
};

export const deleteOrderItem = async (id) => {
  const item = await FlashSaleOrderItem.findByPk(id);
  if (!item) return null;
  await item.destroy();
  return true;
};
