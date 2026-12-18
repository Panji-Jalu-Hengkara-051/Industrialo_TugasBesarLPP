// =========================================================================
// SECTION 1: MODEL ASSOCIATIONS
// Links CardCategory (1) -> CardItem (many) and exports Sequelize instance.
// =========================================================================
const sequelize = require("../config/database");
const CardCategory = require("./CardCategory");
const CardItem = require("./CardItem");

CardCategory.hasMany(CardItem, { foreignKey: "categoryId", onDelete: "CASCADE" });
CardItem.belongsTo(CardCategory, { foreignKey: "categoryId" });

module.exports = { sequelize, CardCategory, CardItem };
