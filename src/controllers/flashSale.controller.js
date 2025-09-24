// controllers/flashSale.controller.js
import * as flashSaleService from "../services/flashSale.service.js";

export const createFlashSale = async (req, res) => {
  try {
    const flashSale = await flashSaleService.createFlashSale(req.body);
    res.status(201).json(flashSale);
  } catch (error) {
    res.status(500).json({ message: "Error creating flash sale", error: error.message });
  }
};

export const getAllFlashSales = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const result = await flashSaleService.getAllFlashSales(page, limit);

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const getFlashSaleById = async (req, res) => {
  try {
    const sale = await flashSaleService.getFlashSaleById(req.params.id);
    if (!sale) return res.status(404).json({ message: "Flash sale not found" });
    res.json(sale);
  } catch (error) {
    res.status(500).json({ message: "Error fetching flash sale", error: error.message });
  }
};

export const updateFlashSale = async (req, res) => {
  try {
    const sale = await flashSaleService.updateFlashSale(req.params.id, req.body);
    if (!sale) return res.status(404).json({ message: "Flash sale not found" });
    res.json(sale);
  } catch (error) {
    res.status(500).json({ message: "Error updating flash sale", error: error.message });
  }
};

export const deleteFlashSale = async (req, res) => {
  try {
    const result = await flashSaleService.deleteFlashSale(req.params.id);
    if (!result) return res.status(404).json({ message: "Flash sale not found" });
    res.json({ message: "Flash sale deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting flash sale", error: error.message });
  }
};
