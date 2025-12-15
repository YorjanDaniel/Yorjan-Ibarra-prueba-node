const express = require('express');
const {
  createProduct,
  getProductosConStock,
  getTopProductos,
  getCategoriasConProductos,
  getPromocionesPorDia
} = require('../controllers/productController');

const router = express.Router();

/**
 * PRODUCTOS
 */

// POST http://localhost:3000/productos
router.post('/', createProduct);

// GET http://localhost:3000/productos/stock
router.get('/stock', getProductosConStock);

// GET http://localhost:3000/productos/top
router.get('/top', getTopProductos);

/**
 * CATEGORÍAS
 */

// GET http://localhost:3000/productos/categorias
router.get('/categorias', getCategoriasConProductos);

/**
 * PROMOCIONES
 */

// GET http://localhost:3000/productos/promociones?dia=3
router.get('/promociones', getPromocionesPorDia);

module.exports = router;
