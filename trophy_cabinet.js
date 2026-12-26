/* Pitch Rise – Síň trofejí v menu slotů (souhrn všech slotů + řádek u každého slotu) */
(() => {
  'use strict';

  const TITLE = { en: 'TROPHY CABINET (ALL SAVES)', cs: 'SÍŇ TROFEJÍ (VŠECHNY SLOTY)' };
  const K = [['lg','🏆'],['cup','🥇'],['lc','🥈'],['sc','🛡️'],['cl','⭐'],['el','🟠'],['ecl','🟢'],
             ['wc','🌍'],['co','🌐'],['nl','🔷'],['fin','⚔️'],['poty','🎖️'],['bd','🏅'],['usc','🇪🇺']];

  // Stejná logika jako cnt() v index.html (historie + čítače v P.tr)
  function count(P, k) {
    if (!P) return 0;
    const th = (P.th || []).filter(x => x.k === k).length;
    const tr = P.tr || {};
    let o = { lg: tr.lg, cup: tr.cup, lc: tr.lc, sc: tr.sc, wc: tr.wc, co: tr.co, nl: tr.nl,
              fin: tr.fin, poty: tr.poty, bd: tr.bd }[k] || 0;
    if (k === 'cl' && !(P.th || []).some(x => x.k === 'el' || x.k === 'ecl')) o = tr.eu || 0;
    return Math.max(th, o);
  }

  const lang = () => (document.documentElement.lang || 'en').slice(0, 2);
  const L = () => TITLE[lang()] || TITLE.en;

  function render() {
    const host = document.getElementById('slots');
    if (!host || host.classList.contains('hidden') || document.getElementById('trophy_cab')) return;
    if (typeof slots !== 'function') return;

    const data = slots();
    const cards = [...host.querySelectorAll(':scope > .card')];
    const slotCards = cards.slice(1); // cards[0] = hlavička "CAREER SLOTS"

    // Řádek trofejí pod každý slot
    slotCards.forEach((card, i) => {
      const P = data[i] && data[i].P;
      if (!P) return;
      const parts = K.map(([k, e]) => [e, count(P, k)]).filter(x => x[1] > 0);
      const row = document.createElement('div');
      row.className = 'trophy_row';
      row.style.cssText = 'margin-top:6px;font-size:13px;line-height:1.6';
      row.innerHTML = parts.length
        ? parts.map(([e, n]) => `<span style="margin-right:8px;white-space:nowrap">${e} ${n}</span>`).join('')
        : '<small>—</small>';
      card.appendChild(row);
    });

    // Souhrnná vitrína napříč všemi sloty
    const tot = K.map(([k, e]) => [e, data.reduce((s, x) => s + count(x && x.P, k), 0)]);
    const cab = document.createElement('div');
    cab.id = 'trophy_cab';
    cab.className = 'card';
    cab.innerHTML = `<h2>${L()}</h2><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;text-align:center">` +
      tot.map(([e, n]) => `<div style="opacity:${n ? 1 : .3}"><div style="font-size:22px">${e}</div><b>${n}</b></div>`).join('') +
      `</div>`;
    host.firstElementChild.after(cab);
  }

  document.addEventListener('pr:screen', e => {
    if (e.detail === 'slots') requestAnimationFrame(render);
  });
})();
