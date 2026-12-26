/* Pitch Rise – "juice": dynamické komentáře a zpomalení u gólů */
(() => {
  'use strict';

  const C = {
    goal: ['Krásný gól!', 'Síť to zachytila!', 'Nemá šanci!', 'Přesně k tyči!'],
    miss: ['Těsně vedle!', 'Obrovská šance!', 'Brankář zachránil!'],
    conceded: ['Obrana selhala.', 'Chyba stojí gól.', 'Soupeř trestá.']
  };
  const pick = a => a[Math.floor(Math.random() * a.length)];

  // Zpomalení: zabalí window.requestAnimationFrame pro krátkou dobu po gólu
  let slowUntil = 0;
  const realRAF = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = cb => realRAF(t => {
    if (performance.now() < slowUntil) return realRAF(cb); // přeskočí frame = zpomalení
    cb(t);
  });

  function slowMo(ms = 700) { slowUntil = performance.now() + ms; }

  // Plovoucí komentář nad hřištěm
  function floatText(txt, color = '#ffd23f') {
    const cv = document.getElementById('cv');
    const host = cv && cv.parentElement;
    if (!host) return;
    const el = document.createElement('div');
    el.textContent = txt;
    el.style.cssText = `position:absolute;left:50%;top:35%;transform:translate(-50%,0);font:bold 14px ui-monospace,monospace;color:${color};text-shadow:2px 2px #000;pointer-events:none;transition:all .9s;opacity:1;z-index:5;white-space:nowrap`;
    host.style.position = host.style.position || 'relative';
    host.appendChild(el);
    requestAnimationFrame(() => { el.style.top = '15%'; el.style.opacity = '0'; });
    setTimeout(() => el.remove(), 950);
  }

  // Háček na existující herní fx(): hra volá fx('goal') / fx('bad') / fx('save')
  const origFx = window.fx;
  if (typeof origFx === 'function') {
    window.fx = function (k) {
      origFx.apply(this, arguments);
      if (k === 'goal') { slowMo(700); floatText(pick(C.goal)); }
      else if (k === 'bad') { floatText(pick(C.conceded), '#ff8a80'); }
      else if (k === 'save') { floatText(pick(C.miss), '#69f0ae'); }
    };
  }

  // Export pro případné další moduly
  window.PR_JUICE = { floatText, slowMo };
})();
