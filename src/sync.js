require('dotenv').config();
const sequelize = require('./config/database');
require('./models');

(async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('Tablas creadas correctamente');
    process.exit();
  } catch (error) {
    console.error(error);
  }
})();
