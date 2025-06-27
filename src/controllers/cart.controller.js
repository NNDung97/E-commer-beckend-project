import * as cartService from '../services/cart.service.js';

export const createCart = async (req, res) => {
  try {
    const cartData = req.body;
    const cart = await cartService.createCart(cartData);
    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export const getCartByUserId = async (req, res) => {
  try {
    const userId = req.params.userId;
    const cart = await cartService.getCartByUserId(userId);
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export const updateCart = async (req, res) => {
  try {
    const cartId = req.params.cartId;
    const updateData = req.body;
    const cart = await cartService.updateCart(cartId, updateData);
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export const deleteCart = async (req, res) => {
  try {
    const cartId = req.params.cartId;
    const result = await cartService.deleteCart(cartId);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export const clearCartByUserId = async (req, res) => {
  try {
    const userId = req.params.userId;
    const result = await cartService.clearCartByUserId(userId);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}