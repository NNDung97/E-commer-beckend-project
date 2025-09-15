// models/flash_sale_order_items.js
import { DataTypes } from "sequelize";
import sequelize from "../config/database.js"; // chỉnh path nếu khác

const FlashSaleOrderItem = sequelize.define(
  "FlashSaleOrderItem",
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    order_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    flash_sale_item_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false, // snapshot giá tại thời điểm mua
    },
  },
  {
    tableName: "flash_sale_order_items",
    underscored: true,
    timestamps: true,
  }
);

// Associations
FlashSaleOrderItem.associate = (models) => {
  FlashSaleOrderItem.belongsTo(models.FlashSaleOrder, {
    foreignKey: "order_id",
    as: "order",
  });
  FlashSaleOrderItem.belongsTo(models.FlashSaleItem, {
    foreignKey: "flash_sale_item_id",
    as: "flashSaleItem",
  });
};

export default FlashSaleOrderItem;
