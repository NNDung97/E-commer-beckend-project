// controllers/flashSaleOrderItem.controller.js
import * as flashSaleOrderItemService from "../services/flashSaleOrderItem.service.js";

export const createOrderItem = async (req, res) => {
  try {
    const item = await flashSaleOrderItemService.createOrderItem(req.body);
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: "Error creating order item", error: error.message });
  }
};

export const getAllOrderItems = async (req, res) => {
  try {
    const items = await flashSaleOrderItemService.getAllOrderItems();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Error fetching order items", error: error.message });
  }
};

export const getOrderItemById = async (req, res) => {
  try {
    const item = await flashSaleOrderItemService.getOrderItemById(req.params.id);
    if (!item) return res.status(404).json({ message: "Order item not found" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: "Error fetching order item", error: error.message });
  }
};

export const updateOrderItem = async (req, res) => {
  try {
    const item = await flashSaleOrderItemService.updateOrderItem(req.params.id, req.body);
    if (!item) return res.status(404).json({ message: "Order item not found" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: "Error updating order item", error: error.message });
  }
};

export const deleteOrderItem = async (req, res) => {
  try {
    const result = await flashSaleOrderItemService.deleteOrderItem(req.params.id);
    if (!result) return res.status(404).json({ message: "Order item not found" });
    res.json({ message: "Order item deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting order item", error: error.message });
  }
};
