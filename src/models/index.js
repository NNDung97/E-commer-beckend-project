import Product from './product.model.js';
import Category from './category.model.js';
import Order from './order.model.js';
import OrderItem from './order_item.model.js';
import Message from './message.model.js';
import Notification from './notification.model.js';
import ProductImage from './productImage.model.js';
import ProductReview from './productReview.model.js';
import User from './user.model.js';
import Payment from './payment.model.js';
import Cart from './cart.model.js';
import FlashSale from "./flashSale.model.js";
import FlashSaleItem from "./flashSaleItem.model.js";
import FlashSaleOrder from "./flashSaleOrder.model.js";
import FlashSaleOrderItem from "./flashSaleOrderItem.model.js";

// ==== Product - Category ====
Category.hasMany(Product, { foreignKey: 'category_id' });
Product.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });

// ==== Order - OrderItem ====
Order.hasMany(OrderItem, { foreignKey: 'order_id', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });

// ==== Order - Shipper (User) ====
User.hasMany(Order, { foreignKey: 'shipper_id', as: 'assignedOrders' });
Order.belongsTo(User, { foreignKey: 'shipper_id', as: 'shipper' });

// ==== Message - User ====
User.hasMany(Message, { foreignKey: 'sender_id', as: 'sentMessages' });
User.hasMany(Message, { foreignKey: 'receiver_id', as: 'receivedMessages' });
Message.belongsTo(User, { foreignKey: 'sender_id', as: 'sender' });
Message.belongsTo(User, { foreignKey: 'receiver_id', as: 'receiver' });

// ==== Notification - User ====
User.hasMany(Notification, { foreignKey: 'user_id', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// ==== Product - ProductImage ====
Product.hasMany(ProductImage, { foreignKey: 'product_id', as: 'images' });
ProductImage.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });

// ==== Product - ProductReview ====
Product.hasMany(ProductReview, { foreignKey: 'product_id', as: 'reviews' });
ProductReview.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });

User.hasMany(ProductReview, { foreignKey: 'user_id', as: 'productReviews' });
ProductReview.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// ==== Payment - Order ====
Order.hasMany(Payment, { foreignKey: 'order_id', as: 'payments' });
Payment.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });

// ==== Cart – User / Product ====
User.hasMany(Cart,    { foreignKey: 'user_id', as: 'carts' });
Cart.belongsTo(User,  { foreignKey: 'user_id', as: 'user' });

Product.hasMany(Cart, { foreignKey: 'product_id', as: 'cartItems' });
Cart.belongsTo(Product,{ foreignKey: 'product_id', as: 'product'  });

// ==== Flash Sale - Flash Sale Item ====
FlashSale.hasMany(FlashSaleItem, { foreignKey: 'flash_sale_id', as: 'items' });
FlashSaleItem.belongsTo(FlashSale, { foreignKey: 'flash_sale_id', as: 'flashSale' });
FlashSaleItem.belongsTo(Product, { foreignKey: "product_id", as: "product" });
// ==== Flash Sale Order - Flash Sale Order Item ====
FlashSaleOrder.hasMany(FlashSaleOrderItem, { foreignKey: 'order_id', as: 'items' });
FlashSaleOrderItem.belongsTo(FlashSaleOrder, { foreignKey: 'order_id', as: 'order' });
// ==== Flash Sale Item - Flash Sale Order Item ====
FlashSaleItem.hasMany(FlashSaleOrderItem, { foreignKey: 'flash_sale_item_id', as: 'orderItems' });
FlashSaleOrderItem.belongsTo(FlashSaleItem, { foreignKey: 'flash_sale_item_id', as: 'flashSaleItem' });

export {
  Product,
  Category,
  Order,
  OrderItem,
  Message,
  Notification,
  ProductImage,
  ProductReview,
  User,
  Payment,
  Cart,
  FlashSale,
  FlashSaleItem,
  FlashSaleOrder,
  FlashSaleOrderItem
};
