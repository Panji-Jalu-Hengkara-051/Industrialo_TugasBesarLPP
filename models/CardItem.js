// =========================================================================
// SECTION 1: CARD ITEM MODEL
// Defines individual cards stored in SQLite (code, name, description, price, bonuses).
// =========================================================================
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const CardItem = sequelize.define("CardItem", {
  code: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: ""
  },
  price: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  profitAdd: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  multAdd: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0
  },
  xMult: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 1
  }
});

module.exports = CardItem;
