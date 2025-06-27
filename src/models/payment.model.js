import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Order from './order.model.js';

const Payment = sequelize.define('Payment', {
  order_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  provider: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  provider_payment_id: {
    type: DataTypes.STRING,
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('pending', 'succeeded', 'failed'),
    allowNull: false,
    defaultValue: 'pending',
  },
}, {
  tableName: 'payments',
  timestamps: true,
  underscored: true,
});

export default Payment;