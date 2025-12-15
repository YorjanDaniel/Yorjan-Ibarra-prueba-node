const express = require('express');
const app = express();
require('dotenv').config();

require('./models'); 

app.use(express.json());

app.use('/productos', require('./routes/productRoutes'));

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
