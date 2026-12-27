/* Pitch Rise – Legendární status klubu (odznak + trvalý bonus důvěry) */
(() => {
  'use strict';

  const NEED = 8;                 // sezón u jednoho klubu
  const KEY = () => 'pr_legend_' + (window.PR && PR.AS != null ? PR.AS : -1);
  const T = {
    en: { legend: 'CLUB LEGEND', sub: 'Legend of' },
    cs: { legend: 'LEGENDA KLUBU', sub: 'Legenda klubu' }
  };
  const lang = () => (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  const tx = k => (window.PR_LT ? PR_LT(k) : (T[lang()] || T.en)[k]);

  // Je hráč legendou? (podmínka se kontroluje z P, ne ukládá se trvale)
  function isLegend(P) {
    return !!P && (P.yrs || 0) >= NEED && (P.cap || 0) === 1;
  }

  // Jednorázové ocenění: uloží klub, u kterého status vznikl
  function check() {
    const P = window.PR && PR.P;
    if (!P || !isLegend(P)) return;
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY()) || 'null'); } catch (e) {}
    if (saved && saved.club === P.club.n) return;   // už uděleno pro tento klub
    try { localStorage.setItem(KEY(), JSON.stringify({ club: P.club.n, season: P.season })); } catch (e) {}
    if (window.PR_JUICE) window.PR_JUICE.floatText('🏛 ' + tx('legend') + ': ' + P.club.n, '#ffd23f');
    if (window.PR_ACH && PR_ACH.check) PR_ACH.check();
  }

  // Trvalý bonus důvěry trenéra: zvýší důvěru při každém konci zápasu
  function trustBoost() {
    const P = window.PR && PR.P;
    if (!P || !isLegend(P)) return 0;
    return 1;
  }

  // Odznak u jména v hubu (značka u titulu)
  function badge() {
    const P = window.PR && PR.P;
    return isLegend(P) ? ' 🏛' : '';
  }

  // Ztráta statusu při přestupu: klub se změní, uložený záznam nesedí → status zanikne
  window.PR_LEGEND = { check, badge, trustBoost, isLegend };

  document.addEventListener('pr:screen', e => {
    if (e.detail === 'hub' || e.detail === 'table') setTimeout(check, 50);
  });
})();
