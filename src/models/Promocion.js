const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Promocion = sequelize.define(
  'Promocion', 
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    dias_semana: {
      type: DataTypes.ARRAY(DataTypes.INTEGER), 
      allowNull: false
    },
    porcentaje: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    estado: {
      type: DataTypes.BIGINT,
      allowNull: true
    },
    imagen: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  },
  {
    tableName: 'promociones', 
    freezeTableName: true,
    timestamps: false
  }
);

module.exports = Promocion;
