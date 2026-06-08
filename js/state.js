// ─── state.js ─────────────────────────────────────────────────────────────────
// Estado global de la app. Toda la lógica que toca datos vive acá.
// Depende de: data.js (para GRP y defaults)
// ─────────────────────────────────────────────────────────────────────────────

// Estado central de la aplicación
const S = {
  users:   [],      // Lista de jugadores
  cur:     null,    // Jugador activo (para predicciones)
  preds:   {},      // { userId: { matchId: 'resultado' } }
  matches: [],      // Partidos cargados desde la API
  fp:      'group', // Filtro activo en Fixture
  sg:      'all',   // Filtro activo en Standings
  bp:      'all',   // Filtro activo en Bracket
  coll:    {},      // Grupos colapsados { 'Group A': true/false }
  modal:   null,    // Partido abierto en modal de predicción
  mp:      null,    // Predicción seleccionada en el modal ('home'|'away'|'draw')
};

// Cargar datos guardados del localStorage
(function initState() {
  try {
    const savedUsers = localStorage.getItem('wc26u');
    const savedPreds = localStorage.getItem('wc26p');
    if (savedUsers) S.users = JSON.parse(savedUsers);
    if (savedPreds) S.preds = JSON.parse(savedPreds);
  } catch (e) {
    console.warn('No se pudo cargar el estado guardado:', e);
  }

  // Usuarios por defecto si no hay ninguno guardado
  if (!S.users.length) {
    S.users = [
      { name: 'Yo',    id: 'u0' },
      { name: 'Flaco', id: 'u1' },
      { name: 'Negro', id: 'u2' },
    ];
  }

  S.cur = S.users[0];
})();

// Guardar estado en localStorage
function sv() {
  try {
    localStorage.setItem('wc26u', JSON.stringify(S.users));
    localStorage.setItem('wc26p', JSON.stringify(S.preds));
  } catch (e) {
    console.warn('No se pudo guardar el estado:', e);
  }
}
