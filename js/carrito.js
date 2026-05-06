/* =====================================================
   MODISCO EXPRESS — carrito.js
   ===================================================== */

function renderCarrito() {
  const cart    = getCarrito();
  const lista   = document.getElementById('cartItemsList');
  const empty   = document.getElementById('emptyCart');
  const summary = document.getElementById('cartSummary');

  if (!lista) return;

  if (cart.length === 0) {
    lista.innerHTML = '';
    if (empty)   empty.style.display   = 'block';
    if (summary) summary.style.display = 'none';
    return;
  }

  if (empty)   empty.style.display   = 'none';
  if (summary) summary.style.display = 'block';

  // Mostrar/ocultar botón vaciar
  const btnClear = document.getElementById('btnClearCart');
  if (btnClear) btnClear.style.display = cart.length > 0 ? 'flex' : 'none';

  lista.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <span class="cart-item-emoji">${item.emoji}</span>
      <div class="cart-item-info">
        <strong>${item.nombre}</strong>
        <small>${item.restaurante}</small>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="cambiarCantidad(${idx}, -1)">−</button>
        <span class="qty-num">${item.cantidad}</span>
        <button class="qty-btn" onclick="cambiarCantidad(${idx}, 1)">+</button>
      </div>
      <span class="item-price">$${(item.precio * item.cantidad).toFixed(2)}</span>
      <button class="btn-remove" onclick="eliminarItem(${idx})"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');

  // Totales
  const subtotal = cart.reduce((s, i) => s + i.precio * i.cantidad, 0);
  const envio    = subtotal > 0 ? 1.50 : 0;
  const total    = subtotal + envio;

  document.getElementById('subtotal').textContent = '$' + subtotal.toFixed(2);
  document.getElementById('envio').textContent    = '$' + envio.toFixed(2);
  document.getElementById('total').textContent    = '$' + total.toFixed(2);
}

function cambiarCantidad(idx, delta) {
  let cart = getCarrito();
  cart[idx].cantidad += delta;
  if (cart[idx].cantidad <= 0) cart.splice(idx, 1);
  setCarrito(cart);
  renderCarrito();
}

function eliminarItem(idx) {
  let cart = getCarrito();
  const nombre = cart[idx].nombre;
  cart.splice(idx, 1);
  setCarrito(cart);
  renderCarrito();
  mostrarToast(`🗑️ ${nombre} eliminado`);
}

function confirmarPedido() {
  const cart = getCarrito();
  if (cart.length === 0) { mostrarToast('⚠️ Tu carrito está vacío'); return; }

  const addr = document.getElementById('deliveryAddr').value.trim();
  if (!addr)  { mostrarToast('📍 Escribe tu dirección de entrega'); return; }

  const pay  = document.getElementById('payMethod').value;
  const subtotal = cart.reduce((s, i) => s + i.precio * i.cantidad, 0);
  const total    = subtotal + 1.50;

  const pedido = {
    id:         Date.now(),
    numero:     Math.floor(Math.random() * 9000) + 1000,
    items:      cart,
    total:      total,
    direccion:  addr,
    pago:       pay,
    estado:     'En camino',
    fecha:      new Date().toLocaleString('es-SV'),
    restaurante: cart[0].restaurante,
  };

  guardarPedido(pedido);
  localStorage.setItem('modisco_ultimo_pedido', JSON.stringify(pedido));
  setCarrito([]);

  mostrarToast('✅ ¡Pedido confirmado! Redirigiendo...');
  setTimeout(() => window.location.href = 'seguimiento.html', 1400);
}

function vaciarCarrito() {
  if (!confirm('¿Seguro que quieres vaciar el carrito?')) return;
  setCarrito([]);
  renderCarrito();
  mostrarToast('🗑️ Carrito vaciado');
}

document.addEventListener('DOMContentLoaded', renderCarrito);
