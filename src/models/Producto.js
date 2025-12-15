const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Producto = sequelize.define(
  'Producto', 
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    estado: DataTypes.SMALLINT,
    kit: DataTypes.SMALLINT,
    barcode: DataTypes.STRING(30),
    nombre: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    presentacion: DataTypes.STRING(25),
    descripcion: DataTypes.STRING(500),
    foto: DataTypes.STRING(120),
    peso: DataTypes.DECIMAL(6, 2)
  },
  {
    tableName: 'Productos', 
    freezeTableName: true,
    timestamps: false
  }
);

module.exports = Producto;
