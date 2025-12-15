const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Tienda = sequelize.define('tiendas', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'tiendas',
  freezeTableName: true,
  timestamps: false
});

module.exports = Tienda;
