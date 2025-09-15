// models/flash_sale_orders.js
import { DataTypes } from "sequelize";
import sequelize from "../config/database.js"; // chỉnh path nếu khác

const FlashSaleOrder = sequelize.define(
  "FlashSaleOrder",
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    total_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM(
        "pending",
        "paid",
        "shipped",
        "completed",
        "cancelled"
      ),
      defaultValue: "pending",
    },
  },
  {
    tableName: "flash_sale_orders",
    underscored: true,
    timestamps: true,
  }
);

// Associations
FlashSaleOrder.associate = (models) => {
  FlashSaleOrder.hasMany(models.FlashSaleOrderItem, {
    foreignKey: "order_id",
    as: "items",
  });
  FlashSaleOrder.belongsTo(models.User, {
    foreignKey: "user_id",
    as: "user",
  });
};

export default FlashSaleOrder;
