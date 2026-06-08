// ─── ui.js ────────────────────────────────────────────────────────────────────
// Funciones de render: todo lo que toca el DOM para mostrar datos.
// Depende de: data.js, state.js, api.js (fmtD)
// ─────────────────────────────────────────────────────────────────────────────


// ─── VENUE CHIPS (pantalla home) ─────────────────────────────────────────────
function renderVenueChips() {
  const container = document.getElementById('venue-chips');
  if (!container) return;
  container.innerHTML = Object.entries(VENUES).map(([name, v]) => `
    <button
      onclick="openVenueModal('${name.replace(/'/g, "\\'")}', null)"
      style="flex-shrink:0;padding:6px 12px;border-radius:20px;border:1px solid var(--border);background:var(--card);cursor:pointer;font-size:11px;white-space:nowrap;color:var(--txt);transition:all .15s;display:flex;align-items:center;gap:5px;font-weight:500"
      onmouseover="this.style.borderColor='#4A90D9';this.style.color='#2266a8'"
      onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--txt)'">
      ${v.country} ${name.length > 20 ? name.slice(0, 18) + '…' : name}
    </button>`).join('');
}


// ─── VENUE MODAL ─────────────────────────────────────────────────────────────
function openVenueModal(venueName, matchId) {
  const v = VENUES[venueName];
  if (!v) {
    if (matchId) {
      const m = S.matches.find(x => x.id === matchId);
      if (m && m.ground) openVenueModal(m.ground, null);
    }
    return;
  }

  document.getElementById('vm-city').textContent = v.city;
  document.getElementById('vm-name').textContent = venueName;

  // Mapa OpenStreetMap
  const bbox = [v.lng - 0.012, v.lat - 0.009, v.lng + 0.012, v.lat + 0.009].join(',');
  document.getElementById('vm-map').innerHTML =
    `<iframe loading="lazy" allowfullscreen
      src="https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${v.lat},${v.lng}"
      style="width:100%;height:220px;border:none;display:block"></iframe>`;

  document.getElementById('vm-info').innerHTML = `
    <div class="vi-item"><div class="vi-lbl">Ciudad</div><div class="vi-val">${v.city}</div></div>
    <div class="vi-item"><div class="vi-lbl">País</div><div class="vi-val">${v.country}</div></div>
    <div class="vi-item"><div class="vi-lbl">Capacidad</div><div class="vi-val">${v.cap} pers.</div></div>
    <div class="vi-item"><div class="vi-lbl">Fases</div><div class="vi-val">${v.matches.join(', ')}</div></div>`;

  // Partidos en esta sede
  const vMatches = S.matches.filter(m => m.ground === venueName);
  const mmDiv = document.getElementById('vm-matches');
  if (vMatches.length) {
    mmDiv.innerHTML = vMatches.map(m => {
      const ft = m.score && m.score.ft;
      return `<div style="display:flex;align-items:center;gap:5px;padding:6px 8px;border:1px solid var(--border);border-radius:8px;margin-bottom:4px;font-size:11px;background:var(--bg)">
        <span style="font-size:14px">${fl(m.home)}</span>
        <span style="font-weight:600;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${nes(m.home)}</span>
        <span style="font-weight:700;min-width:40px;text-align:center">${ft ? m.score.ft[0] + ':' + m.score.ft[1] : '–'}</span>
        <span style="font-weight:600;flex:1;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${nes(m.away)}</span>
        <span style="font-size:14px">${fl(m.away)}</span>
      </div>`;
    }).join('');
  } else {
    mmDiv.innerHTML = `<div style="font-size:11px;color:var(--txt2);padding:6px 0">Los partidos en esta sede se confirman durante el torneo.</div>`;
  }

  document.getElementById('vmodal').classList.add('open');
}

function closeVModal() {
  document.getElementById('vmodal').classList.remove('open');
  document.getElementById('vm-map').innerHTML = '';
}


// ─── FIXTURE ─────────────────────────────────────────────────────────────────
function setFP(phase, btn) {
  S.fp = phase;
  document.querySelectorAll('#fpbar .pb').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  renderFix();
}

function renderFix() {
  const body = document.getElementById('fbody');
  if (!S.matches.length) return;

  const filtered = S.matches.filter(m => m.phase === S.fp);
  if (!filtered.length) {
    body.innerHTML = '<div class="nodata">Esta fase no tiene partidos definidos aún.</div>';
    return;
  }

  if (S.fp === 'group') {
    // Agrupar por grupo
    const byGroup = {};
    filtered.forEach(m => {
      const g = m.group || '?';
      if (!byGroup[g]) byGroup[g] = [];
      byGroup[g].push(m);
    });
    body.innerHTML = Object.entries(byGroup)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([g, ms]) => {
        const teams = [...new Set(ms.flatMap(m => [m.home, m.away]).filter(t => !t.includes('winner') && !t.includes('Path')))];
        return `<div class="gblk">
          <div class="gtag">${g.replace('Group ', 'Grupo ')} ${teams.map(t => fl(t)).join(' ')}</div>
          ${ms.map(m => mhtml(m)).join('')}
        </div>`;
      }).join('');
  } else {
    body.innerHTML = `<div class="gblk">
      <div class="gtag">${PLBL[S.fp] || ''}</div>
      ${filtered.map(m => mhtml(m)).join('')}
    </div>`;
  }
}

// HTML de una fila de partido
function mhtml(m) {
  const live = m.status === 'ip', fin = m.status === 'ft';
  const ft   = m.score && m.score.ft;
  const hw   = ft && ft[0] > ft[1], aw = ft && ft[1] > ft[0];
  const scoreHtml = ft
    ? `<span class="sv">${ft[0]}:${ft[1]}</span>`
    : `<span class="sd">–</span>`;
  const tag = live
    ? `<span class="lb">LIVE</span>`
    : (fin ? `<span class="mt">FIN</span>` : `<span class="mt">${fmtD(m.date)}</span>`);
  const myPred = (S.cur ? (S.preds[S.cur.id] || {}) : {})[m.id];
  const vBtn   = m.ground && VENUES[m.ground]
    ? `<button class="vbtn" onclick="openVenueModal('${m.ground.replace(/'/g,"\\'")}',null);event.stopPropagation()" title="${m.ground}">📍</button>`
    : '';

  return `<div class="mrow${live ? ' live' : ''}${fin ? ' fin' : ''}">
    <div class="tb"><span class="tf">${fl(m.home)}</span><span class="tn${hw ? ' w' : ''}">${nes(m.home)}</span></div>
    <div class="scm">${scoreHtml}${tag}</div>
    <div class="tb r"><span class="tn${aw ? ' w' : ''}">${nes(m.away)}</span><span class="tf">${fl(m.away)}</span></div>
    ${vBtn}
    <button class="pbtn${myPred ? ' done' : ''}" onclick="openM('${m.id}');event.stopPropagation()">
      ${myPred ? '✓' + myPred.slice(0, 5) : 'Pred.'}
    </button>
  </div>`;
}


// ─── STANDINGS ────────────────────────────────────────────────────────────────
function buildSBar() {
  const bar    = document.getElementById('spbar');
  const groups = [...new Set(S.matches.filter(m => m.group).map(m => m.group))].sort();
  bar.innerHTML =
    `<button class="pb${S.sg === 'all' ? ' on' : ''}" onclick="setSG('all',this)">Todos</button>` +
    groups.map(g =>
      `<button class="pb${S.sg === g ? ' on' : ''}" onclick="setSG('${g}',this)">${g.replace('Group ', '')}</button>`
    ).join('');
}

function setSG(g, btn) {
  S.sg = g;
  document.querySelectorAll('#spbar .pb').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  renderStand();
}

function calcSt() {
  const gs = {};
  S.matches.filter(m => m.phase === 'group' && m.group).forEach(m => {
    const g = m.group;
    if (!gs[g]) gs[g] = {};
    [m.home, m.away].forEach(t => {
      if (!gs[g][t]) gs[g][t] = { t, pj:0, g:0, e:0, p:0, gf:0, gc:0, pts:0 };
    });
    if (m.score && m.score.ft) {
      const [h, a] = m.score.ft, hs = gs[g][m.home], as = gs[g][m.away];
      hs.pj++; as.pj++; hs.gf += h; hs.gc += a; as.gf += a; as.gc += h;
      if (h > a)      { hs.g++; hs.pts += 3; as.p++; }
      else if (h < a) { as.g++; as.pts += 3; hs.p++; }
      else            { hs.e++; hs.pts++;     as.e++; as.pts++; }
    }
  });
  const out = {};
  Object.entries(gs).sort((a, b) => a[0].localeCompare(b[0])).forEach(([g, teams]) => {
    out[g] = Object.values(teams).sort((a, b) =>
      b.pts - a.pts || (b.gf - b.gc) - (a.gf - a.gc) || b.gf - a.gf
    );
  });
  return out;
}

function renderStand() {
  const body = document.getElementById('stbody');
  if (!S.matches.length) return;

  const standings = calcSt();
  const show = S.sg === 'all' ? Object.keys(standings) : [S.sg];

  body.innerHTML = show.map(g => {
    const rows    = standings[g] || [];
    const cl      = S.coll[g];
    const gLabel  = g.replace('Group ', 'Grupo ');
    const gM      = S.matches.filter(m => m.group === g);
    const played  = gM.filter(m => m.status === 'ft');
    const upcoming = gM.filter(m => m.status === 'sched');
    const venues  = [...new Set(gM.map(m => m.ground).filter(v => v && VENUES[v]))];
    const venueChips = venues.length
      ? `<div style="display:flex;gap:5px;flex-wrap:wrap;padding:6px 10px 2px">${
          venues.map(v =>
            `<button onclick="openVenueModal('${v.replace(/'/g,"\\'")}',null)"
              style="font-size:10px;padding:3px 10px;border-radius:20px;border:1px solid var(--border);background:#fff;cursor:pointer;color:#2266a8;font-weight:500">
              📍 ${v.length > 22 ? v.slice(0, 20) + '…' : v}</button>`
          ).join('')
        }</div>`
      : '';

    return `<div class="gblk">
      <div class="gtag${cl ? ' cl' : ''}" onclick="togG('${g}')">
        ${gLabel} ${rows.map(r => fl(r.t)).join(' ')}
        <span class="arr">▾</span>
      </div>
      <div class="ginn" id="gi-${g.replace(' ','_')}" style="max-height:${cl ? '0' : '1500px'}">
        ${venueChips}
        <div class="stwrap">
          <table class="sttbl">
            <thead><tr>
              <th style="text-align:left;padding-left:10px"># Equipo</th>
              <th>PJ</th><th>G</th><th>E</th><th>P</th><th>GF</th><th>GC</th><th>DG</th><th>Pts</th>
            </tr></thead>
            <tbody>${rows.map((r, i) => {
              const posClass = ['p1','p2','p3','p4'][i] || 'p4';
              const dg = r.gf - r.gc;
              return `<tr>
                <td><div class="tmc">
                  <span class="pb1 ${posClass}">${i+1}</span>
                  <span style="font-size:14px">${fl(r.t)}</span>
                  <span style="font-size:11px;font-weight:600">${nes(r.t)}</span>
                </div></td>
                <td>${r.pj}</td><td>${r.g}</td><td>${r.e}</td><td>${r.p}</td>
                <td>${r.gf}</td><td>${r.gc}</td>
                <td class="${dg > 0 ? 'dgp' : dg < 0 ? 'dgn' : ''}">${dg > 0 ? '+'+dg : dg}</td>
                <td class="ptv">${r.pts}</td>
              </tr>`;
            }).join('')}</tbody>
          </table>
        </div>
        ${played.length
          ? `<div style="padding:5px 8px 8px;background:var(--bg)">
              <div style="font-size:9px;color:var(--txt2);letter-spacing:.07em;padding:5px 2px 4px;font-weight:600;text-transform:uppercase">Resultados</div>
              ${played.map(m => mhtml(m)).join('')}
            </div>`
          : ''}
        ${upcoming.length
          ? `<div style="padding:5px 8px 8px;background:var(--bg);margin-top:2px">
              <div style="font-size:9px;color:var(--txt2);letter-spacing:.07em;padding:5px 2px 4px;font-weight:600;text-transform:uppercase">Próximos</div>
              ${upcoming.map(m => mhtml(m)).join('')}
            </div>`
          : ''}
      </div>
    </div>`;
  }).join('') || '<div class="nodata">Sin datos de grupos.</div>';
}

function togG(g) {
  S.coll[g] = !S.coll[g];
  const el  = document.getElementById('gi-' + g.replace(' ', '_'));
  const tag = el && el.previousElementSibling;
  if (el)  el.style.maxHeight  = S.coll[g] ? '0' : '1500px';
  if (tag) tag.classList.toggle('cl', S.coll[g]);
}


// ─── BRACKET ─────────────────────────────────────────────────────────────────
function brSlot(k) {
  if (/^[12][A-L]$/.test(k)) {
    const pos = parseInt(k[0]), g = k[1], teams = GRP[g];
    if (teams) { const t = teams[pos - 1]; return { n: nes(t), f: fl(t), real: true }; }
  }
  return { n: k, f: '🏳', real: false };
}

function bPair(h, a, date, ground, w) {
  w = w || 120;
  const vBtn = ground && VENUES[ground]
    ? ` <button onclick="openVenueModal('${ground.replace(/'/g,"\\'")}',null);event.stopPropagation()"
        style="position:absolute;top:2px;right:2px;font-size:8px;border:none;background:none;cursor:pointer;color:#4A90D9">📍</button>`
    : '';
  return `<div class="bpair" style="width:${w}px;position:relative">
    <div class="bslot${!h.real ? ' tbd' : ''}${h.win ? ' win' : ''}">
      <span class="bfl">${h.f}</span><span class="bnm">${h.n}</span>
      ${h.sc !== null ? `<span class="bsc">${h.sc}</span>` : ''}
    </div>
    <div class="bdiv"></div>
    <div class="bslot${!a.real ? ' tbd' : ''}${a.win ? ' win' : ''}">
      <span class="bfl">${a.f}</span><span class="bnm">${a.n}</span>
      ${a.sc !== null ? `<span class="bsc">${a.sc}</span>` : ''}
    </div>
    <div class="bdate">${ground || date}</div>
    ${vBtn}
  </div>`;
}

function setBP(phase, btn) {
  S.bp = phase;
  document.querySelectorAll('#bpbar .pb').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  renderBracket();
}

function renderBracket() {
  const body = document.getElementById('brbody');
  if (S.bp !== 'all') {
    // Vista de lista para una fase específica
    const phMap = { r32: BR32, r16: BR16, qf: BQF, sf: BSF, fin: BFIN };
    const ms = phMap[S.bp] || [];
    let html = `<div class="bplist"><div class="bplbl">${PLBL[S.bp] || ''}</div>`;
    ms.forEach(m => {
      const hs = brSlot(m.h), as = brSlot(m.a);
      const vBtn = m.ground && VENUES[m.ground]
        ? `<button onclick="openVenueModal('${m.ground.replace(/'/g,"\\'")}',null);event.stopPropagation()"
            style="font-size:12px;border:none;background:none;cursor:pointer;padding:0 2px" title="${m.ground}">📍</button>`
        : '';
      html += `<div class="bpm">
        <div style="flex:1;display:flex;align-items:center;gap:5px;min-width:0">
          <span style="font-size:16px">${hs.f}</span>
          <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:${hs.real ? 'var(--txt)' : 'var(--txt2)'}">${hs.n}</span>
        </div>
        <div style="text-align:center;flex-shrink:0;min-width:50px">
          <div style="font-size:12px;color:var(--txt2);font-weight:600">–</div>
          <div style="font-size:8px;color:var(--txt2)">${m.date}</div>
        </div>
        <div style="flex:1;display:flex;align-items:center;justify-content:flex-end;gap:5px;min-width:0;flex-direction:row-reverse">
          <span style="font-size:16px">${as.f}</span>
          <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:${as.real ? 'var(--txt)' : 'var(--txt2)'}">${as.n}</span>
        </div>
        ${vBtn}
      </div>`;
    });
    body.innerHTML = html + '</div>';
    return;
  }

  // Vista bracket completo (scroll horizontal)
  const CW = 120;
  const cols = [
    { lbl:'R32',    ms: BR32.slice(0,8)  },
    { lbl:'Octavos',ms: BR16.slice(0,8)  },
    { lbl:'Cuartos',ms: BQF.slice(0,4)   },
    { lbl:'Semis',  ms: BSF.slice(0,2)   },
    { lbl:'Final',  ms: BFIN             },
    { lbl:'Semis',  ms: BSF.slice(2,4)   },
    { lbl:'Cuartos',ms: BQF.slice(4,8)   },
    { lbl:'Octavos',ms: BR16.slice(8,16) },
    { lbl:'R32',    ms: BR32.slice(8,16) },
  ];

  let html = `<div class="binfo">👆 Tocá 📍 para ver la sede · Deslizá para ver el bracket completo</div>`;
  html += `<div class="bscroll"><div class="bcont">`;
  cols.forEach(col => {
    html += `<div class="bcol" style="min-width:${CW}px"><div class="bclbl">${col.lbl}</div><div class="bpairs">`;
    col.ms.forEach(m => {
      const hs = brSlot(m.h), as = brSlot(m.a);
      html += `<div class="bpw">${bPair(
        { f:hs.f, n:hs.n, real:hs.real, sc:null, win:false },
        { f:as.f, n:as.n, real:as.real, sc:null, win:false },
        m.date, m.ground || '', CW
      )}</div>`;
    });
    html += '</div></div>';
  });
  html += '</div></div>';
  body.innerHTML = html;
}


// ─── PREDICCIONES ────────────────────────────────────────────────────────────
function renderCUBar() {
  const el = document.getElementById('cubar');
  if (!el || !S.cur) return;
  const i = S.users.indexOf(S.cur) % ABG.length;
  el.innerHTML = `<div class="cubar">
    <div class="avsm" style="background:${ABG[i]};color:${ATX[i]}">${S.cur.name.slice(0,2).toUpperCase()}</div>
    <span style="font-size:12px;font-weight:600">${S.cur.name}</span>
    <span class="sw" onclick="go('friends')">Cambiar</span>
  </div>`;
}

function openM(id) {
  const m = S.matches.find(x => x.id === id);
  if (!m) return;
  S.modal = m;
  S.mp = (S.cur ? (S.preds[S.cur.id] || {}) : {})[id] || null;
  document.getElementById('mt').textContent = nes(m.home) + ' vs ' + nes(m.away);
  document.getElementById('ms').textContent = fmtD(m.date) + (m.ground ? ' · ' + m.ground : '');
  document.getElementById('ohf').textContent = fl(m.home);
  document.getElementById('ohn').textContent = nes(m.home);
  document.getElementById('oaf').textContent = fl(m.away);
  document.getElementById('oan').textContent = nes(m.away);
  updM();
  document.getElementById('modal').classList.add('open');
}

function pick(p) { S.mp = p; updM(); }

function updM() {
  ['home','away','draw'].forEach(o => {
    const el = document.getElementById('o' + (o === 'draw' ? 'd' : o === 'home' ? 'h' : 'a'));
    if (el) el.classList.toggle('ch', S.mp === o);
  });
}

function saveP() {
  if (!S.modal || !S.cur || !S.mp) { closeM(); return; }
  if (!S.preds[S.cur.id]) S.preds[S.cur.id] = {};
  S.preds[S.cur.id][S.modal.id] = S.mp === 'home'
    ? nes(S.modal.home)
    : S.mp === 'away' ? nes(S.modal.away) : 'Empate';
  sv();
  closeM();
  // Refrescar la vista activa
  const ac = document.querySelector('.sc.on');
  if (ac) {
    const id = ac.id.replace('s-', '');
    if (id === 'fix')   renderFix();
    if (id === 'stand') renderStand();
  }
}

function closeM() {
  document.getElementById('modal').classList.remove('open');
  S.modal = null;
}


// ─── RANKING ─────────────────────────────────────────────────────────────────
function renderRank() {
  document.getElementById('rlist').innerHTML = S.users
    .map((u, idx) => {
      const p = S.preds[u.id] || {};
      let pts = 0, cor = 0;
      S.matches.forEach(m => {
        if (!m.score || !m.score.ft) return;
        const pred = p[m.id]; if (!pred) return;
        const [h, a] = m.score.ft;
        if (pred === (h > a ? nes(m.home) : a > h ? nes(m.away) : 'Empate')) { pts += 3; cor++; }
      });
      const ci = idx % ABG.length;
      return { u, pts, cor, total: Object.keys(p).length, ci, idx };
    })
    .sort((a, b) => b.pts - a.pts || b.total - a.total)
    .map((s, rank) => {
      const medal = rank === 0 ? '🥇' : rank === 1 ? '🥈' : rank === 2 ? '🥉' : rank + 1;
      return `<div class="ri">
        <div style="font-size:16px;min-width:26px">${medal}</div>
        <div class="rav" style="background:${ABG[s.ci]};color:${ATX[s.ci]}">${s.u.name.slice(0,2).toUpperCase()}</div>
        <div style="flex:1">
          <div style="font-size:13px;font-weight:600">${s.u.name}</div>
          <div style="font-size:11px;color:var(--txt2)">${s.total} preds · ${s.cor} correctas</div>
        </div>
        <div style="text-align:right">
          <div style="font-size:18px;font-weight:700">${s.pts}</div>
          <div style="font-size:10px;color:var(--txt2)">puntos</div>
        </div>
      </div>`;
    }).join('');
}


// ─── AMIGOS ──────────────────────────────────────────────────────────────────
function renderFriends() {
  document.getElementById('flist').innerHTML = S.users.map((u, i) => {
    const ci    = i % ABG.length;
    const isCur = S.cur && S.cur.id === u.id;
    return `<div class="ui${isCur ? ' cur' : ''}" onclick="selUser('${u.id}')">
      <div class="rav" style="background:${ABG[ci]};color:${ATX[ci]};width:36px;height:36px">${u.name.slice(0,2).toUpperCase()}</div>
      <div style="flex:1">
        <div style="font-size:13px;font-weight:600">${u.name}</div>
        <div style="font-size:11px;color:var(--txt2)">${Object.keys(S.preds[u.id] || {}).length} predicciones cargadas</div>
      </div>
      ${isCur ? '<span style="color:var(--gr);font-size:18px">✓</span>' : ''}
    </div>`;
  }).join('');
}

function selUser(id) {
  S.cur = S.users.find(u => u.id === id);
  renderFriends();
}

function addFriend() {
  const input = document.getElementById('nn');
  const name  = input.value.trim();
  if (!name) return;
  S.users.push({ name, id: 'u' + Date.now() });
  sv();
  input.value = '';
  renderFriends();
}
