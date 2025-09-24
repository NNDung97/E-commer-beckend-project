// models/flash_sale_items.js
import { DataTypes } from "sequelize";
import sequelize from "../config/database.js"; // chỉnh lại nếu bạn khởi tạo sequelize ở chỗ khác

const FlashSaleItem = sequelize.define("FlashSaleItem", {
  id: {
    type: DataTypes.BIGINT,
    autoIncrement: true,
    primaryKey: true
  },
  flash_sale_id: {
    type: DataTypes.BIGINT,
    allowNull: false
  },
  product_id: {
    type: DataTypes.BIGINT,
    allowNull: false
  },
  sale_price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  sold: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  max_per_user: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  }
}, {
  tableName: "flash_sale_items",
  timestamps: false
});

// Associations
FlashSaleItem.associate = (models) => {
  FlashSaleItem.belongsTo(models.FlashSale, {
    foreignKey: "flash_sale_id",
    as: "flashSale"
  });
  FlashSaleItem.hasMany(models.FlashSaleOrder, {
    foreignKey: "flash_sale_item_id",
    as: "orders"
  });
  FlashSaleItem.belongsTo(models.Product, {
    foreignKey: "product_id",
    as: "product"
  });
};

export default FlashSaleItem;
