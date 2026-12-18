// =========================================================================
// SECTION 1: DATABASE CONFIGURATION
// Connects Sequelize to the local SQLite database file (industrialo-cards.sqlite).
// =========================================================================
const path = require("path");
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "..", "industrialo-cards.sqlite"),
  logging: false
});

module.exports = sequelize;
