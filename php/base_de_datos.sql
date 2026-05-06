-- =====================================================
-- MODISCO EXPRESS — base_de_datos.sql
-- Ejecuta este archivo en phpMyAdmin o en la consola MySQL
-- =====================================================

-- 1. Crear base de datos
CREATE DATABASE IF NOT EXISTS modisco_express
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE modisco_express;

-- ── TABLA: usuarios ───────────────────────────────────
CREATE TABLE IF NOT EXISTS usuarios (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    nombre     VARCHAR(100)  NOT NULL,
    email      VARCHAR(150)  NOT NULL UNIQUE,
    password   VARCHAR(255)  NOT NULL,
    direccion  VARCHAR(250)  DEFAULT '',
    created_at TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

-- ── TABLA: restaurantes ───────────────────────────────
CREATE TABLE IF NOT EXISTS restaurantes (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(100) NOT NULL,
    emoji       VARCHAR(10)  DEFAULT '🍔',
    descripcion TEXT,
    rating      DECIMAL(2,1) DEFAULT 4.5,
    tiempo      VARCHAR(30)  DEFAULT '20-30 min',
    activo      TINYINT(1)   DEFAULT 1
);

-- ── TABLA: productos ──────────────────────────────────
CREATE TABLE IF NOT EXISTS productos (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    restaurante_id INT NOT NULL,
    nombre         VARCHAR(150) NOT NULL,
    descripcion    VARCHAR(250) DEFAULT '',
    precio         DECIMAL(8,2) NOT NULL,
    emoji          VARCHAR(10)  DEFAULT '🍔',
    disponible     TINYINT(1)   DEFAULT 1,
    FOREIGN KEY (restaurante_id) REFERENCES restaurantes(id) ON DELETE CASCADE
);

-- ── TABLA: pedidos ────────────────────────────────────
CREATE TABLE IF NOT EXISTS pedidos (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id     INT NOT NULL,
    restaurante_id INT,
    numero         INT NOT NULL,
    total          DECIMAL(8,2) NOT NULL,
    direccion      VARCHAR(250) DEFAULT '',
    metodo_pago    VARCHAR(50)  DEFAULT 'efectivo',
    estado         VARCHAR(50)  DEFAULT 'Preparando',
    created_at     TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id)     REFERENCES usuarios(id)     ON DELETE CASCADE,
    FOREIGN KEY (restaurante_id) REFERENCES restaurantes(id) ON DELETE SET NULL
);

-- ── TABLA: pedido_items ───────────────────────────────
CREATE TABLE IF NOT EXISTS pedido_items (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    pedido_id  INT NOT NULL,
    nombre     VARCHAR(150) NOT NULL,
    emoji      VARCHAR(10)  DEFAULT '🍔',
    precio     DECIMAL(8,2) NOT NULL,
    cantidad   INT          DEFAULT 1,
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE
);

-- =====================================================
-- DATOS DE PRUEBA
-- =====================================================

-- Usuarios de prueba (contraseñas con password_hash de PHP)
-- admin123 y user123
INSERT INTO usuarios (nombre, email, password, direccion) VALUES
('Admin Modisco',  'admin@modisco.com',   '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Calle Principal, #1'),
('Juan Pérez',     'usuario@modisco.com', '$2y$10$TKh8H1.PFgs/DJCrMrp6NuN/mR7e4w4ELTZMexZ/HkC0OdCFb9.w6', 'Av. Roosevelt, #45');

-- Restaurantes
INSERT INTO restaurantes (nombre, emoji, descripcion, rating, tiempo) VALUES
("McDonald's",    '🍔', 'La cadena de hamburguesas más famosa del mundo.', 4.7, '15-25 min'),
('KFC',           '🍗', 'El mejor pollo frito del mundo.',                 4.5, '20-30 min'),
("Domino's Pizza",'🍕', 'Pizzas frescas a domicilio.',                     4.6, '25-35 min'),
('Subway',        '🥖', 'Sándwiches frescos a tu gusto.',                  4.4, '10-20 min'),
('La Pizzería',   '🍕', 'Pizza artesanal al horno de leña.',               4.8, '30-40 min'),
('Burger King',   '🍔', 'La llama del sabor a la parrilla.',               4.3, '15-25 min');

-- Productos McDonalds (id=1)
INSERT INTO productos (restaurante_id, nombre, descripcion, precio, emoji) VALUES
(1, 'Big Mac',           'La hamburguesa clásica',         5.99,  '🍔'),
(1, 'McPollo',           'Pollo crujiente',                4.99,  '🍗'),
(1, 'Papas Grandes',     'Papas fritas crujientes',        2.49,  '🍟'),
(1, 'McFlurry Oreo',     'Helado con Oreo',                3.49,  '🍦'),
(1, 'Coca-Cola Grande',  'Bebida refrescante',             1.99,  '🥤');

-- Productos KFC (id=2)
INSERT INTO productos (restaurante_id, nombre, descripcion, precio, emoji) VALUES
(2, 'Balde 8 piezas',    '8 piezas de pollo',              12.99, '🍗'),
(2, 'Zinger Burger',     'Hamburguesa picante',             5.49,  '🍔'),
(2, 'Twister',           'Tortilla con pollo',              4.99,  '🌮'),
(2, 'Papas KFC',         'Papas estilo KFC',                2.29,  '🍟'),
(2, 'Coleslaw',          'Ensalada cremosa',                1.79,  '🥗');

-- Productos Dominos (id=3)
INSERT INTO productos (restaurante_id, nombre, descripcion, precio, emoji) VALUES
(3, 'Pepperoni Grande',  'Pizza pepperoni xl',             13.99, '🍕'),
(3, 'Hawaiana',          'Piña y jamón',                   12.99, '🍍'),
(3, 'BBQ Chicken',       'Pollo con BBQ',                  14.49, '🍗'),
(3, 'Alitas 8pcs',       'Alitas picantes',                 8.99, '🍗'),
(3, 'Coca 2L',           'Bebida grande',                   2.49, '🥤');

-- Productos Subway (id=4)
INSERT INTO productos (restaurante_id, nombre, descripcion, precio, emoji) VALUES
(4, 'Italiano BMT',      'Pepperoni, salami, jamón',        6.99,  '🥪'),
(4, 'Meatball',          'Albóndigas en salsa',             5.99,  '🍝'),
(4, 'Pollo Teriyaki',    'Pollo con salsa teriyaki',        6.49,  '🍗'),
(4, 'Veggie Delite',     'Solo verduras frescas',           5.49,  '🥗'),
(4, 'Cookie',            'Galleta recién horneada',         1.29,  '🍪');
