// models/flash_sales.js
import { DataTypes } from "sequelize";
import sequelize from "../config/database.js"; // hoặc từ index nếu bạn đã setup sẵn

const FlashSale = sequelize.define("FlashSale", {
  id: {
    type: DataTypes.BIGINT,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  start_time: {
    type: DataTypes.DATE,
    allowNull: false
  },
  end_time: {
    type: DataTypes.DATE,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM("upcoming", "running", "ended"),
    defaultValue: "upcoming"
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: "flash_sales",
  timestamps: false
});

// Associations (nếu bạn dùng index.js để gom models thì khai báo ở đó cho sạch)
// Nhưng nếu muốn gắn trực tiếp:
FlashSale.associate = (models) => {
  FlashSale.hasMany(models.FlashSaleItem, {
    foreignKey: "flash_sale_id",
    as: "items" // alias để truy cập các sản phẩm trong flash sale
  });
};

export default FlashSale;
