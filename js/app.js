/* =====================================================
   MODISCO EXPRESS — app.js (utilidades globales)
   ===================================================== */

// ── DATOS SIMULADOS ──────────────────────────────────
const USUARIOS = [
  { id: 1, nombre: 'Admin Modisco', email: 'admin@modisco.com', password: 'admin123', direccion: 'Calle Principal, #1' },
  { id: 2, nombre: 'Juan Pérez',   email: 'usuario@modisco.com', password: 'user123',  direccion: 'Av. Roosevelt, #45' },
];

const RESTAURANTES = [
  {
    id: 1, nombre: "McDonald's", emoji: '🍔', bg: '#FFC72C',
    categorias: ['restaurantes', 'bebidas', 'postres'],
    rating: 4.7, tiempo: '15-25 min', descripcion: 'La cadena de hamburguesas más famosa del mundo.',
    menu: [
      { id: 1, nombre: 'Big Mac',          precio: 5.99,  emoji: '🍔', desc: 'La hamburguesa clásica',        categoria: 'restaurantes' },
      { id: 2, nombre: 'McPollo',          precio: 4.99,  emoji: '🍗', desc: 'Pollo crujiente',               categoria: 'restaurantes' },
      { id: 3, nombre: 'Papas Grandes',    precio: 2.49,  emoji: '🍟', desc: 'Papas fritas crujientes',        categoria: 'restaurantes' },
      { id: 4, nombre: 'McFlurry Oreo',    precio: 3.49,  emoji: '🍦', desc: 'Helado con Oreo',               categoria: 'postres' },
      { id: 5, nombre: 'Coca-Cola Grande', precio: 1.99,  emoji: '🥤', desc: 'Bebida refrescante',             categoria: 'bebidas' },
      { id: 31, nombre: 'McCafé Latte',    precio: 2.99,  emoji: '☕', desc: 'Café con leche cremoso',         categoria: 'bebidas' },
      { id: 32, nombre: 'Sundae Fresa',    precio: 2.49,  emoji: '🍓', desc: 'Helado con salsa de fresa',      categoria: 'postres' },
      { id: 33, nombre: 'Apple Pie',       precio: 1.99,  emoji: '🥧', desc: 'Pay de manzana crujiente',       categoria: 'postres' },
    ]
  },
  {
    id: 2, nombre: 'KFC', emoji: '🍗', bg: '#E4002B',
    categorias: ['restaurantes', 'bebidas'],
    rating: 4.5, tiempo: '20-30 min', descripcion: 'El mejor pollo frito del mundo.',
    menu: [
      { id: 6,  nombre: 'Balde 8 piezas',   precio: 12.99, emoji: '🍗', desc: '8 piezas de pollo',            categoria: 'restaurantes' },
      { id: 7,  nombre: 'Zinger Burger',    precio: 5.49,  emoji: '🍔', desc: 'Hamburguesa picante',           categoria: 'restaurantes' },
      { id: 8,  nombre: 'Twister',          precio: 4.99,  emoji: '🌮', desc: 'Tortilla con pollo',            categoria: 'restaurantes' },
      { id: 9,  nombre: 'Papas KFC',        precio: 2.29,  emoji: '🍟', desc: 'Papas estilo KFC',              categoria: 'restaurantes' },
      { id: 10, nombre: 'Coleslaw',         precio: 1.79,  emoji: '🥗', desc: 'Ensalada cremosa',              categoria: 'restaurantes' },
      { id: 34, nombre: 'Pepsi 500ml',      precio: 1.49,  emoji: '🥤', desc: 'Bebida gaseosa fría',           categoria: 'bebidas' },
      { id: 35, nombre: 'Limonada',         precio: 1.79,  emoji: '🍋', desc: 'Limonada natural refrescante',  categoria: 'bebidas' },
    ]
  },
  {
    id: 3, nombre: "Domino's Pizza", emoji: '🍕', bg: '#006491',
    categorias: ['restaurantes', 'pizzas', 'bebidas', 'postres'],
    rating: 4.6, tiempo: '25-35 min', descripcion: 'Pizzas frescas a domicilio.',
    menu: [
      { id: 11, nombre: 'Pepperoni Grande', precio: 13.99, emoji: '🍕', desc: 'Pizza pepperoni xl',            categoria: 'pizzas' },
      { id: 12, nombre: 'Hawaiana',         precio: 12.99, emoji: '🍍', desc: 'Piña y jamón',                  categoria: 'pizzas' },
      { id: 13, nombre: 'BBQ Chicken',      precio: 14.49, emoji: '🍗', desc: 'Pollo con BBQ',                 categoria: 'pizzas' },
      { id: 21, nombre: 'Margherita',       precio: 10.99, emoji: '🍕', desc: 'Tomate, mozzarella, albahaca',  categoria: 'pizzas' },
      { id: 22, nombre: 'Cuatro Quesos',    precio: 12.99, emoji: '🧀', desc: 'Mozzarella, parmesano, gorgonzola, brie', categoria: 'pizzas' },
      { id: 23, nombre: 'Prosciutto',       precio: 13.99, emoji: '🥩', desc: 'Jamón serrano y rúcula',        categoria: 'pizzas' },
      { id: 14, nombre: 'Alitas 8pcs',      precio: 8.99,  emoji: '🍗', desc: 'Alitas picantes',               categoria: 'restaurantes' },
      { id: 15, nombre: 'Coca 2L',          precio: 2.49,  emoji: '🥤', desc: 'Bebida grande',                 categoria: 'bebidas' },
      { id: 36, nombre: 'Sprite 2L',        precio: 2.49,  emoji: '🥤', desc: 'Sprite bien fría',              categoria: 'bebidas' },
      { id: 37, nombre: 'Brownie de Choco', precio: 3.49,  emoji: '🍫', desc: 'Brownie esponjoso',             categoria: 'postres' },
      { id: 38, nombre: 'Lava Cake',        precio: 4.29,  emoji: '🍰', desc: 'Pastel con centro de chocolate',categoria: 'postres' },
    ]
  },
  {
    id: 4, nombre: 'Subway', emoji: '🥖', bg: '#009B3A',
    categorias: ['restaurantes', 'bebidas', 'postres'],
    rating: 4.4, tiempo: '10-20 min', descripcion: 'Sándwiches frescos a tu gusto.',
    menu: [
      { id: 16, nombre: 'Italiano BMT',  precio: 6.99,  emoji: '🥪', desc: 'Pepperoni, salami, jamón',        categoria: 'restaurantes' },
      { id: 17, nombre: 'Meatball',      precio: 5.99,  emoji: '🍝', desc: 'Albóndigas en salsa',              categoria: 'restaurantes' },
      { id: 18, nombre: 'Pollo Teriyaki',precio: 6.49,  emoji: '🍗', desc: 'Pollo con salsa teriyaki',         categoria: 'restaurantes' },
      { id: 19, nombre: 'Veggie Delite', precio: 5.49,  emoji: '🥗', desc: 'Solo verduras frescas',            categoria: 'restaurantes' },
      { id: 20, nombre: 'Cookie',        precio: 1.29,  emoji: '🍪', desc: 'Galleta recién horneada',           categoria: 'postres' },
      { id: 39, nombre: 'Té Helado',     precio: 1.99,  emoji: '🧋', desc: 'Té helado de durazno',             categoria: 'bebidas' },
      { id: 40, nombre: 'Agua Mineral',  precio: 1.29,  emoji: '💧', desc: 'Agua mineral con gas',             categoria: 'bebidas' },
    ]
  },

  {
    id: 6, nombre: 'Burger King', emoji: '🍔', bg: '#f59e0b',
    categorias: ['restaurantes', 'bebidas', 'postres'],
    rating: 4.3, tiempo: '15-25 min', descripcion: 'La llama del sabor a la parrilla.',
    menu: [
      { id: 24, nombre: 'Whopper',         precio: 5.99,  emoji: '🍔', desc: 'La clásica a la parrilla',       categoria: 'restaurantes' },
      { id: 25, nombre: 'Crispy Chicken',  precio: 5.49,  emoji: '🍗', desc: 'Pollo crujiente',                categoria: 'restaurantes' },
      { id: 26, nombre: 'Onion Rings',     precio: 2.49,  emoji: '🧅', desc: 'Aros de cebolla',                categoria: 'restaurantes' },
      { id: 41, nombre: 'Pepsi Mediana',   precio: 1.79,  emoji: '🥤', desc: 'Bebida gaseosa',                 categoria: 'bebidas' },
      { id: 42, nombre: 'Milkshake Vainilla', precio: 3.49, emoji: '🥛', desc: 'Batido cremoso de vainilla',   categoria: 'postres' },
      { id: 43, nombre: 'Soft Serve',      precio: 1.99,  emoji: '🍦', desc: 'Helado suave de cono',           categoria: 'postres' },
    ]
  },
];

// ── SESIÓN ────────────────────────────────────────────
function getUsuario() {
  const s = localStorage.getItem('modisco_user');
  return s ? JSON.parse(s) : null;
}
function setUsuario(u) {
  localStorage.setItem('modisco_user', JSON.stringify(u));
}
function cerrarSesion() {
  localStorage.removeItem('modisco_user');
  window.location.href = 'login.html';
}

// Proteger páginas (excepto login/registro)
function protegerPagina() {
  const pagina = window.location.pathname.split('/').pop();
  const publicas = ['login.html', 'registro.html', ''];
  if (!publicas.includes(pagina) && !getUsuario()) {
    window.location.href = 'login.html';
  }
}

// ── CARRITO ───────────────────────────────────────────
function getCarrito() {
  const c = localStorage.getItem('modisco_cart');
  return c ? JSON.parse(c) : [];
}
function setCarrito(cart) {
  localStorage.setItem('modisco_cart', JSON.stringify(cart));
  actualizarFAB();
}
function agregarAlCarrito(producto, restaurante) {
  let cart = getCarrito();
  const idx = cart.findIndex(i => i.id === producto.id);
  if (idx >= 0) {
    cart[idx].cantidad++;
  } else {
    cart.push({ ...producto, cantidad: 1, restaurante });
  }
  setCarrito(cart);
  mostrarToast(`✅ ${producto.nombre} agregado al carrito`);
}
function actualizarFAB() {
  const fab = document.getElementById('cartFab');
  const count = document.getElementById('cartCount');
  if (!fab) return;
  const cart = getCarrito();
  const total = cart.reduce((s, i) => s + i.cantidad, 0);
  if (total > 0) { fab.style.display = 'flex'; count.textContent = total; }
  else           { fab.style.display = 'none'; }
}

// ── PEDIDOS ───────────────────────────────────────────
function getPedidos() {
  const p = localStorage.getItem('modisco_pedidos');
  return p ? JSON.parse(p) : [];
}
function guardarPedido(pedido) {
  const pedidos = getPedidos();
  pedidos.unshift(pedido);
  localStorage.setItem('modisco_pedidos', JSON.stringify(pedidos));
}

// ── TOAST ─────────────────────────────────────────────
function mostrarToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.style.cssText = `
      position:fixed;bottom:90px;left:50%;transform:translateX(-50%);
      background:#1e293b;color:white;padding:12px 24px;border-radius:12px;
      font-size:14px;font-weight:700;z-index:999;
      box-shadow:0 4px 20px rgba(0,0,0,.3);
      transition:opacity .3s;
    `;
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = '1';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.style.opacity = '0'; }, 2500);
}

// ── LOGIN ─────────────────────────────────────────────
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const pass  = document.getElementById('password').value;
  const msg   = document.getElementById('msg');

  const user = USUARIOS.find(u => u.email === email && u.password === pass);
  if (user) {
    setUsuario(user);
    showMsg('¡Bienvenido, ' + user.nombre + '! Redirigiendo...', 'success');
    setTimeout(() => window.location.href = 'index.html', 1200);
  } else {
    showMsg('Correo o contraseña incorrectos.', 'error');
  }
}

function loginDemo() {
  setUsuario(USUARIOS[1]);
  window.location.href = 'index.html';
}

function handleRegister(e) {
  e.preventDefault();
  const nombre    = document.getElementById('nombre').value.trim();
  const email     = document.getElementById('email').value.trim();
  const direccion = document.getElementById('direccion').value.trim();
  const password  = document.getElementById('password').value;

  if (USUARIOS.find(u => u.email === email)) {
    showMsg('Ese correo ya está registrado.', 'error'); return;
  }
  const newUser = { id: Date.now(), nombre, email, password, direccion };
  USUARIOS.push(newUser);
  setUsuario(newUser);
  showMsg('¡Registro exitoso! Redirigiendo...', 'success');
  setTimeout(() => window.location.href = 'index.html', 1200);
}

function showMsg(texto, tipo) {
  const msg = document.getElementById('msg');
  if (!msg) return;
  msg.className = 'msg-box ' + tipo;
  msg.textContent = texto;
  msg.style.display = 'block';
}

// ── PASSWORD TOGGLE ───────────────────────────────────
function togglePass() {
  const inp  = document.getElementById('password');
  const icon = document.getElementById('eyeIcon');
  if (inp.type === 'password') {
    inp.type = 'text';
    icon.className = 'fas fa-eye-slash';
  } else {
    inp.type = 'password';
    icon.className = 'fas fa-eye';
  }
}

// ── USER MENU ─────────────────────────────────────────
function toggleUserMenu() {
  document.getElementById('userDropdown')?.classList.toggle('open');
}
document.addEventListener('click', e => {
  const menu = document.querySelector('.nav-user');
  if (menu && !menu.contains(e.target)) {
    document.getElementById('userDropdown')?.classList.remove('open');
  }
});

// ── MODAL ─────────────────────────────────────────────
function cerrarModal(id) {
  const m = document.getElementById(id);
  if (m) m.style.display = 'none';
}

// ── DIRECCIÓN ─────────────────────────────────────────
function cambiarDireccion() {
  document.getElementById('modalDireccion').style.display = 'flex';
}
function guardarDireccion() {
  const nd = document.getElementById('nuevaDireccion').value.trim();
  if (nd) {
    document.getElementById('direccionActual').textContent = nd;
    const u = getUsuario();
    if (u) { u.direccion = nd; setUsuario(u); }
    cerrarModal('modalDireccion');
    mostrarToast('📍 Dirección actualizada');
  }
}

// ── INIT ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  protegerPagina();
  actualizarFAB();

  // Nombre usuario en navbar
  const u = getUsuario();
  const navName = document.getElementById('navUserName');
  if (navName && u) navName.textContent = u.nombre.split(' ')[0];

  // Dirección en mapa
  const dirEl = document.getElementById('direccionActual');
  if (dirEl && u && u.direccion) dirEl.textContent = u.direccion;

  // Pre-fill dirección carrito
  const da = document.getElementById('deliveryAddr');
  if (da && u && u.direccion) da.value = u.direccion;
});
