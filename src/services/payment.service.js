import paypal from '@paypal/checkout-server-sdk';
import { Order, Payment } from '../models/index.js';

/**
 * Khởi tạo PayPal client
 */
function paypalClient() {
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
  const mode = process.env.PAYPAL_MODE || 'sandbox'; // 'sandbox' or 'live'

  if (!clientId || !clientSecret) {
    throw new Error('Missing PayPal credentials: ensure PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET are set');
  }

  let env;
  if (mode === 'live') {
    env = new paypal.core.LiveEnvironment(clientId, clientSecret);
  } else {
    env = new paypal.core.SandboxEnvironment(clientId, clientSecret);
  }

  return new paypal.core.PayPalHttpClient(env);
}

/**
 * Tạo PayPal Order
 * @param {number} orderId - ID đơn hàng trong hệ thống
 */
export const createPayPalOrder = async (orderId) => {
  // Lấy đơn hàng
  const order = await Order.findByPk(orderId);
  if (!order) throw new Error('Không tìm thấy đơn hàng');

  // Tạo request PayPal
  const request = new paypal.orders.OrdersCreateRequest();
  request.prefer('return=representation');
  request.requestBody({
    intent: 'CAPTURE',
    purchase_units: [{
      reference_id: order.id.toString(),
      amount: {
        currency_code: 'USD',
        value: order.total_price.toString(),
      },
    }],
  });

  // Thực thi tạo Order trên PayPal
  const response = await paypalClient().execute(request);

  // Lưu bản ghi payment
  await Payment.create({
    order_id: order.id,
    provider: 'paypal',
    provider_payment_id: response.result.id,
    amount: order.total_price,
    status: 'pending',
  });

  return response.result;
};

/**
 * Capture PayPal Order khi khách thanh toán thành công
 * @param {string} providerPaymentId - PayPal Order ID
 */
export const capturePayPalOrder = async (providerPaymentId) => {
  // Tạo request capture
  const request = new paypal.orders.OrdersCaptureRequest(providerPaymentId);
  request.requestBody({});

  // Thực thi capture
  const response = await paypalClient().execute(request);

  // Cập nhật bản ghi payment
  const payment = await Payment.findOne({ where: { provider_payment_id: providerPaymentId } });
  if (!payment) throw new Error('Không tìm thấy bản ghi payment');

  if (response.result.status === 'COMPLETED') {
    payment.status = 'succeeded';
    await payment.save();
    // Cập nhật trạng thái đơn thành paid
    await Order.update(
      { status: 'paid' },
      { where: { id: payment.order_id } }
    );
  } else {
    payment.status = 'failed';
    await payment.save();
  }

  return response.result;
};
