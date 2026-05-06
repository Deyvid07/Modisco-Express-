/* =====================================================
   MODISCO EXPRESS — pedidos.js
   ===================================================== */

const ESTADO_CLASS = {
  'Entregado':  'status-entregado',
  'En camino':  'status-en-camino',
  'Preparando': 'status-preparando',
};

function renderPedidos() {
  const lista  = document.getElementById('pedidosList');
  const empty  = document.getElementById('noPedidos');
  const pedidos = getPedidos();

  if (!lista) return;

  if (pedidos.length === 0) {
    lista.style.display = 'none';
    if (empty) empty.style.display = 'block';
    return;
  }

  if (empty) empty.style.display = 'none';

  // Simular estados para pedidos anteriores
  const estados = ['Entregado', 'En camino', 'Preparando', 'Entregado', 'Entregado'];

  lista.innerHTML = pedidos.map((p, i) => {
    const emoji  = p.items && p.items[0] ? p.items[0].emoji : '🍔';
    const estado = p.estado || estados[i % estados.length];
    const cls    = ESTADO_CLASS[estado] || 'status-entregado';
    const itemsStr = p.items ? p.items.map(it => `${it.emoji} ${it.nombre} x${it.cantidad}`).join(', ') : '—';
    return `
      <div class="pedido-card">
        <span class="pedido-emoji">${emoji}</span>
        <div class="pedido-info">
          <div class="pedido-rest">${p.restaurante || 'Restaurante'}</div>
          <div class="pedido-items">${itemsStr}</div>
          <div class="pedido-date">📅 ${p.fecha || 'Hoy'} &nbsp;•&nbsp; 📍 ${p.direccion || '—'}</div>
        </div>
        <span class="pedido-status ${cls}">${estado}</span>
        <span class="pedido-total">$${p.total ? p.total.toFixed(2) : '0.00'}</span>
      </div>
    `;
  }).join('');
}

document.addEventListener('DOMContentLoaded', renderPedidos);
