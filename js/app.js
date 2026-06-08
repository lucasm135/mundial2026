// ─── app.js ───────────────────────────────────────────────────────────────────
// Punto de entrada. Navegación, dark mode, countdown y arranque de la app.
// Depende de: todos los módulos anteriores.
// ─────────────────────────────────────────────────────────────────────────────


// ─── NAVEGACIÓN ──────────────────────────────────────────────────────────────
function go(section) {
  document.querySelectorAll('.sc').forEach(s => s.classList.remove('on'));
  document.querySelectorAll('.nt').forEach(t => t.classList.remove('on'));
  document.getElementById('s-' + section).classList.add('on');
  document.getElementById('t-' + section).classList.add('on');

  // Disparar render de la sección correspondiente
  if (section === 'fix')     { renderCUBar(); renderFix(); }
  if (section === 'stand')   { buildSBar(); renderStand(); }
  if (section === 'bracket') renderBracket();
  if (section === 'rank')    renderRank();
  if (section === 'friends') renderFriends();
}


// ─── COUNTDOWN ───────────────────────────────────────────────────────────────
function tick() {
  const inicio = new Date('2026-06-11T19:00:00Z');
  const ahora  = new Date();
  const diff   = inicio - ahora;

  if (diff <= 0) {
    ['d','h','m','s'].forEach(x => {
      const el = document.getElementById('cd-' + x);
      if (el) el.textContent = '0';
    });
    return;
  }
  document.getElementById('cd-d').textContent = Math.floor(diff / 86400000);
  document.getElementById('cd-h').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
  document.getElementById('cd-m').textContent = String(Math.floor((diff % 3600000)  / 60000)).padStart(2, '0');
  document.getElementById('cd-s').textContent = String(Math.floor((diff % 60000)    / 1000)).padStart(2, '0');
}
setInterval(tick, 1000);
tick();


// ─── DARK MODE ───────────────────────────────────────────────────────────────
function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  applyTheme(isDark ? 'light' : 'dark');
}

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.getElementById('theme-btn').textContent = '☀️';
  } else {
    document.documentElement.removeAttribute('data-theme');
    document.getElementById('theme-btn').textContent = '🌙';
  }
  try { localStorage.setItem('wc26theme', theme); } catch(e) {}
}

// Restaurar tema guardado al cargar
(function initTheme() {
  try {
    const saved = localStorage.getItem('wc26theme');
    if (saved) applyTheme(saved);
  } catch(e) {}
})();


// ─── INIT ─────────────────────────────────────────────────────────────────────
// Arrancar la app: cargar datos de la API y renderizar la pantalla inicial
loadData();
