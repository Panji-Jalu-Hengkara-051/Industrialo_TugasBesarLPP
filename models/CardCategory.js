// =========================================================================
// SECTION 1: CARD CATEGORY MODEL
// Defines the 4 card categories (TECHNIQUE, SOP, HAND_UPGRADE, VOUCHER).
// =========================================================================
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const CardCategory = sequelize.define("CardCategory", {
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
  }
});

module.exports = CardCategory;
