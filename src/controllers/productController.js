const { Producto, Tienda, Categoria, Promocion, TiendaPromocion } = require('../models');
const sequelize = require('../config/database');
const { QueryTypes } = require('sequelize'); // ✅ Solo una vez aquí


// CREAR PRODUCTO (POST)

const createProduct = async (req, res) => {
  try {
    const {
      estado = 1,
      kit = 0,
      barcode,
      nombre,
      presentacion,
      descripcion,
      foto,
      peso
    } = req.body;

    if (!nombre) {
      return res.status(400).json({ message: 'Nombre es obligatorio' });
    }

    const product = await Producto.create({
      estado,
      kit,
      barcode,
      nombre,
      presentacion: presentacion || null,
      descripcion,
      foto,
      peso
    });

    return res.status(201).json({
      message: 'Producto creado correctamente',
      producto: product
    });

  } catch (error) {
    console.error('❌ ERROR CREATE PRODUCT:', error);
    return res.status(500).json({ message: error.message });
  }
};

// GET PRODUCTOS CON STOCK


const getProductosConStock = async (req, res) => {
  try {
    const sql = `
      SELECT p.id AS "idProducto",
             p.nombre,
             COALESCE(p.presentacion, '') AS presentacion,
             COALESCE(
               json_agg(
                 json_build_object(
                   'idTienda', t.id,
                   'nombre', t.nombre,
                   'stock', ps.cantidad
                 ) ORDER BY t.nombre
               ) FILTER (WHERE t.id IS NOT NULL),
               '[]'
             ) AS tiendas
      FROM "Productos" p
      LEFT JOIN productos_stocks ps ON ps."ProductoId" = p.id
      LEFT JOIN tiendas t ON t.id = ps."tiendaId"
      WHERE p.estado = 1
      GROUP BY p.id, p.nombre, p.presentacion
      ORDER BY p.nombre;
    `;

    const productos = await sequelize.query(sql, { 
      type: QueryTypes.SELECT 
    });

    return res.status(200).json({
      message: 'consultado correctamente',
      data: productos
    });
  } catch (error) {
    console.error('❌ ERROR GET PRODUCTOS CON STOCK:', error);
    return res.status(500).json({ 
      message: 'Error al consultar productos',
      error: error.message 
    });
  }
};


// GET TOP 10 PRODUCTOS MÁS VENDIDOS
const getTopProductos = async (req, res) => {
  try {
    const sql = `
      SELECT p.id AS "idProducto",
             p.nombre,
             COALESCE(p.presentacion,'') AS presentacion,
             COALESCE(SUM(pp.cantidad),0) AS "unidadesVendidas"
      FROM "Productos" p
      JOIN pedidos_productos pp ON pp.id_producto = p.id
      GROUP BY p.id, p.nombre, p.presentacion
      ORDER BY "unidadesVendidas" DESC
      LIMIT 10;
    `;

    const productos = await sequelize.query(sql, { type: QueryTypes.SELECT });

    return res.json({
      message: 'Consultado correctamente',
      data: productos
    });
  } catch (error) {
    console.error('❌ ERROR GET TOP PRODUCTOS:', error);
    return res.status(500).json({ message: error.message });
  }
};


// GET CATEGORIAS CON PRODUCTOS
const getCategoriasConProductos = async (req, res) => {
  try {
    const sql = `
      SELECT c.id AS "idCategoria",
             c.nombre,
             COUNT(DISTINCT pc.id_productos)::integer AS "cantProductos"
      FROM categorias c
      JOIN productos_categorias pc ON pc.id_categoris = c.id
      JOIN "Productos" p ON p.id = pc.id_productos
      WHERE p.estado = 1
      GROUP BY c.id, c.nombre
      HAVING COUNT(DISTINCT pc.id_productos) > 0
      ORDER BY "cantProductos" DESC;
    `;

    const categorias = await sequelize.query(sql, { type: QueryTypes.SELECT });

    return res.status(200).json({
      message: 'consultado correctamente',
      data: categorias
    });
  } catch (error) {
    console.error('❌ ERROR GET CATEGORIAS CON PRODUCTOS:', error);
    return res.status(500).json({ message: error.message });
  }
};


// GET PROMOCIONES POR DIA

const getPromocionesPorDia = async (req, res) => {
  try {
    const dia = parseInt(req.query.dia); 

    const sql = `
      SELECT pr.id, pr.nombre, pr.dias_semana, pr.porcentaje, pr.estado, pr.imagen,
             json_agg(json_build_object('idTienda', tp.tienda_id, 'inicio', tp.inicio, 'fin', tp.fin)) AS tiendas
      FROM promociones pr
      LEFT JOIN tiendas_promociones tp ON tp.promocion_id = pr.id
      WHERE pr.dias_semana[${dia}] = 1
      GROUP BY pr.id
      ORDER BY pr.id;
    `;

    const promociones = await sequelize.query(sql, { type: QueryTypes.SELECT });

    return res.json({
      message: 'Consultado correctamente',
      data: promociones
    });
  } catch (error) {
    console.error('❌ ERROR GET PROMOCIONES POR DIA:', error);
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProduct,
  getProductosConStock,
  getTopProductos,
  getCategoriasConProductos,
  getPromocionesPorDia
};