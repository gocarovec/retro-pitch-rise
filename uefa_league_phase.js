/* Pitch Rise – UEFA ligová fáze a pavouk (švýcarský model), pouze evropské soutěže.
   Část 1: koše + generátor rozpisu (backtracking s restarty)
   Část 3: sortStandings (10 kritérií)
   Část 4: play-off a pavouk (dvě kola, bez gólů venku)
   Závislosti z index.html: RC, EUN, pois, window.BASE_UEFA, window.CT_CODE */
(() => {
'use strict';

const CFG = {
  UCL:  { pots: 4, perPot: 9, games: 8 },
  UEL:  { pots: 4, perPot: 9, games: 8 },
  UECL: { pots: 6, perPot: 6, games: 6 }
};
const MAX_ITER = 80;       // max. počet restartů
const NODE_LIMIT = 6000;   // max. kroků backtrackingu v jednom pokusu (ochrana hlavního vlákna)

const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* =====================================================================
   ČÁST 1 – koše a rozpis ligové fáze
   ===================================================================== */

/* 1) KOŠE: seřadit podle koeficientu, obhájce první, rozdělit po perPot */
function buildPots(teams, comp, championId) {
  const cfg = CFG[comp];
  if (!cfg) throw new Error('Neznámá soutěž: ' + comp);
  if (teams.length !== cfg.pots * cfg.perPot) throw new Error('Počet týmů musí být ' + cfg.pots * cfg.perPot);
  const sorted = [...teams].sort((a, b) => b.coefficient - a.coefficient);
  if (championId != null) {
    const i = sorted.findIndex(t => t.id === championId);
    if (i > 0) sorted.unshift(...sorted.splice(i, 1));
  }
  return sorted.map((t, i) => ({ ...t, pot: Math.floor(i / cfg.perPot) + 1 }));
}

/* 2a) DVOJICE: každý tým dostane games/pots soupeřů z každého koše, bez odvet, s limity zemí */
function drawPairs(pots, cfg, relax, budget) {
  const N = pots.length, need = cfg.games / cfg.pots;
  // zbývající soupeři z koše p (index 0 nepoužit)
  const left = pots.map(() => { const r = Array(cfg.pots + 1).fill(need); r[0] = 0; return r; });
  const adj = pots.map(() => new Set());
  const foreign = pots.map(() => ({}));       // počet soupeřů z dané cizí země
  const size = {};
  pots.forEach(t => { size[t.country] = (size[t.country] || 0) + 1; });

  const canPair = (a, b) => {
    if (a === b || adj[a].has(b)) return false;
    const A = pots[a], B = pots[b];
    if (A.country === B.country) return relax && size[A.country] >= 5; // výjimka jen při uvolnění
    return (foreign[a][B.country] || 0) < 2 && (foreign[b][A.country] || 0) < 2;
  };
  const set = (a, b, on) => {
    const A = pots[a], B = pots[b], d = on ? 1 : -1;
    if (on) { adj[a].add(b); adj[b].add(a); } else { adj[a].delete(b); adj[b].delete(a); }
    left[a][B.pot] -= d; left[b][A.pot] -= d;
    if (A.country !== B.country) {
      foreign[a][B.country] = (foreign[a][B.country] || 0) + d;
      foreign[b][A.country] = (foreign[b][A.country] || 0) + d;
    }
  };

  let nodes = 0;
  const rec = () => {
    if (++nodes > budget) throw new Error('limit');
    let a = -1, best = Infinity;               // tým s nejmenší zbývající potřebou
    for (let i = 0; i < N; i++) {
      const s = left[i].reduce((x, y) => x + Math.max(0, y), 0);
      if (s > 0 && s < best) { best = s; a = i; }
    }
    if (a < 0) return true;
    const myPot = pots[a].pot;
    for (const p of shuffle([...Array(cfg.pots)].map((_, k) => k + 1))) {
      if (left[a][p] <= 0) continue;
      for (const b of shuffle(pots.map((_, i) => i))) {
        if (pots[b].pot !== p || left[b][myPot] <= 0 || !canPair(a, b)) continue;
        set(a, b, true);
        if (rec()) return true;
        set(a, b, false);
      }
    }
    return false;
  };
  return rec() ? adj : null;
}

/* 2b) DOMA/VENKU: u koše 2 zápasy = 1 doma + 1 venku; celkem games/2 domácích */
function orient(pots, adj, cfg, budget) {
  const need = cfg.games / cfg.pots, half = cfg.games / 2;
  const edges = [];
  adj.forEach((s, a) => s.forEach(b => { if (a < b) edges.push([a, b]); }));
  const H = pots.map(() => half);
  const ph = pots.map(() => Array(cfg.pots + 1).fill(0)); // domácí vůči koši p
  const pc = pots.map(() => Array(cfg.pots + 1).fill(0)); // všechny vůči koši p
  const homeOf = [];
  let nodes = 0;
  const okSide = (t, p, home) => need !== 2 || (home ? ph[t][p] < 1 : pc[t][p] - ph[t][p] < 1);
  const rec = i => {
    if (++nodes > budget) throw new Error('limit');
    if (i === edges.length) return H.every(x => x === 0);
    const [a, b] = edges[i];
    for (const h of shuffle([a, b])) {
      const w = h === a ? b : a;
      const gh = pots[w].pot, gw = pots[h].pot;
      if (H[h] <= 0 || !okSide(h, gh, true) || !okSide(w, gw, false)) continue;
      H[h]--; ph[h][gh]++; pc[h][gh]++; pc[w][gw]++;
      homeOf[i] = h;
      if (rec(i + 1)) return true;
      H[h]++; ph[h][gh]--; pc[h][gh]--; pc[w][gw]--;
    }
    return false;
  };
  return rec(0) ? { edges, homeOf } : null;
}

/* 2c) KOLA: každé kolo perfektní párování; žádné HHH/AAA; 1. a poslední kolo ne oba stejně */
function schedule(pots, o, cfg, budget) {
  const M = cfg.games;
  const homeSet = new Set(o.edges.map((e, i) => {
    const h = o.homeOf[i], w = h === e[0] ? e[1] : e[0];
    return h * 64 + w;
  }));
  const rem = pots.map(() => new Set());
  o.edges.forEach(([a, b]) => { rem[a].add(b); rem[b].add(a); });
  const seq = pots.map(() => []);
  const sym = (t, x) => (homeSet.has(t * 64 + x) ? 'H' : 'A');
  const okRun = (t, s) => { const q = seq[t], L = q.length; return !(L >= 2 && q[L - 1] === s && q[L - 2] === s); };
  const out = [];
  let nodes = 0;

  for (let m = 1; m <= M; m++) {
    const matched = pots.map(() => false), pairs = [];
    const rec = () => {
      if (++nodes > budget) throw new Error('limit');
      const u = matched.indexOf(false);
      if (u < 0) return true;
      for (const v of shuffle([...rem[u]])) {
        if (matched[v]) continue;
        const su = sym(u, v), sv = sym(v, u);
        if (!okRun(u, su) || !okRun(v, sv)) continue;
        matched[u] = matched[v] = true; rem[u].delete(v); rem[v].delete(u);
        seq[u].push(su); seq[v].push(sv);
        const home = su === 'H' ? u : v, away = home === u ? v : u;
        pairs.push({ matchday: m, homeTeamId: pots[home].id, awayTeamId: pots[away].id });
        if (rec()) return true;
        pairs.pop(); seq[u].pop(); seq[v].pop();
        matched[u] = matched[v] = false; rem[u].add(v); rem[v].add(u);
      }
      return false;
    };
    if (!rec()) return null;
    out.push(...pairs);
  }
  if (seq.some(s => s[0] === s[M - 1])) return null;
  return out;
}

/* Hlavní generátor: restarty s limity kroků; vrací { pots, matches } */
function generateLeaguePhase(teams, comp, opts = {}) {
  const cfg = CFG[comp];
  const pots = buildPots(teams, comp, opts.championId ?? null);
  for (let it = 1; it <= MAX_ITER; it++) {
    try {
      const adj = drawPairs(pots, cfg, it > MAX_ITER / 2, NODE_LIMIT); // 2. polovina pokusů uvolní výjimku zemí
      if (!adj) continue;
      const o = orient(pots, adj, cfg, NODE_LIMIT);
      if (!o) continue;
      const matches = schedule(pots, o, cfg, NODE_LIMIT);
      if (matches) return { pots, matches, attempts: it };
    } catch (e) { /* překročen limit kroků → další pokus */ }
  }
  throw new Error('UEFA rozpis nenalezen v ' + MAX_ITER + ' pokusech');
}

/* =====================================================================
   ČÁST 3 – řazení tabulky (10 kritérií)
   ===================================================================== */
function sortStandings(teams, matches) {
  const R = Object.fromEntries(teams.map(t => [t.id, {
    id: t.id, name: t.name || t.n, coefficient: t.coefficient || 0, isUser: !!t.isUser,
    P: 0, W: 0, D: 0, L: 0, GF: 0, GA: 0, Pts: 0, awayGF: 0, awayW: 0, disc: 0,
    oppPts: 0, oppGD: 0, oppGF: 0
  }]));
  const played = matches.filter(m => m.res);
  played.forEach(m => {
    const [hg, ag] = m.res, h = R[m.homeTeamId], a = R[m.awayTeamId];
    h.P++; a.P++;
    h.GF += hg; h.GA += ag; a.GF += ag; a.GA += hg;
    a.awayGF += ag;
    if (hg > ag) { h.W++; h.Pts += 3; a.L++; }
    else if (hg < ag) { a.W++; a.awayW++; a.Pts += 3; h.L++; }
    else { h.D++; a.D++; h.Pts++; a.Pts++; }
    if (m.disc) { h.disc += m.disc.h; a.disc += m.disc.a; }
  });
  // kritéria 6–8: síla losu
  played.forEach(m => {
    const h = R[m.homeTeamId], a = R[m.awayTeamId];
    h.oppPts += a.Pts; h.oppGD += a.GF - a.GA; h.oppGF += a.GF;
    a.oppPts += h.Pts; a.oppGD += h.GF - h.GA; a.oppGF += h.GF;
  });
  return Object.values(R).sort((x, y) =>
    (y.Pts - x.Pts) ||                     // body
    ((y.GF - y.GA) - (x.GF - x.GA)) ||     // 1 brankový rozdíl
    (y.GF - x.GF) ||                       // 2 vstřelené góly
    (y.awayGF - x.awayGF) ||               // 3 góly venku
    (y.W - x.W) ||                         // 4 výhry
    (y.awayW - x.awayW) ||                 // 5 výhry venku
    (y.oppPts - x.oppPts) ||               // 6 síla losu (body soupeřů)
    (y.oppGD - x.oppGD) ||                 // 7 rozdíl gólů soupeřů
    (y.oppGF - x.oppGF) ||                 // 8 góly soupeřů
    (x.disc - y.disc) ||                   // 9 disciplína (méně bodů lepší)
    (y.coefficient - x.coefficient) ||     // 10 koeficient
    (x.id - y.id)                          // deterministický zbytek
  );
}

/* =====================================================================
   ČÁST 4 – play-off a pavouk (dvě kola, bez gólů venku, finále jeden zápas)
   ===================================================================== */
const STG = ['Play-off', 'Round of 16', 'Quarter-Final', 'Semi-Final', 'Final'];
// Předkolo: 15/16 vs 17/18, 13/14 vs 19/20, 11/12 vs 21/22, 9/10 vs 23/24
// Osmifinále: nasazení 1–8 proti vítězi; skupina gi odpovídá dvojici předkola
const GROUPS = [
  { seeds: [1, 2], po: [[15, 16], [17, 18]] },
  { seeds: [3, 4], po: [[13, 14], [19, 20]] },
  { seeds: [5, 6], po: [[11, 12], [21, 22]] },
  { seeds: [7, 8], po: [[9, 10], [23, 24]] }
];
const tmap = L => Object.fromEntries(L.euF.teams.map(t => [t.id, t]));

// Dvojice kola: { a, b, h:[domácí v 1. a 2. zápase], legs:[[gA,gB]], single, stage, w, res, grp }
function makeTies(K, stage, prev) {
  const ties = [];
  const tie = (a, b, h, extra = {}) => ({ a, b, h, legs: [], single: stage === 4, stage, w: null, res: null, ...extra });
  if (stage === 0) {
    GROUPS.forEach((g, gi) => {
      const seeded = g.po[0].map(p => K.byPos[p - 1]);
      const unseeded = shuffle(g.po[1].map(p => K.byPos[p - 1]));
      seeded.forEach((s, i) => ties.push(tie(s, unseeded[i], [unseeded[i], s], { grp: gi }))); // nasazený hostí odvetu
    });
  } else if (stage === 1) {
    GROUPS.forEach((g, gi) => {
      const winners = shuffle(prev.filter(t => t.grp === gi).map(t => t.w));
      g.seeds.forEach((sp, i) => {
        const s = K.byPos[sp - 1];
        ties.push(tie(s, winners[i], [winners[i], s])); // nasazený hostí odvetu
      });
    });
  } else {
    const w = shuffle(prev.map(t => t.w));
    for (let i = 0; i < w.length; i += 2) {
      const x = w[i], y = w[i + 1];
      if (stage === 4) { ties.push(tie(x, y, [x])); continue; } // finále: jeden zápas
      const hi = K.pos[x] < K.pos[y] ? x : y, lo = hi === x ? y : x;
      ties.push(tie(x, y, [lo, hi])); // vyšší nasazený hostí odvetu
    }
  }
  return ties;
}

// Rozhodnutí dvojice: agregát, prodloužení (1/3 délky), penalty
function decideTie(t, T) {
  let A = 0, B = 0;
  t.legs.forEach(([x, y]) => { A += x; B += y; });
  let et = false, pen = null;
  if (A === B) {
    et = true;
    const sa = T[t.a].str, sb = T[t.b].str;
    A += pois(0.45 * (1 + (sa - sb) / 80));
    B += pois(0.45 * (1 + (sb - sa) / 80));
    if (A === B) {
      const pa = Math.min(0.7, Math.max(0.3, 0.5 + (sa - sb) / 200));
      const aWin = Math.random() < pa, hi = 3 + rnd(3), lo = rnd(hi);
      pen = aWin ? [hi, lo] : [lo, hi];
    }
  }
  t.w = A !== B ? (A > B ? t.a : t.b) : (pen[0] > pen[1] ? t.a : t.b);
  t.res = { agg: [A, B], et, pen };
}

// Text výsledku dvojice z pohledu hráče (id 0)
function aggText(t) {
  const me = t.a === 0;
  const [x, y] = me ? t.res.agg : [t.res.agg[1], t.res.agg[0]];
  let s = 'Agg ' + x + '-' + y;
  if (t.res.et) s += ' aet';
  if (t.res.pen) { const [p, q] = me ? t.res.pen : [t.res.pen[1], t.res.pen[0]]; s += ' pen ' + p + '-' + q; }
  return s;
}

// Simulace dvojice AI týmů (všechny zápasy naráz)
function playAI(t, T) {
  const n = t.single ? 1 : 2;
  for (let i = 0; i < n; i++) {
    const h = t.h[i], w = h === t.a ? t.b : t.a;
    const hs = pois(1.3 * (1 + (T[h].str - T[w].str) / 80)), ws = pois(1.3 * (1 + (T[w].str - T[h].str) / 80));
    t.legs.push(h === t.a ? [hs, ws] : [ws, hs]);
  }
  decideTie(t, T);
}

// Otevře kolo: AI dvojice dohraje hned, dvojici hráče nechá čekat (K.pt)
function openStage(L, K, stage, T) {
  K.stage = stage; K.pt = null;
  K.ties = makeTies(K, stage, K.ties || []);
  K.ties.forEach(t => { if (t.a === 0 || t.b === 0) K.pt = t; else playAI(t, T); });
  K.at1 = L.round + 2; K.at2 = L.round + 6; // časování zápasů
}

// Po konci ligové fáze. Vrací { done } nebo { msg }
function startKO(L, tbl) {
  const T = tmap(L);
  const K = L.euKO = { stage: -1, ties: null, pt: null, done: false, at1: 0, at2: 0, pos: {}, byPos: [] };
  tbl.forEach((r, i) => { K.pos[r.id] = i + 1; K.byPos[i] = r.id; });
  const rank = K.pos[0];
  if (rank > 24) { K.done = true; return { done: true }; }
  if (rank <= 8) {
    // přímé postupy: nejdřív dohrát předkolo (AI), pak osmifinále s hráčem
    openStage(L, K, 0, T);
    openStage(L, K, 1, T);
    return { msg: 'Round of 16 next.' };
  }
  openStage(L, K, 0, T);
  return { msg: 'Play-off next.' };
}

// Zápas hráče v pavouku (null, pokud není na řadě)
function koFix(L) {
  const K = L.euKO;
  if (!K || K.done || !K.pt) return null;
  const t = K.pt, leg = t.legs.length;
  if (L.round < (leg === 0 ? K.at1 : K.at2)) return null;
  const T = tmap(L), oppId = t.a === 0 ? t.b : t.a, home = t.h[leg] === 0;
  return {
    ty: 'eur', ko: 1, st: 'ko', leg: leg + 1, o: T[oppId],
    lb: EUN[L.eu || 1] + ' ' + STG[t.stage] + (t.single ? '' : ' ' + (leg + 1) + '/2') + (home ? ' (H)' : ' (A)')
  };
}

// Zápis zápasu hráče v pavouku; vrací { title, body, champ? }
function koRecord(L, gf, ga) {
  const K = L.euKO, T = tmap(L), t = K.pt;
  const leg = t.legs.length, homeId = t.h[leg], ph = homeId === 0;
  const gH = ph ? gf : ga, gAw = ph ? ga : gf;
  t.legs.push(homeId === t.a ? [gH, gAw] : [gAw, gH]);
  if (t.legs.length < (t.single ? 1 : 2)) return { title: 'First leg ' + gf + '-' + ga, body: 'Second leg to come.' };
  decideTie(t, T);
  K.pt = null;
  const txt = aggText(t);
  if (t.w !== 0) { K.done = true; return { title: 'Eliminated', body: txt }; }
  if (t.stage === 4) { K.done = true; return { title: '🌟 ' + EUN[L.eu || 1].toUpperCase() + ' WINNERS!', body: txt, champ: true }; }
  openStage(L, K, t.stage + 1, T);
  return { title: 'Through!', body: txt + ' Next: ' + STG[t.stage + 1] };
}

/* =====================================================================
   HERNÍ NAPOJENÍ (pouze evropské soutěže)
   ===================================================================== */
const COMP = ['UCL', 'UEL', 'UECL'];

// 36 týmů: hráčův klub je vždy id 0, pak tier-1 kluby zemí podle BASE_UEFA
function gameTeams(P) {
  const list = [], seen = new Set();
  const add = (name, c, coef) => {
    if (list.length >= 36 || seen.has(name)) return;
    seen.add(name);
    list.push({ id: list.length, n: name, country: c, coefficient: coef,
                str: Math.round(Math.min(92, Math.max(50, 40 + coef * 0.45))) });
  };
  const cp = (window.BASE_UEFA.find(u => window.CT_CODE.indexOf(u.code) === P.club.c) || { pts: 20 }).pts;
  add(P.club.n, P.club.c, cp);
  for (let rank = 0; rank < 6 && list.length < 36; rank++) {
    window.BASE_UEFA.forEach(u => {
      const c = window.CT_CODE.indexOf(u.code);
      const names = (RC[c + '-1'] || '').split(',').filter(Boolean);
      if (names[rank]) add(names[rank], c, u.pts - rank * 0.5);
    });
  }
  return list;
}

// Vytvoří rozpis sezóny; hráčovy zápasy jsou v L.euF.list v pořadí kol
function initSeason(L, P) {
  const comp = COMP[(L.eu || 1) - 1];
  const teams = gameTeams(P);
  const g = generateLeaguePhase(teams, comp);
  const byId = Object.fromEntries(teams.map(t => [t.id, t]));
  const list = g.matches
    .map((m, mi) => ({ m, mi }))
    .filter(x => x.m.homeTeamId === 0 || x.m.awayTeamId === 0)
    .sort((a, b) => a.m.matchday - b.m.matchday)
    .map(({ m, mi }) => {
      const home = m.homeTeamId === 0;
      return { matchday: m.matchday, mi, home, opp: byId[home ? m.awayTeamId : m.homeTeamId] };
    });
  L.euF = { comp, teams, matches: g.matches.map(m => ({ ...m, res: null })), list };
  return L.euF;
}

// Zápis výsledku hráče (gf/ga z pohledu hráče)
function record(L, idx, gf, ga) {
  const F = L.euF, e = F && F.list[idx];
  if (!e) return;
  F.matches[e.mi].res = e.home ? [gf, ga] : [ga, gf];
}

// Konec ligové fáze: dosimulovat zbylé zápasy a karty, vrátit seřazenou tabulku
function finish(L) {
  const F = L.euF;
  if (!F) return [];
  const T = Object.fromEntries(F.teams.map(t => [t.id, t]));
  const dr = () => pois(1.6) + (Math.random() < 0.04 ? 3 : 0); // simulace karet (žlutá 1 b., červená 3 b.)
  F.matches.forEach(m => {
    if (!m.res) {
      const h = T[m.homeTeamId], a = T[m.awayTeamId];
      m.res = [pois(1.3 * (1 + (h.str - a.str) / 80)), pois(1.3 * (1 + (a.str - h.str) / 80))];
    }
    if (!m.disc) m.disc = { h: dr(), a: dr() };
  });
  return sortStandings(F.teams.map(t => ({ ...t, isUser: t.id === 0 })), F.matches);
}

window.UEFA_LP = {
  buildPots, generateLeaguePhase, gameTeams, initSeason, record, finish,
  sortStandings, startKO, koFix, koRecord
};
})();
