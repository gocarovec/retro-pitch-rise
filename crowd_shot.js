/* Pitch Rise – Intenzita publika + Finesse vs. Power u střel (FWD) */
(() => {
  'use strict';

  const getG = () => (window.PR_G ? PR_G() : null);

  // ---------- Publikum ----------
  function roar(level) {
    if (typeof mute !== 'undefined' && mute) return;
    if (typeof ac !== 'function' || !ac()) return;
    try {
      noise(0.6 + level * 0.5, Math.min(0.3, 0.05 + level * 0.08), 1200 + level * 300);
    } catch (e) {}
  }

  const origFx = window.fx;
  if (typeof origFx === 'function') {
    window.fx = function (k) {
      origFx.apply(this, arguments);
      const G = getG();
      if (!G) return;
      if (k === 'goal') roar(G.me > G.op ? 3 : 2);
      else if (k === 'save') roar(2);
    };
  }

  // ---------- Finesse vs. Power ----------
  const SHOT = /Finish|Strike|Header|Shooting/i;
  const isShot = (tp, pos) => pos === 'FWD' && SHOT.test(tp.ti);

  // Vrací HTML tlačítek pro moment; volá se z startMoment()
  window.PR_SHOT_UI = (tp, pos) => isShot(tp, pos)
    ? `<button data-l="1" data-f="power">POWER</button><button data-l="1" data-f="finesse">FINESSE</button>`
    : null;

  // Zvolený styl z tlačítka; volá se z listeneru #ctl
  window.PR_SHOT_PICK = (btn) => {
    if (!window.M) return;
    M.style = btn.dataset.f || null;
  };

  // Úprava vyhodnocení časové mini-hry: šířka zóny a přesnost podle stylu
  window.PR_SHOT_RESULT = (M, t) => {
    const f = M.style;
    const wm = f === 'power' ? 1.5 : f === 'finesse' ? 0.6 : 1;
    const w = M.w * wm;
    const d = Math.abs(0.5 + 0.5 * Math.sin(t * 3.4) - M.c);
    let r = d < w / 6 ? 2 : d < w / 2 ? 1 : 0;
    if (f === 'power' && r === 2 && Math.random() < 0.2) r = 1;   // síla ubírá přesnost
    if (f === 'finesse' && r === 1 && Math.random() < 0.25) r = 2; // finesse zpřesní dobrý zásah
    return r;
  };
})();
