import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  displayname: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  avatar_url:{
    type: DataTypes.STRING,
    allowNull: true,
    },
  phonenumber: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  birthday: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  useremail: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  gender: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  address: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  userpassword: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  userrole: {
    type: DataTypes.STRING,
    defaultValue: 'user',
  },
  isactive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  refreshtoken: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  OTP: {
    type: DataTypes.STRING(6),
    allowNull: true,
  },
  OTPExpire: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  isVerified: {
  type: DataTypes.BOOLEAN,
  allowNull: false,
  defaultValue: false,
  },
  oauth_id: {
  type: DataTypes.STRING(225),
  allowNull: false,
  defaultValue: 'LOCAL',
  },
  oauth_provider: {
  type: DataTypes.STRING(225),
  allowNull: false,
  defaultValue: 'LOCAL',
  },
}, {
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

export default User;