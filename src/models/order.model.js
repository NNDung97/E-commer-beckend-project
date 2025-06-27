import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Order = sequelize.define('Order', {
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  total_price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  payment_method: {
    type: DataTypes.ENUM('cod', 'online'),
    allowNull: false,
    defaultValue: 'cod',
  },
  status: {
    type: DataTypes.ENUM(
      'pending',
      'paid',
      'confirmed',
      'shipped',
      'completed',
      'cancelled',
      'returned'
    ),
    allowNull: false,
    defaultValue: 'pending',
  },
  shipper_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  shipping_status: {
    type: DataTypes.ENUM(
      'unassigned',
      'assigned',
      'picking_up',
      'in_transit',
      'delivered',
      'delivery_failed',
      'returned',
      'incident'
    ),
    allowNull: false,
    defaultValue: 'unassigned',
  },
}, {
  tableName: 'orders',
  timestamps: true,
  underscored: true,
  paranoid: true,
  deletedAt: 'deleted_at',
});

export default Order;
