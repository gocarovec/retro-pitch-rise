/* Pitch Rise – Vztahy (tým / trenér / fanoušci), dilemata a konec kariéry s NewGen */
(() => {
  'use strict';

  const cs = () => (document.documentElement.lang || 'en').slice(0, 2).toLowerCase() === 'cs';
  const tr = (en, c) => (window.PR_RT ? PR_RT(en) : (cs() ? c : en));
  const tx = o => (window.PR_RT ? PR_RT(o.en) : (cs() ? o.cs : o.en));
  const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
  const esc = s => String(s).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
  const PP = () => (window.PR && PR.P) || null;
  const LEG = 'pr_legacy';

  function rel(P) { if (!P.rel) P.rel = { team: 50, coach: 50, fans: 50 }; return P.rel; }

  function overlay(id, html, z = 10003) {
    let ov = document.getElementById(id);
    if (!ov) {
      ov = document.createElement('div');
      ov.id = id;
      ov.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:${z};display:flex;align-items:center;justify-content:center;padding:12px`;
      document.body.appendChild(ov);
    }
    ov.innerHTML = `<div class="card" style="width:100%;max-width:380px;max-height:85vh;overflow:auto;background:#0a2416;border:2px solid #ffd23f">${html}</div>`;
    ov.style.display = 'flex';
    return ov;
  }
  const close = id => { const o = document.getElementById(id); if (o) o.style.display = 'none'; };

  // ---------- Dilemata ----------
  const DIL = [
    { q: { en: 'A journalist asks why you were substituted.', cs: 'Novinář se ptá, proč jsi byl stažen.' },
      o: [ { l: { en: 'Be honest', cs: 'Buď upřímný' }, coach: -3, fans: 3 },
           { l: { en: 'Deflect politely', cs: 'Zdvořile odvést řeč' }, coach: 2, fans: -1 } ] },
    { q: { en: 'A teammate blames you for conceding.', cs: 'Spoluhráč ti vyčítá obdrženou branku.' },
      o: [ { l: { en: 'Apologise', cs: 'Omluvit se' }, team: 5 },
           { l: { en: 'Ignore him', cs: 'Ignorovat ho' }, team: -4, coach: 1 } ] },
    { q: { en: 'Rumours link you with a bigger club.', cs: 'Spekulace tě spojují s větším klubem.' },
      o: [ { l: { en: 'Deny publicly', cs: 'Veřejně popřít' }, coach: 2, fans: 1 },
           { l: { en: 'Say you are open to it', cs: 'Říct, že jsi otevřený' }, fans: -2, team: -1, money: 500 } ] },
    { q: { en: 'A sponsor invites you to a promo day.', cs: 'Sponzor tě zve na propagační den.' },
      o: [ { l: { en: 'Attend', cs: 'Zúčastnit se' }, fans: 4, money: 800 },
           { l: { en: 'Skip it, rest', cs: 'Vynechat a odpočinout si' }, coach: 2 } ] },
    { q: { en: 'The squad wants to celebrate a win.', cs: 'Tým chce oslavit výhru.' },
      o: [ { l: { en: 'Party with the team', cs: 'Oslavit s týmem' }, team: 4, coach: -3 },
           { l: { en: 'Early night and training', cs: 'Brzy spát a trénovat' }, coach: 3, team: -1 } ] },
    { q: { en: 'Fans ask for a signature after training.', cs: 'Fanoušci chtějí po tréninku autogram.' },
      o: [ { l: { en: 'Sign everything', cs: 'Podepsat vše' }, fans: 4, team: -1, money: -100 },
           { l: { en: 'Stay focused', cs: 'Zůstat soustředný' }, coach: 2, fans: -1 } ] }
  ];

  function apply(o) {
    const P = PP(); if (!P) return;
    const R = rel(P);
    R.team = clamp(R.team + (o.team || 0));
    R.fans = clamp(R.fans + (o.fans || 0));
    if (o.coach && typeof trustUpd === 'function') trustUpd(o.coach);
    if (o.money) P.money = Math.max(0, P.money + o.money);
    if (typeof save === 'function') save();
  }

  function showDilemma(kind, min) {
    if (window.PR_RET_OPEN || !PP()) return;
    const pool = DIL.filter(x => !!x.sub === (kind === 'sub'));
if (!pool.length) return;
const d = pool[Math.floor(Math.random() * pool.length)];
    const ov = overlay('dil_overlay', `<h2>${tr('DILEMMA', 'DILEMA')}</h2><p>${tx(d.q)}${d.sub && min ? ' (' + min + "')" : ''}</p>` +
      d.o.map((o, i) => `<button data-i="${i}">${tx(o.l)}</button>`).join(''));
    ov.onclick = e => {
      const b = e.target.closest('button[data-i]');
      if (!b) return;
      apply(d.o[+b.dataset.i]);
      close('dil_overlay');
    };
  }

  // ---------- Vliv vztahů na zápas (morálka z týmu) ----------
  const oPM = window.playMatch;
  if (typeof oPM === 'function') window.playMatch = function () {
    const P = PP();
    if (!window._tt) window._mor = P ? Math.round((rel(P).team - 50) / 20) : 0;
    return oPM.apply(this, arguments);
  };

  // ---------- Po zápase: vztahy + spuštění dilemat ----------
  const oCommit = window.commit;
  window.commit = function () {
    const P = PP();
    if (P && typeof G !== 'undefined' && G && !G.inj) {
      const R = rel(P);
      R.team = clamp(R.team + Math.round((G.rt - 6) * 1.5));
      R.fans = clamp(R.fans + (G.me > G.op ? 2 : G.me < G.op ? -1 : 0));
      const fb = Math.round((R.fans - 50) / 25);
      if (fb > 0) P.fame += fb;
    }
const sub = (typeof G !== 'undefined' && G && G.subAt && !G.inj) ? G.subAt : 0;
const r = oCommit.apply(this, arguments);
const Q = PP();
if (sub) setTimeout(() => showDilemma('sub', sub), 900);
else if (Q && Q.ap && Q.ap % 4 === 0 && Q.dlAp !== Q.ap) {
  Q.dlAp = Q.ap;
  setTimeout(() => showDilemma('gen'), 900);
}
    return r;
  };

  // ---------- Konec kariéry a NewGen ----------
  function legacyScore(P) {
    const t = Object.values(P.tr || {}).reduce((a, b) => a + (+b || 0), 0);
    return Math.round(t * 10 + (P.g || 0) + (P.a || 0) * 0.5 + (P.cap ? 10 : 0) + (P.ncap ? 20 : 0) + (P.nt ? 5 : 0) + (P.yrs || 0) * 2);
  }
  function readLegacy() { try { return JSON.parse(localStorage.getItem(LEG) || '[]'); } catch (e) { return []; } }

  function checkRetire() {
    const P = PP();
    if (!P || P.age < 34 || P.retAsk === P.season) return;
    P.retAsk = P.season;
    const force = P.age >= 38;
    if (!force && Math.random() >= (P.age - 33) * 0.2) return;
    showRetire(force);
  }

  function showRetire(force) {
    const P = PP();
    window.PR_RET_OPEN = true;
    const past = readLegacy().slice(-3).map(x => `<div>${esc(x.name)} · ${esc(x.club)} · ${x.score}</div>`).join('');
    const ov = overlay('ret_overlay', `<h2>${tr('CAREER ENDS?', 'KONEC KARIÉRY?')}</h2>
      <p>${esc(P.name)} · ${P.age} · ${esc(P.club.n)}<br>${tr('Legacy score', 'Skóre odkazu')}: <b>${legacyScore(P)}</b></p>
      ${past ? `<small>${past}</small>` : ''}
      <button id="ret_yes">${tr('RETIRE → NEW GENERATION', 'UKONČIT → NOVÁ GENERACE')}</button>
      ${force ? '' : `<button class="s" id="ret_no">${tr('PLAY ONE MORE SEASON', 'HRÁT JEŠTĚ JEDNU SEZÓNU')}</button>`}`, 10004);
    ov.querySelector('#ret_yes').onclick = () => { close('ret_overlay'); newGen(); };
    const no = ov.querySelector('#ret_no');
    if (no) no.onclick = () => { close('ret_overlay'); window.PR_RET_OPEN = false; };
  }

  function newGen() {
    const O = PP(); if (!O) return;
    const list = readLegacy();
    list.push({ name: O.name, club: O.club.n, age: O.age, seasons: O.season, score: legacyScore(O), pos: O.pos });
    try { localStorage.setItem(LEG, JSON.stringify(list)); } catch (e) {}

    const def = O.name.split(' ')[0] + ' Jr.';
    const nm = ((prompt(tr('Name of your successor:', 'Jméno nástupce:'), def) || def).trim().slice(0, 18)) || def;
    const cc = O.club.c, pos = O.pos, nat = O.nat;
    const mk = mkClub(cc, 4, -4);

    // Přepis aktivního hráče (stejný slot); L a P jsou globální let z hlavního skriptu
    P = { name: nm, nat, pos, age: 17, season: 1, money: 0, xp: 2, g: 0, a: 0, rts: [], ...NEWF(),
          st: Object.fromEntries(POS[pos].map(k => [k, 55])), club: mk, legacyOf: O.name };
    mig0();
    L = mkLeague(mkPyr(cc, mk));
    rel(P);
    window.PR_RET_OPEN = false;
    save();
    hub();
  }

  const oSE = window.seasonEnd;
  if (typeof oSE === 'function') window.seasonEnd = function () {
    const r = oSE.apply(this, arguments);
    setTimeout(checkRetire, 500);
    return r;
  };

  // Řádek pro hub (volitelný, viz krok 4)
  window.PR_REL = {
    line() {
      const P = PP(); if (!P) return '';
      const R = rel(P);
      return `<small>${tr('Team', 'Tým')} ${R.team}% · ${tr('Fans', 'Fanoušci')} ${R.fans}%</small>`;
    }
  };
})();
