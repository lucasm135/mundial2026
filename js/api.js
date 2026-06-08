// ─── api.js ───────────────────────────────────────────────────────────────────
// Carga de datos externos. Todo lo que toca fetch() vive acá.
// Depende de: data.js (GRP, VENUES), state.js (S), ui.js (render*)
// ─────────────────────────────────────────────────────────────────────────────

const API_URL = 'https://raw.githubusercontent.com/openfootball/worldcup.json/master/2026/worldcup.json';

// Mapea el string de ronda al código interno de fase
function phOf(round) {
  const s = (round || '').toLowerCase();
  if (s.includes('round of 32'))  return 'r32';
  if (s.includes('round of 16'))  return 'r16';
  if (s.includes('quarter'))      return 'qf';
  if (s.includes('semi'))         return 'sf';
  if (s.includes('final') && !s.includes('semi') && !s.includes('quarter') && !s.includes('round')) return 'fin';
  return 'group';
}

// Formatea "2026-06-11" → "11 jun"
function fmtD(d) {
  if (!d) return '';
  const MESES = ['','ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  const parts = d.split('-');
  return parseInt(parts[2]) + ' ' + MESES[parseInt(parts[1])];
}

// Carga principal: intenta la API, cae en fixture local si falla
async function loadData() {
  const badge = document.getElementById('sbadge');
  const txt   = document.getElementById('stxt');

  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('HTTP ' + res.status);

    const data = await res.json();

    // Normalizar partidos al formato interno
    S.matches = data.matches.map((m, i) => ({
      id:     'm' + i,
      phase:  phOf(m.round),
      round:  m.round  || '',
      group:  m.group  || null,
      home:   m.team1,
      away:   m.team2,
      date:   m.date,
      ground: m.ground || '',
      score:  m.score  || null,
      status: m.score ? (m.score.ft ? 'ft' : 'ip') : 'sched',
    }));

    badge.className = 'sbadge sok';
    txt.innerHTML = `✅ <strong>Conectado</strong> · openfootball · ${S.matches.length} partidos oficiales`;

  } catch (e) {
    // Fallback: armar fixture básico desde los grupos hardcodeados
    badge.className = 'sbadge serr';
    txt.textContent = '⚠️ Sin conexión — usando fixture pre-cargado.';

    const ms = [];
    let i = 0;
    Object.entries(GRP).forEach(([g, teams]) => {
      for (let a = 0; a < teams.length; a++) {
        for (let b = a + 1; b < teams.length; b++) {
          ms.push({
            id: 'f' + i++, phase: 'group', round: 'Matchday',
            group: 'Group ' + g, home: teams[a], away: teams[b],
            date: '2026-06', ground: '', score: null, status: 'sched',
          });
        }
      }
    });
    S.matches = ms;
  }

  // Renderizar lo que esté visible
  renderVenueChips();
  const activeSection = document.querySelector('.sc.on');
  if (activeSection) {
    const id = activeSection.id.replace('s-', '');
    if (id === 'fix')    renderFix();
    if (id === 'stand')  { buildSBar(); renderStand(); }
    if (id === 'bracket') renderBracket();
  }
}
