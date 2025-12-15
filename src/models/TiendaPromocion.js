const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const TiendaPromocion = sequelize.define(
  'TiendaPromocion', 
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    tienda_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    promocion_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    inicio: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    fin: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    estado: {
      type: DataTypes.BIGINT,
      allowNull: true
    }
  },
  {
    tableName: 'tiendas_promociones', 
    freezeTableName: true,
    timestamps: false
  }
);

module.exports = TiendaPromocion;
