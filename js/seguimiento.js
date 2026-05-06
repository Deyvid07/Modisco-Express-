/* =====================================================
   MODISCO EXPRESS — seguimiento.js
   ===================================================== */

let pasoActual = 1;
let tiempoRestante = 30; // minutos

function renderSeguimiento() {
  const pedido = JSON.parse(localStorage.getItem('modisco_ultimo_pedido') || 'null');
  if (!pedido) {
    document.getElementById('orderNum').textContent = '----';
    return;
  }

  document.getElementById('orderNum').textContent = pedido.numero;
  document.getElementById('etaTime').textContent  = tiempoRestante + ' min';
  document.getElementById('totalMini').textContent = '$' + pedido.total.toFixed(2);

  // Lista de items en resumen
  const lista = document.getElementById('orderSummaryList');
  if (lista) {
    lista.innerHTML = pedido.items.map(i => `
      <div class="order-item-mini">
        <span>${i.emoji} ${i.nombre} x${i.cantidad}</span>
        <span>$${(i.precio * i.cantidad).toFixed(2)}</span>
      </div>
    `).join('');
  }
}

// Avanzar pasos automáticamente
function iniciarAnimacion() {
  // Paso 1 ya activo
  activarPaso(1);

  setTimeout(() => { activarPaso(2); }, 3000);   // 3s  → preparando
  setTimeout(() => { activarPaso(3); animarRider(); }, 7000);  // 7s  → en camino
  setTimeout(() => { activarPaso(4); }, 14000);  // 14s → entregado
  setTimeout(() => { reducirETA(); }, 1000);
}

function activarPaso(n) {
  for (let i = 1; i <= 4; i++) {
    const el = document.getElementById('step' + i);
    if (!el) continue;
    if (i <= n) el.classList.add('active');
    else        el.classList.remove('active');
  }
}

// Animar el ícono del repartidor en el mapa SVG
function animarRider() {
  const rider = document.getElementById('riderPin');
  if (!rider) return;

  // Mover por la ruta: start (145,150) → (310,150) → (310,220)
  const pasos = [
    { cx: 145, cy: 150, dur: 0 },
    { cx: 230, cy: 150, dur: 1500 },
    { cx: 310, cy: 150, dur: 3000 },
    { cx: 310, cy: 200, dur: 4500 },
  ];

  pasos.forEach(p => {
    setTimeout(() => {
      const circle = rider.querySelector('circle');
      const text   = rider.querySelector('text');
      if (circle) { circle.setAttribute('cx', p.cx); circle.setAttribute('cy', p.cy); }
      if (text)   { text.setAttribute('x', p.cx);    text.setAttribute('y', p.cy + 6); }
    }, p.dur);
  });
}

// Reducir ETA cada segundo
function reducirETA() {
  const interval = setInterval(() => {
    tiempoRestante--;
    const el = document.getElementById('etaTime');
    if (el) el.textContent = Math.max(0, tiempoRestante) + ' min';
    if (tiempoRestante <= 0) {
      clearInterval(interval);
      if (el) el.textContent = '¡Llegó! 🎉';
    }
  }, 2000); // cada 2 segundos baja 1 minuto (simulación rápida)
}

document.addEventListener('DOMContentLoaded', () => {
  renderSeguimiento();
  iniciarAnimacion();
});
