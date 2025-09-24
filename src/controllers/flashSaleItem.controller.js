// controllers/flashSaleItem.controller.js
import * as flashSaleItemService from "../services/flashSaleItem.service.js";

export const createFlashSaleItem = async (req, res) => {
  try {
    const flashSaleId = req.params.flashSaleId;
    const item = await flashSaleItemService.createFlashSaleItem({ ...req.body, flash_sale_id: flashSaleId });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: "Error creating flash sale item", error: error.message });
  }
};

export const getAllFlashSaleItems = async (req, res) => {
  try {
    const items = await flashSaleItemService.getAllFlashSaleItems();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Error fetching flash sale items", error: error.message });
  }
};

export const getFlashSaleItemById = async (req, res) => {
  try {
    const item = await flashSaleItemService.getFlashSaleItemById(req.params.id);
    if (!item) return res.status(404).json({ message: "Flash sale item not found" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: "Error fetching flash sale item", error: error.message });
  }
};

export const updateFlashSaleItem = async (req, res) => {
  try {
    const item = await flashSaleItemService.updateFlashSaleItem(req.params.id, req.body);
    if (!item) return res.status(404).json({ message: "Flash sale item not found" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: "Error updating flash sale item", error: error.message });
  }
};

export const deleteFlashSaleItem = async (req, res) => {
  try {
    const result = await flashSaleItemService.deleteFlashSaleItem(req.params.id);
    if (!result) return res.status(404).json({ message: "Flash sale item not found" });
    res.json({ message: "Flash sale item deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting flash sale item", error: error.message });
  }
};
