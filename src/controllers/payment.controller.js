import * as paymentService from '../services/payment.service.js';

/**
 * Tạo PayPal Order và trả về thông tin để client redirect
 */
export const createPayPalOrder = async (req, res) => {
  try {
    const { orderId } = req.body;
    if (!orderId) {
      return res.status(400).json({ message: 'orderId là bắt buộc' });
    }
    const result = await paymentService.createPayPalOrder(orderId);
    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/**
 * Capture PayPal Order (sau khi client đã thanh toán)
 */
export const capturePayPalOrder = async (req, res) => {
  try {
    const { orderId } = req.body; // PayPal Order ID
    if (!orderId) {
      return res.status(400).json({ message: 'orderId là bắt buộc' });
    }
    const result = await paymentService.capturePayPalOrder(orderId);
    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};