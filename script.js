/* ============================================================
   MATRIZ PRIORIDAD × IMPACTO — Lógica v3
   - KPIs en header
   - Board canvas con cards (pills) posicionadas en absoluto
   - Drawer lateral con métricas + KPIs detallados + tags
   ============================================================ */

(function () {
  'use strict';

  // ---------- Config ----------
  // Posición (x%, y%), color y emoji/ícono de cada card en el scatter plot.
  // (x, y) son % del plot area, origen arriba-izquierda.
  const SCATTER_DATA = {
    "AI Commerce Intelligence":                              { x: 46, y: 3,  color: "#7C3AED", icon: "✦",   iconType: "text" },
    "Agentic ecommerce":                                     { x: 72, y: 8,  color: "#663EDD", icon: "🤖" },
    "Implementación de datos estructurados (JSON-LD)":       { x: 8,  y: 10, color: "#3B82F6", icon: "</>", iconType: "text" },
    "Productos relacionados":                                { x: 28, y: 24, color: "#F97316", icon: "📦" },
    "Combos y Descuentos":                                   { x: 60, y: 24, color: "#F97316", icon: "🏷" },
    "Productos similares ante falta de stock en el carrito": { x: 6,  y: 36, color: "#EF4444", icon: "🛒" },
    "Consumo masivos":                                       { x: 63, y: 34, color: "#10B981", icon: "🛍" },
    "Optimización de Search y Conversational SEO":           { x: 57, y: 46, color: "#3B82F6", icon: "🔍" },
    "Journey BNA + Propuestas de mejora":                    { x: 74, y: 44, color: "#1D4ED8", icon: "👤" },
    "Programas de financiación":                             { x: 24, y: 50, color: "#10B981", icon: "🏦" },
    "Carruseles inteligentes":                               { x: 36, y: 62, color: "#F97316", icon: "⊞",   iconType: "text" },
    "Financiación por productos":                            { x: 60, y: 62, color: "#10B981", icon: "💳" }
  };

  // ---------- Refs DOM ----------
  const $boardCards = document.getElementById('scatter-cards');
  const $overlay = document.getElementById('drawer-overlay');
  const $drawer = document.getElementById('drawer');
  const $drawerClose = document.getElementById('drawer-close');
  const $drawerTitle = document.getElementById('drawer-title');
  const $drawerDescription = document.getElementById('drawer-description');
  const $drawerKpis = document.getElementById('drawer-kpis');
  const $drawerTags = document.getElementById('drawer-tags');
  const $tooltip = document.getElementById('tooltip');

  let lastFocused = null;

  // ============================================================
  // RENDER CARDS (scatter plot)
  // ============================================================
  function renderBoard() {
    $boardCards.innerHTML = '';

    iniciativas.forEach((ini, idx) => {
      const data = SCATTER_DATA[ini.nombre];
      if (!data) return;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'scatter-card';
      card.style.left = `${data.x}%`;
      card.style.top = `${data.y}%`;
      card.style.borderColor = data.color;
      card.style.animationDelay = `${idx * 45}ms`;
      card.dataset.idx = idx;
      card.setAttribute('aria-label',
        `${ini.nombre}, prioridad ${ini.prioridad}, ${ini.tags.length} tags de impacto. Ver detalle.`);

      const iconEl = document.createElement('span');
      iconEl.className = 'scatter-card-icon' + (data.iconType === 'text' ? ' icon-text' : '');
      iconEl.style.background = data.color;
      iconEl.textContent = data.icon;
      iconEl.setAttribute('aria-hidden', 'true');

      const nameEl = document.createElement('span');
      nameEl.className = 'scatter-card-name';
      nameEl.textContent = ini.nombre;

      card.appendChild(iconEl);
      card.appendChild(nameEl);

      card.addEventListener('click', () => abrirDrawer(ini));
      card.addEventListener('mouseenter', (e) => mostrarTooltip(e, ini));
      card.addEventListener('mousemove', moverTooltip);
      card.addEventListener('mouseleave', ocultarTooltip);
      card.addEventListener('focus', (e) => mostrarTooltip(e, ini, true));
      card.addEventListener('blur', ocultarTooltip);

      $boardCards.appendChild(card);
    });
  }

  // ============================================================
  // TOOLTIP
  // ============================================================
  function mostrarTooltip(e, ini, fromFocus) {
    const preview = ini.tags.slice(0, 3).join(' · ') +
      (ini.tags.length > 3 ? ` · +${ini.tags.length - 3}` : '');
    $tooltip.innerHTML = `
      <span class="tooltip-title">${escapeHtml(ini.nombre)}</span>
      <span class="tooltip-tags">${ini.tags.length} tag${ini.tags.length === 1 ? '' : 's'} · ${escapeHtml(preview)}</span>
    `;
    $tooltip.hidden = false;
    requestAnimationFrame(() => $tooltip.classList.add('visible'));

    if (fromFocus) {
      const rect = e.target.getBoundingClientRect();
      posicionarTooltip(rect.left + rect.width / 2, rect.top);
    } else {
      posicionarTooltip(e.clientX, e.clientY);
    }
  }

  function moverTooltip(e) { posicionarTooltip(e.clientX, e.clientY); }

  function posicionarTooltip(x, y) {
    const offset = 14;
    const tw = $tooltip.offsetWidth;
    const th = $tooltip.offsetHeight;
    let left = x + offset;
    let top = y + offset;
    if (left + tw > window.innerWidth - 8) left = x - tw - offset;
    if (top + th > window.innerHeight - 8) top = y - th - offset;
    $tooltip.style.left = `${Math.max(8, left)}px`;
    $tooltip.style.top = `${Math.max(8, top)}px`;
  }

  function ocultarTooltip() {
    $tooltip.classList.remove('visible');
    setTimeout(() => { $tooltip.hidden = true; }, 150);
  }

  // ============================================================
  // DRAWER
  // ============================================================

  function abrirDrawer(ini) {
    lastFocused = document.activeElement;
    ocultarTooltip();

    // Título
    $drawerTitle.textContent = ini.nombre;

    // Descripción corta
    if (ini.descripcion) {
      $drawerDescription.textContent = ini.descripcion;
      $drawerDescription.style.display = '';
    } else {
      $drawerDescription.textContent = '';
      $drawerDescription.style.display = 'none';
    }

    // KPIs detallados
    renderKpisDetalle(ini);

    // Tags
    renderTags(ini);

    // Mostrar
    $overlay.hidden = false;
    $drawer.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => {
      $overlay.classList.add('visible');
      $drawer.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
    setTimeout(() => $drawer.focus(), 320);
  }

  function cerrarDrawer() {
    $overlay.classList.remove('visible');
    $drawer.classList.remove('open');
    $drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => { $overlay.hidden = true; }, 320);
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function renderKpisDetalle(ini) {
    $drawerKpis.innerHTML = '';
    Object.entries(ini.detalle || {}).forEach(([nombre, raw]) => {
      const li = document.createElement('li');
      li.className = 'kpi-card-detail';
      const desc = raw
        .replace(/↑/g, '<span class="arrow-up">↑</span>')
        .replace(/↓/g, '<span class="arrow-down">↓</span>');
      li.innerHTML = `
        <div class="kpi-name">${escapeHtml(nombre)}</div>
        <div class="kpi-desc">${desc}</div>
      `;
      $drawerKpis.appendChild(li);
    });
  }

  function renderTags(ini) {
    $drawerTags.innerHTML = '';
    ini.tags.forEach((t) => {
      const chip = document.createElement('span');
      chip.className = 'tag-chip';
      chip.textContent = t;
      $drawerTags.appendChild(chip);
    });
  }

  // Eventos drawer
  $drawerClose.addEventListener('click', cerrarDrawer);
  $overlay.addEventListener('click', cerrarDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $drawer.classList.contains('open')) cerrarDrawer();
  });

  // ============================================================
  // UTILS
  // ============================================================
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ============================================================
  // INIT
  // ============================================================
  function init() {
    if (typeof iniciativas === 'undefined' || !Array.isArray(iniciativas)) {
      console.error('No se encontró "iniciativas". Verificá que data.js esté cargado.');
      return;
    }
    renderBoard();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
