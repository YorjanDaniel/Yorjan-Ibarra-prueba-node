const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProductoStock = sequelize.define('productos_stocks', {
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'productos_stocks',
  freezeTableName: true,
  timestamps: false
});

module.exports = ProductoStock;
