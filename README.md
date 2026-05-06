# 🚀 Modisco Express — Guía de Instalación

## Requisitos
- XAMPP instalado (Apache + MySQL + PHP 7.4+)
- Navegador web moderno

---

## Paso 1: Copiar el proyecto

Copia la carpeta `modisco-express` a:
```
C:\xampp\htdocs\modisco-express\
```

---

## Paso 2: Crear la base de datos

1. Abre XAMPP y activa **Apache** y **MySQL**
2. Ve a `http://localhost/phpmyadmin`
3. Haz clic en **"Nueva"** o **"Importar"**
4. Importa el archivo: `php/base_de_datos.sql`

O bien, abre la pestaña **SQL** y pega todo el contenido del archivo.

---

## Paso 3: Verificar configuración PHP

Abre `php/db.php` y confirma:
```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');   // tu usuario de MySQL
define('DB_PASS', '');       // tu contraseña (vacía por defecto en XAMPP)
define('DB_NAME', 'modisco_express');
```

---

## Paso 4: Acceder al sitio

Abre el navegador y ve a:
```
http://localhost/modisco-express/login.html
```

---

## Usuarios de prueba

| Correo                  | Contraseña |
|-------------------------|------------|
| admin@modisco.com       | admin123   |
| usuario@modisco.com     | user123    |

---

## Estructura de archivos

```
modisco-express/
├── login.html          ← Pantalla de login
├── registro.html       ← Crear cuenta
├── index.html          ← Pantalla principal
├── carrito.html        ← Carrito de compras
├── seguimiento.html    ← Seguimiento del pedido
├── mis-pedidos.html    ← Historial de pedidos
├── css/
│   └── style.css       ← Estilos globales
├── js/
│   ├── app.js          ← Utilidades y datos globales
│   ├── main.js         ← Lógica pantalla principal
│   ├── carrito.js      ← Lógica del carrito
│   ├── seguimiento.js  ← Lógica seguimiento
│   └── pedidos.js      ← Historial de pedidos
└── php/
    ├── db.php           ← Conexión a MySQL
    ├── login.php        ← API de autenticación
    ├── registro.php     ← API de registro
    ├── pedido.php       ← API de pedidos
    └── base_de_datos.sql ← Script SQL completo
```

---

## Flujo de la aplicación

```
login.html
    ↓ (credenciales correctas)
index.html  ←─────────────────────────┐
    ↓ (seleccionar productos)          │
    ↓ (agregar al carrito)             │
carrito.html                           │
    ↓ (confirmar pedido)               │
seguimiento.html                       │
    ↓ (pedido entregado)               │
mis-pedidos.html ──────────────────────┘
```

---

## Nota sobre el modo simulación

La app funciona **sin PHP/MySQL** gracias a `localStorage`.
Los datos se guardan en el navegador automáticamente.
El PHP está listo para conectarse cuando quieras usar base de datos real.
