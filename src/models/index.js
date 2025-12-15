const Producto = require('./Producto');
const Pedido = require('./Pedido');
const PedidoProducto = require('./PedidoProducto');
const Tienda = require('./Tienda');
const ProductoStock = require('./ProductoStock');
const Categoria = require('./Categoria');
const Promocion = require('./Promocion');
const TiendaPromocion = require('./TiendaPromocion');

// Relaciones
Producto.belongsToMany(Tienda, { through: ProductoStock });
Tienda.belongsToMany(Producto, { through: ProductoStock });

Pedido.belongsToMany(Producto, { through: PedidoProducto });
Producto.belongsToMany(Pedido, { through: PedidoProducto });

Categoria.hasMany(Producto);
Producto.belongsTo(Categoria);

Promocion.belongsToMany(Tienda, { through: TiendaPromocion });
Tienda.belongsToMany(Promocion, { through: TiendaPromocion });

module.exports = {
  Producto,
  Pedido,
  PedidoProducto,
  Tienda,
  ProductoStock,
  Categoria,
  Promocion,
  TiendaPromocion
};
