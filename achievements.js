/* Pitch Rise – Odznaky (achievementy) čtené z P, bez zásahu do herní logiky */
(() => {
  'use strict';

  // [id, ikona, podmínka(P), název: en | cs]
  const A = [
    ['first_goal', '⚽', P => (P.g || 0) >= 1,            'First goal | První gól'],
    ['hat_50',     '🎯', P => (P.g || 0) >= 50,          '50 goals | 50 gólů'],
    ['app_100',    '👟', P => (P.ap || 0) >= 100,        '100 appearances | 100 zápasů'],
    ['cap_captain','©',  P => !!P.cap,                   'Club captain | Kapitán klubu'],
    ['nat_call',   '🇪🇺', P => !!P.nt,                    'National call-up | Nominace do reprezentace'],
    ['league_1',   '🏆', P => (P.tr && P.tr.lg) >= 1,    'League champion | Mistr ligy'],
    ['cup_1',      '🥇', P => (P.tr && P.tr.cup) >= 1,   'Cup winner | Vítěz poháru'],
    ['wc_1',       '🌍', P => (P.tr && P.tr.wc) >= 1,    'World champion | Mistr světa'],
    ['bd_1',       '🏅', P => (P.tr && P.tr.bd) >= 1,    'Ballon d’Or | Zlatý míč'],
    ['iron_man',   '💪', P => (P.ap || 0) >= 30 && (P.inj || 0) === 0 && (P.yrs || 0) >= 3, 'Iron man | Železný muž'],
    ['legend_10',  '📜', P => (P.yrs || 0) >= 10,        '10 seasons | 10 sezón'],
  ];

  // Uložení odemčených odznaků (per save slot, aby se nemíchaly kariéry)
  const key = () => 'pr_ach_' + (window.PR && PR.AS != null ? PR.AS : -1);
  const load = () => { try { return JSON.parse(localStorage.getItem(key()) || '[]'); } catch (e) { return []; } };
  const save = a => { try { localStorage.setItem(key(), JSON.stringify(a)); } catch (e) {} };

  // Kontrola: volá se při konci zápasu i sezóny
  function check() {
    const P = window.PR && PR.P;
    if (!P) return;
    const got = load();
    const fresh = A.filter(([id, , test]) => !got.includes(id) && test(P)).map(x => x[0]);
    if (!fresh.length) return;
    save(got.concat(fresh));
    const names = A.filter(x => fresh.includes(x[0])).map(x => x[1] + ' ' + (window.PR_AT ? PR_AT(x[0]) : x[3].split(' | ')[0]));
    if (window.PR_JUICE) window.PR_JUICE.floatText('🏅 ' + names.join(' · '), '#69f0ae');
  }

  // Vitrína: otevře se z tlačítka v menu kariéry
  function show() {
    const got = load();
    const html = A.map(([id, ic, , nm]) =>
      `<div style="opacity:${got.includes(id) ? 1 : .3};margin:4px 0"><span style="font-size:18px">${ic}</span> ${nm}</div>`
    ).join('');
    let ov = document.getElementById('ach_overlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'ach_overlay';
      ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.8);z-index:10001;display:flex;align-items:center;justify-content:center;padding:12px';
      ov.onclick = e => { if (e.target === ov) ov.style.display = 'none'; };
      document.body.appendChild(ov);
    }
    ov.innerHTML = `<div class="card" style="width:100%;max-width:400px;max-height:85vh;overflow:auto;background:#0a2416;border:2px solid #ffd23f">
      <h2>ODZNAKY / BADGES</h2>${html}
      <button onclick="this.closest('#ach_overlay').style.display='none'">CLOSE</button></div>`;
    ov.style.display = 'flex';
  }

  window.PR_ACH = { check, show };

  // Automatická kontrola po každém konci zápasu (hra volá commit())
  const origCommit = window.commit;
  if (typeof origCommit === 'function') {
    window.commit = function () { const r = origCommit.apply(this, arguments); setTimeout(check, 0); return r; };
  }
})();
