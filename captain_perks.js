/* Pitch Rise – Kapitánské perky (jednorázová volba po sezóně) */
(() => {
  'use strict';

  const PERKS = [
    { id: 'xp',     ic: '⭐', en: '+15% XP',            cs: '+15 % XP' },
    { id: 'fame',   ic: '📣', en: '+20% Fame',          cs: '+20 % slávy' },
    { id: 'offers', ic: '📨', en: '+1 transfer offer',  cs: '+1 nabídka přestupu' },
    { id: 'mood',   ic: '😊', en: '+5 Mood each season', cs: '+5 nálady každou sezónu' }
  ];
  const lang = () => (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  const label = p => p[lang()] || p.en;

  // Čtení perku pro hru: window.PR_CAP.get('xp') → 1.15 atd.
  const MULT = { xp: 1.15, fame: 1.2 };
  window.PR_CAP = {
    mult: id => (window.PR && PR.P && PR.P.capPerk === id) ? (MULT[id] || 1) : 1,
    has:  id => !!(window.PR && PR.P && PR.P.capPerk === id)
  };

  // Otevře výběr, pokud je hráč kapitán a ještě nevybral perk pro tuhle sezónu
  function offer() {
    const P = window.PR && PR.P;
    if (!P || !P.cap) return;
    if (P.capPickSeason === P.season) return;   // už vybráno pro tuto sezónu
    let ov = document.getElementById('cap_overlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'cap_overlay';
      ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:10002;display:flex;align-items:center;justify-content:center;padding:12px';
      document.body.appendChild(ov);
    }
    const isCs = lang() === 'cs';
    ov.innerHTML = `<div class="card" style="width:100%;max-width:380px;background:#0a2416;border:2px solid #ffd23f">
      <h2>${isCs ? '© KAPITÁNSKÝ PERK' : '© CAPTAIN PERK'}</h2>
      ${PERKS.map(p => `<button onclick="PR_CAP_PICK('${p.id}')">${p.ic} ${label(p)}</button>`).join('')}
    </div>`;
    ov.style.display = 'flex';
  }

  window.PR_CAP_PICK = id => {
    const P = PR.P;
    P.capPerk = id;
    P.capPickSeason = P.season;
    if (id === 'mood') P.mood = Math.min(100, (P.mood || 50) + 5);
    if (id === 'offers') P.bonusOffer = 1;
    const ov = document.getElementById('cap_overlay');
    if (ov) ov.style.display = 'none';
    if (window.PR_JUICE) window.PR_JUICE.floatText('© ' + label(PERKS.find(p => p.id === id)), '#ffd23f');
    if (typeof save === 'function') save();
  };

  window.PR_CAP = Object.assign(window.PR_CAP, { offer });

  // Nabídka se ukáže při návratu do hubu po konci sezóny
  document.addEventListener('pr:screen', e => {
    if (e.detail === 'season') setTimeout(offer, 50);
  });
})();
