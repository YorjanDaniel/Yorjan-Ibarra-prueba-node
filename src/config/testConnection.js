require('dotenv').config(); 
const sequelize = require('./database');

sequelize.authenticate()
  .then(() => console.log('Conectado a la base de datos'))
  .catch(err => console.error('Error de conexión:', err));
