/* =====================================================
   MODISCO EXPRESS — main.js (lógica pantalla principal)
   ===================================================== */

// ── RENDER RESTAURANTES ───────────────────────────────
function renderRestaurantes(lista) {
  const row = document.getElementById('restaurantsRow');
  if (!row) return;
  if (!lista || lista.length === 0) {
    row.innerHTML = '<p style="color:var(--muted);font-weight:600;">No se encontraron restaurantes.</p>';
    return;
  }
  row.innerHTML = lista.map(r => `
    <div class="rest-card" data-rest-id="${r.id}">
      <div class="rest-img" style="background:${r.bg}22;">${r.emoji}</div>
      <div class="rest-info">
        <div class="rest-name">${r.nombre}</div>
        <div class="rest-meta">
          <span class="stars">★ ${r.rating}</span>
          <span>•</span>
          <span>⏱ ${r.tiempo}</span>
        </div>
      </div>
    </div>
  `).join('');

  row.querySelectorAll('.rest-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.restId);
      const rest = RESTAURANTES.find(r => r.id === id);
      if (rest) abrirRestaurante(rest);
    });
  });
}

// ── ABRIR RESTAURANTE ─────────────────────────────────
// Acepta objeto restaurante directamente o nombre (string) para compatibilidad
function abrirRestaurante(restONombre) {
  let rest;
  if (typeof restONombre === 'string') {
    const q = restONombre.toLowerCase();
    rest = RESTAURANTES.find(r => r.nombre.toLowerCase() === q || r.nombre.toLowerCase().includes(q));
  } else {
    rest = restONombre;
  }
  if (!rest) { mostrarToast('❌ Restaurante no encontrado'); return; }

  const content = `
    <div class="rest-modal-header">
      <div class="rest-modal-emoji">${rest.emoji}</div>
      <div>
        <h3>${rest.nombre}</h3>
        <p>${rest.descripcion}</p>
        <div style="display:flex;gap:12px;margin-top:6px;font-size:13px;font-weight:700;">
          <span style="color:var(--primary);">★ ${rest.rating}</span>
          <span style="color:var(--muted);">⏱ ${rest.tiempo}</span>
        </div>
      </div>
    </div>
    <h4 style="font-size:16px;font-weight:800;margin-bottom:12px;">Menú</h4>
    <div class="menu-grid" id="menuGrid_${rest.id}">
      ${rest.menu.map(item => `
        <div class="menu-item" data-item-id="${item.id}" data-rest-id="${rest.id}">
          <span class="menu-item-emoji">${item.emoji}</span>
          <div class="menu-item-info">
            <strong>${item.nombre}</strong>
            <span>${item.desc}</span>
          </div>
          <span class="menu-item-price">$${item.precio.toFixed(2)}</span>
          <button class="btn-add-cart btn-agregar">
            <i class="fas fa-plus"></i> Agregar
          </button>
        </div>
      `).join('')}
    </div>
  `;

  document.getElementById('modalContent').innerHTML = content;
  document.getElementById('modalRestaurante').style.display = 'flex';

  // Eventos de agregar al carrito usando data attributes
  document.querySelectorAll('.btn-agregar').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const menuItem = btn.closest('.menu-item');
      const itemId   = parseInt(menuItem.dataset.itemId);
      const restId   = parseInt(menuItem.dataset.restId);
      const r = RESTAURANTES.find(x => x.id === restId);
      if (!r) return;
      const item = r.menu.find(m => m.id === itemId);
      if (!item) return;
      agregarAlCarrito(item, r.nombre);
    });
  });
}

// ── BUSCAR ────────────────────────────────────────────
function buscar(query) {
  if (!query || query.trim() === '') {
    renderRestaurantes(RESTAURANTES);
    return;
  }
  const q = query.toLowerCase();
  const filtrados = RESTAURANTES.filter(r =>
    r.nombre.toLowerCase().includes(q) ||
    r.descripcion.toLowerCase().includes(q) ||
    r.menu.some(m => m.nombre.toLowerCase().includes(q))
  );
  renderRestaurantes(filtrados);
}

// ── CATEGORÍAS ────────────────────────────────────────
function verRestaurantes() {
  renderRestaurantes(RESTAURANTES);
  document.querySelector('.featured-section').scrollIntoView({ behavior: 'smooth' });
}

function verPizzas() {
  const filtrados = RESTAURANTES.filter(r => r.categorias && r.categorias.includes('pizzas'));
  renderRestaurantes(filtrados);
  document.querySelector('.featured-section').scrollIntoView({ behavior: 'smooth' });
}

function verBebidas() {
  abrirCategoria('bebidas', 'Bebidas', '🥤');
}

function verPostres() {
  abrirCategoria('postres', 'Postres & Dulces', '🍦');
}

function abrirCategoria(categoria, titulo, icono) {
  let items = [];
  RESTAURANTES.forEach(r => {
    r.menu.forEach(item => {
      if (item.categoria === categoria) {
        items.push({ ...item, restId: r.id, restaurante: r.nombre });
      }
    });
  });

  const content = `
    <div class="rest-modal-header">
      <div class="rest-modal-emoji">${icono}</div>
      <div>
        <h3>${icono} ${titulo}</h3>
        <p>Selecciona lo que más te antoje</p>
      </div>
    </div>
    <div class="menu-grid">
      ${items.map(item => `
        <div class="menu-item" data-item-id="${item.id}" data-rest-id="${item.restId}">
          <span class="menu-item-emoji">${item.emoji}</span>
          <div class="menu-item-info">
            <strong>${item.nombre}</strong>
            <span>${item.desc}</span>
            <span style="font-size:11px;color:var(--muted);margin-top:2px;">${item.restaurante}</span>
          </div>
          <span class="menu-item-price">$${item.precio.toFixed(2)}</span>
          <button class="btn-add-cart btn-agregar">
            <i class="fas fa-plus"></i> Agregar
          </button>
        </div>
      `).join('')}
    </div>
  `;

  document.getElementById('modalContent').innerHTML = content;
  document.getElementById('modalRestaurante').style.display = 'flex';

  document.querySelectorAll('.btn-agregar').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const menuItem = btn.closest('.menu-item');
      const itemId   = parseInt(menuItem.dataset.itemId);
      const restId   = parseInt(menuItem.dataset.restId);
      const r = RESTAURANTES.find(x => x.id === restId);
      if (!r) return;
      const item = r.menu.find(m => m.id === itemId);
      if (!item) return;
      agregarAlCarrito(item, r.nombre);
    });
  });
}

// ── OFERTAS ───────────────────────────────────────────
function verOferta(tipo) {
  const rest = tipo === '2x1' ? RESTAURANTES[2] : RESTAURANTES[0];
  abrirRestaurante(rest);
  mostrarToast(`🎉 Oferta ${tipo} aplicada al pagar`);
}

// ── INIT ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderRestaurantes(RESTAURANTES);
});
