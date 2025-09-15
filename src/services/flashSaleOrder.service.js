// services/flashSaleOrder.service.js
import {FlashSaleOrder, FlashSaleOrderItem, FlashSaleItem } from "../models/index.js";

export const createOrder = async (user_id, items) => {
  if (!user_id) throw new Error("user_id là bắt buộc");
  if (!items?.length) throw new Error("Danh sách items không được rỗng");

  return await FlashSaleOrder.sequelize.transaction(async (t) => {
    // Lấy danh sách sản phẩm trong flash sale
    const itemIds = items.map((i) => i.flash_sale_item_id);

    const flashSaleItems = await FlashSaleItem.findAll({
      where: { id: itemIds },
      transaction: t,
      lock: t.LOCK.UPDATE, // khóa record để tránh oversell
    });

    const itemMap = Object.fromEntries(flashSaleItems.map((i) => [i.id, i]));

    let total_price = 0;
    const orderItemsData = [];
    const updatePromises = [];

    for (const item of items) {
      const flashSaleItem = itemMap[item.flash_sale_item_id];
      if (!flashSaleItem) throw new Error("FlashSaleItem not found");

      if (flashSaleItem.stock < item.quantity) {
        throw new Error(`Not enough stock for item ${item.flash_sale_item_id}`);
      }

      // Tính tiền
      const itemPrice = flashSaleItem.sale_price * item.quantity;
      total_price += itemPrice;

      // Chuẩn bị dữ liệu cho bảng order items
      orderItemsData.push({
        flash_sale_item_id: item.flash_sale_item_id,
        quantity: item.quantity,
        price: flashSaleItem.sale_price,
      });

      // Giảm stock
      updatePromises.push(
        flashSaleItem.update(
          { stock: flashSaleItem.stock - item.quantity },
          { transaction: t }
        )
      );
    }

    // Tạo order
    const order = await FlashSaleOrder.create(
      { user_id, total_price },
      { transaction: t }
    );

    // Gắn order_id vào orderItemsData
    orderItemsData.forEach((oi) => (oi.order_id = order.id));

    // Tạo order items
    await FlashSaleOrderItem.bulkCreate(orderItemsData, { transaction: t });

    // Update stock song song
    await Promise.all(updatePromises);

    return order;
  });
};


export const getAllOrders = async () => {
  return await FlashSaleOrder.findAll({
    include: [
      { 
        model: FlashSaleOrderItem,
        as: "items"
          // include: [
          //   {
          //     model: FlashSaleItem,
          //     as: "flashSaleItem"
          //   }
          // ]
      }
    ],
  });
};

export const getOrderById = async (id) => {
  return await FlashSaleOrder.findByPk(id, {
    include: [
      { 
        model: FlashSaleOrderItem, 
        as: "items",
        include: [{ model: FlashSaleItem, as: "flashSaleItem" }] 
      }
    ],
  });
};

export const updateOrderStatus = async (id, status) => {
  const order = await FlashSaleOrder.findByPk(id);
  if (!order) return null;
  await order.update({ status });
  return order;
};

export const deleteOrder = async (id) => {
  const order = await FlashSaleOrder.findByPk(id);
  if (!order) return null;
  await order.destroy();
  return true;
};
