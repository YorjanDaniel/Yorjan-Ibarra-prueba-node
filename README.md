Market API - Prueba Técnica Node.js

Sistema de gestión de productos, categorías, stock y promociones para tiendas múltiples.

📋 Tabla de Contenidos

Descripción
Tecnologías
Requisitos Previos
Instalación
Configuración
Estructura del Proyecto
Endpoints
Modelos de Datos
Ejemplos de Uso
Scripts SQL
Autor


📖 Descripción
API REST desarrollada con Node.js y Express que permite gestionar un sistema de market con múltiples tiendas. La aplicación proporciona endpoints para:

Listar productos con información de stock por tienda
Obtener los productos más vendidos
Consultar categorías con su cantidad de productos
Filtrar promociones activas por día de la semana


🛠 Tecnologías

Node.js v18.x o superior
Express.js v4.x - Framework web
Sequelize v6.x - ORM para PostgreSQL
PostgreSQL - Base de datos (Supabase)
dotenv - Gestión de variables de entorno


📦 Requisitos Previos
Antes de comenzar, asegúrate de tener instalado:

Node.js (v18 o superior)
npm o yarn
Cuenta en Supabase (o PostgreSQL local)
Postman o Thunder Client (opcional, para pruebas)


🚀 Instalación
1. Clonar el repositorio
bashgit clone https://github.com/tu-usuario/tu-repo-prueba-node.git
cd tu-repo-prueba-node
2. Instalar dependencias
bashnpm install
3. Configurar variables de entorno
Crea un archivo .env en la raíz del proyecto:
env# Database Configuration (Supabase)
DB_HOST=tu-proyecto.supabase.co
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=tu-contraseña-segura
DB_PORT=5432

# Server Configuration
PORT=3000
NODE_ENV=development
4. Verificar conexión a la base de datos
bashnode src/server.js
Deberías ver:
🚀 Servidor corriendo en http://localhost:3000
✅ Conectado a la base de datos: postgres

⚙️ Configuración
Variables de Entorno
VariableDescripciónEjemploDB_HOSTHost de la base de datosabc123.supabase.coDB_NAMENombre de la base de datospostgresDB_USERUsuario de la base de datospostgresDB_PASSWORDContraseña de la base de datostu_passwordDB_PORTPuerto de PostgreSQL5432PORTPuerto del servidor Express3000


🌐 Endpoints
Base URL
http://localhost:3000

1️⃣ Listar Productos con Stock por Tienda
Obtiene todos los productos activos con información de stock en cada tienda donde está disponible.
Endpoint:
GET /productos/stock
Respuesta exitosa (200):
json{
  "message": "consultado correctamente",
  "data": [
    {
      "idProducto": 1,
      "nombre": "Cerveza Aguila",
      "presentacion": "355ml",
      "tiendas": [
        {
          "idTienda": 2,
          "nombre": "Mas x menos",
          "stock": 100
        },
        {
          "idTienda": 4,
          "nombre": "Exito",
          "stock": 250
        }
      ]
    }
  ]
}
Tablas consultadas:

Productos
productos_stocks
tiendas


2️⃣ Top 10 Productos Más Vendidos
Lista los 10 productos con mayor cantidad de unidades vendidas en orden descendente.
Endpoint:
GET /productos/top
Respuesta exitosa (200):
json{
  "message": "Consultado correctamente",
  "data": [
    {
      "idProducto": 5,
      "nombre": "Gaseosa Postobon",
      "presentacion": "355ml",
      "unidadesVendidas": 1500
    },
    {
      "idProducto": 12,
      "nombre": "Cerveza Poker",
      "presentacion": "330ml",
      "unidadesVendidas": 1200
    }
  ]
}
Tablas consultadas:

Productos
pedidos_productos


3️⃣ Categorías con Productos
Lista las categorías que tienen al menos un producto, ordenadas descendentemente por cantidad de productos.
Endpoint:
GET /productos/categorias
Respuesta exitosa (200):
json{
  "message": "consultado correctamente",
  "data": [
    {
      "idCategoria": 12,
      "nombre": "Frutas y verduras",
      "cantProductos": 20
    },
    {
      "idCategoria": 18,
      "nombre": "Bebidas",
      "cantProductos": 15
    }
  ]
}
Tablas consultadas:

categorias
productos_categorias
Productos


4️⃣ Promociones por Día de la Semana
Lista las promociones activas para un día específico de la semana, junto con las tiendas donde aplican.
Endpoint:
GET /productos/promociones?dia={numero}
Parámetros Query:
ParámetroTipoRequeridoDescripciónValoresdianumberSíDía de la semana1-7 (1=Lunes, 7=Domingo)
Ejemplos:
GET /productos/promociones?dia=1  # Lunes
GET /productos/promociones?dia=3  # Miércoles
GET /productos/promociones?dia=5  # Viernes
Respuesta exitosa (200):
json{
  "message": "consultado correctamente",
  "data": [
    {
      "idPromocion": 1,
      "nombre": "Miercoles Felices",
      "tiendas": [
        "mas x menos",
        "exito",
        "D1"
      ]
    },
    {
      "idPromocion": 5,
      "nombre": "Miercoles de 2x1",
      "tiendas": [
        "Dolar city",
        "D1"
      ]
    }
  ]
}
Error de validación (400):
json{
  "message": "El parámetro 'dia' debe ser un número entre 1 y 7 (1=Lunes, 7=Domingo)"
}
Tablas consultadas:

promociones
tiendas_promociones
tiendas


🔨 Crear Producto (Bonus)
Crea un nuevo producto en el sistema.
Endpoint:
POST /productos
Body (JSON):
json{
  "nombre": "Gaseosa Colombiana",
  "presentacion": "400ml",
  "barcode": "7891234567890",
  "descripcion": "Bebida gaseosa sabor colombiana",
  "foto": "https://ejemplo.com/imagen.jpg",
  "peso": 0.4,
  "estado": 1,
  "kit": 0
}
Campos:
CampoTipoRequeridoDescripciónPor defectonombrestringSíNombre del producto-presentacionstringNoTamaño/presentaciónnullbarcodestringNoCódigo de barrasnulldescripcionstringNoDescripción del productonullfotostringNoURL de la imagennullpesonumberNoPeso en kgnullestadonumberNo1=Activo, 0=Inactivo1kitnumberNo1=Es kit, 0=No es kit0
Respuesta exitosa (201):
json{
  "message": "Producto creado correctamente",
  "producto": {
    "id": 100,
    "nombre": "Gaseosa Colombiana",
    "presentacion": "400ml",
    "barcode": "7891234567890",
    "descripcion": "Bebida gaseosa sabor colombiana",
    "foto": "https://ejemplo.com/imagen.jpg",
    "peso": 0.4,
    "estado": 1,
    "kit": 0
  }
}


💡 Ejemplos de Uso
Usando cURL
bash# 1. Productos con stock
curl http://localhost:3000/productos/stock

# 2. Top 10 productos
curl http://localhost:3000/productos/top

# 3. Categorías
curl http://localhost:3000/productos/categorias

# 4. Promociones de miércoles
curl "http://localhost:3000/productos/promociones?dia=3"

# 5. Crear producto
curl -X POST http://localhost:3000/productos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Cerveza Club Colombia",
    "presentacion": "330ml",
    "barcode": "7702010001234"
  }'
Usando JavaScript (fetch)
javascript// Obtener productos con stock
fetch('http://localhost:3000/productos/stock')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));

// Crear producto
fetch('http://localhost:3000/productos', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    nombre: 'Jugo Hit',
    presentacion: '200ml'
  })
})
  .then(res => res.json())
  .then(data => console.log(data));

🗃️ Scripts SQL
Insertar Categorías
sqlINSERT INTO categorias (nombre, adultos) VALUES
('Bebidas', 0),
('Cervezas', 18),
('Licores', 18),
('Snacks', 0),
('Lácteos', 0),
('Frutas y verduras', 0),
('Carnes', 0),
('Panadería', 0);
Relacionar Productos con Categorías
sql-- Asignar todas las cervezas a la categoría "Cervezas" (ID 2)
INSERT INTO productos_categorias (id_categoris, id_productos)
SELECT 2, id FROM "Productos" WHERE nombre ILIKE '%cerveza%';

-- Asignar bebidas a la categoría "Bebidas" (ID 1)
INSERT INTO productos_categorias (id_categoris, id_productos)
SELECT 1, id FROM "Productos" WHERE nombre ILIKE '%gaseosa%' OR nombre ILIKE '%jugo%';
Insertar Stock de Productos
sql-- Agregar stock del producto 1 en tienda 2
INSERT INTO productos_stocks ("ProductoId", "tiendaId", cantidad, fecha_ingreso)
VALUES (1, 2, 100, CURRENT_DATE);

-- Agregar stock del producto 1 en tienda 4
INSERT INTO productos_stocks ("ProductoId", "tiendaId", cantidad, fecha_ingreso)
VALUES (1, 4, 250, CURRENT_DATE);
Insertar Promociones
sql-- Promoción "Miércoles Felices" (solo miércoles)
INSERT INTO promociones (nombre, dias_semana, porcentaje, estado, imagen)
VALUES (
  'Miercoles Felices',
  ARRAY[0, 0, 1, 0, 0, 0, 0],  -- Solo miércoles
  20,
  1,
  'https://ejemplo.com/promo.jpg'
);

-- Relacionar promoción con tiendas
INSERT INTO tiendas_promociones (promocion_id, tienda_id, inicio, fin)
VALUES 
  (1, 2, '09:00', '18:00'),  -- Tienda "Mas x menos"
  (1, 4, '10:00', '20:00');  -- Tienda "Exito"

🧪 Pruebas
Verificar que el servidor esté corriendo
bashcurl http://localhost:3000/productos/stock
Verificar conexión a base de datos
Revisa los logs del servidor. Deberías ver:
✅ Conectado a la base de datos: postgres
Colección de Postman
Importa esta colección en Postman para probar todos los endpoints:
Descargar colección (crear archivo separado)

🐛 Solución de Problemas
Error: "Cannot GET /productos/stock"
Problema: La ruta no está registrada.
Solución: Verifica que en productRoutes.js tengas:
javascriptrouter.get('/stock', getProductosConStock);
Error: "relation does not exist"
Problema: Una tabla no existe en la base de datos.
Solución:

Verifica que todas las tablas estén creadas en Supabase
Revisa que los nombres coincidan exactamente (mayúsculas/minúsculas)

Error: "column does not exist"
Problema: Una columna no existe o tiene otro nombre.
Solución:

Verifica la estructura de las tablas en Supabase
Ajusta los nombres en las queries SQL

La respuesta está vacía data: []
Problema: No hay datos en las tablas relacionadas.
Solución:

Inserta datos de prueba usando los scripts SQL
Verifica que las relaciones entre tablas estén correctas


📚 Recursos Adicionales

Documentación de Express
Documentación de Sequelize
Documentación de Supabase
PostgreSQL Docs


👨‍💻 Autor
Yorjan Daniel Ibarra Villamizar


Email: yorjanibarra82@gmail.com



📄 Licencia
Este proyecto fue desarrollado como parte de una prueba técnica para Campuslands.

🙏 Agradecimientos

Campuslands por la oportunidad
Supabase por el hosting de la base de datos


Fecha de entrega: Diciembre 2024
Versión: 1.0.0