const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const PedidoProducto = sequelize.define('pedidos_productos', {
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'pedidos_productos',
  freezeTableName: true,
  timestamps: false
});

module.exports = PedidoProducto;
