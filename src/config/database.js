const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  protocol: 'postgres',
  logging: console.log("@@@@@@@@@@@@@@@@@@22"),
  
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
});

console.log(' Conectado a la base de datos!!!!!!!!!!!!!!!!!!:', sequelize.config.database);

module.exports = sequelize;
