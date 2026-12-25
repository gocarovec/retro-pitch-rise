/* Pitch Rise – Přepínač grafického stylu (Klasické retro / Moderní tmavý neon) */
(() => {
  'use strict';

  const STORAGE_KEY = 'pr_theme_mode';
  let mode = localStorage.getItem(STORAGE_KEY) === 'modern' ? 'modern' : 'classic';

  const TXT = {
    en: { sec: 'Graphics Style', classic: 'Classic Retro', modern: 'Modern Dark' },
    cs: { sec: 'Styl grafiky', classic: 'Klasické retro', modern: 'Moderní tmavý' },
    sk: { sec: 'Štýl grafiky', classic: 'Klasické retro', modern: 'Moderný tmavý' },
    de: { sec: 'Grafikstil', classic: 'Klassisch Retro', modern: 'Modern Dunkel' },
    fr: { sec: 'Style graphique', classic: 'Rétro classique', modern: 'Moderne sombre' },
    es: { sec: 'Estilo gráfico', classic: 'Retro clásico', modern: 'Moderno oscuro' },
    pt: { sec: 'Estilo gráfico', classic: 'Retrô clássico', modern: 'Moderno escuro' },
    uk: { sec: 'Стиль графіки', classic: 'Класичне ретро', modern: 'Сучасний темний' },
    pl: { sec: 'Styl grafiki', classic: 'Klasyczne retro', modern: 'Nowoczesny ciemny' },
    bg: { sec: 'Стил на графиката', classic: 'Класическо ретро', modern: 'Модерен тъмен' },
    it: { sec: 'Stile grafico', classic: 'Retrò classico', modern: 'Moderno scuro' },
    vi: { sec: 'Phong cách đồ họa', classic: 'Cổ điển', modern: 'Hiện đại tối' },
    sv: { sec: 'Grafikstil', classic: 'Klassisk retro', modern: 'Modern mörk' },
    no: { sec: 'Grafikkstil', classic: 'Klassisk retro', modern: 'Moderne mørk' }
  };

  function getLang() {
    let l = (document.documentElement.lang || navigator.language || 'en').slice(0, 2).toLowerCase();
    if (l === 'nb' || l === 'nn') l = 'no';
    return TXT[l] ? l : 'en';
  }

  // Moderní vektorové logo PR | PITCH RISE
  const LOGO_SVG = `
    <svg viewBox="0 0 210 44" style="height:28px;width:auto;display:block;" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="prGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#00E676"/>
          <stop offset="100%" stop-color="#00B0FF"/>
        </linearGradient>
      </defs>
      <rect x="2" y="4" width="36" height="36" rx="9" fill="#061610" stroke="url(#prGrad)" stroke-width="2.5"/>
      <text x="20" y="28" text-anchor="middle" fill="#00E676" font-family="'Turret Road',sans-serif" font-weight="800" font-size="16" letter-spacing="1">PR</text>
      <line x1="48" y1="10" x2="48" y2="34" stroke="rgba(0,230,118,0.4)" stroke-width="2"/>
      <text x="58" y="24" fill="#FFFFFF" font-family="'Turret Road',sans-serif" font-weight="800" font-size="17" letter-spacing="1.5">PITCH RISE</text>
      <text x="58" y="36" fill="#00E676" font-family="'Turret Road',sans-serif" font-weight="700" font-size="9" letter-spacing="2.2">CAREER</text>
    </svg>
  `;

  function injectStyles() {
    if (document.getElementById('pr_modern_css')) return;

    if (!document.getElementById('pr_futuristic_fonts')) {
      const link = document.createElement('link');
      link.id = 'pr_futuristic_fonts';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Turret+Road:wght@400;500;700;800&display=swap';
      document.head.appendChild(link);
    }

    const style = document.createElement('style');
    style.id = 'pr_modern_css';
    style.textContent = `
      /* === FUTURISTIC DARK NEON THEME (Green + Electric Blue) === */
      body.theme-modern,
      body.theme-modern *,
      body.theme-modern button,
      body.theme-modern input,
      body.theme-modern select,
      body.theme-modern h1,
      body.theme-modern h2,
      body.theme-modern h3 {
        font-family: 'Turret Road', 'Segoe UI', Roboto, Arial, sans-serif !important;
      }

      body.theme-modern {
        background: radial-gradient(circle at 50% 0%, #09261b 0%, #030a08 65%, #010404 100%) !important;
        color: #f0fdf4 !important;
      }

      body.theme-modern #app {
        background: linear-gradient(180deg, rgba(6, 22, 16, 0.94) 0%, rgba(3, 12, 10, 0.98) 100%) !important;
        border-color: rgba(0, 230, 118, 0.25) !important;
        box-shadow: 0 0 40px rgba(0, 230, 118, 0.12), 0 0 80px rgba(0, 176, 255, 0.08) !important;
      }

      body.theme-modern .card {
        background: rgba(8, 28, 22, 0.85) !important;
        border: 1px solid rgba(0, 230, 118, 0.28) !important;
        border-radius: 14px !important;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45) !important;
      }

      /* Primární akce (HRÁT HRU) – futuristická zelená */
      body.theme-modern #ld_play_btn {
        background: linear-gradient(90deg, #00C853 0%, #00E676 100%) !important;
        color: #04150B !important;
        border: none !important;
        box-shadow: 0 6px 22px rgba(0, 230, 118, 0.42) !important;
        font-weight: 800 !important;
      }

      /* Všechna původně žlutá tlačítka -> futuristická elektrická modrá */
      body.theme-modern button[style*="#ffd23f"],
      body.theme-modern button[style*="ffd23f"],
      body.theme-modern button[style*="255, 210, 63"],
      body.theme-modern button.pr-blue-btn,
      body.theme-modern .btn-primary,
      body.theme-modern .gold,
      body.theme-modern .pri {
        background: linear-gradient(90deg, #0077FF 0%, #00C6FF 100%) !important;
        color: #04101C !important;
        border: none !important;
        box-shadow: 0 6px 20px rgba(0, 176, 255, 0.38) !important;
        font-weight: 800 !important;
      }

      /* Nadpisy a texty, které byly žluté -> neonově zelená / modrá */
      body.theme-modern #modal h2,
      body.theme-modern #modal h3,
      body.theme-modern #match h3,
      body.theme-modern .pr-gold-text {
        color: #00E676 !important;
      }

      /* Časová lišta v zápase a ostatní žluté progress bary -> neonový přechod */
      body.theme-modern .pr-neon-bar {
        background: linear-gradient(90deg, #00E676 0%, #00B0FF 100%) !important;
        box-shadow: 0 0 12px rgba(0, 230, 118, 0.45) !important;
      }

      /* Zelená tlačítka (např. Spustit tutoriál a neaktivní záložky) -> moderní tmavě zelený neon */
      body.theme-modern .pr-green-btn {
        background: rgba(0, 230, 118, 0.16) !important;
        border: 1px solid rgba(0, 230, 118, 0.5) !important;
        color: #f0fdf4 !important;
        box-shadow: none !important;
      }
    `;
    document.head.appendChild(style);
  }

  function syncLogos() {
    const app = document.getElementById('app');
    if (!app) return;

    const h1 = app.querySelector('h1');
    if (h1) {
      if (!h1.dataset.origHtml) h1.dataset.origHtml = h1.innerHTML;
      if (mode === 'modern') {
        if (!h1.querySelector('svg')) h1.innerHTML = LOGO_SVG;
      } else {
        if (h1.innerHTML !== h1.dataset.origHtml) h1.innerHTML = h1.dataset.origHtml;
      }
    }

    const ldTitle = document.getElementById('ld_title');
    if (ldTitle) {
      if (!ldTitle.dataset.origText) ldTitle.dataset.origText = ldTitle.textContent;
      if (mode === 'modern') {
        if (!ldTitle.querySelector('svg')) {
          ldTitle.innerHTML = `<div style="display:flex;justify-content:center;">${LOGO_SVG}</div>`;
        }
      } else {
        if (ldTitle.textContent !== ldTitle.dataset.origText) ldTitle.textContent = ldTitle.dataset.origText;
      }
    }
  }

  // Najde i tlačítka, která jsou žlutá přes CSS třídu, a označí je pro modrý futuristický styl
  function recolorYellowButtons() {
    if (mode !== 'modern') return;
    document.querySelectorAll('button').forEach(btn => {
      if (btn.id === 'ld_play_btn' || btn.classList.contains('pr-blue-btn')) return;
      const bg = getComputedStyle(btn).backgroundColor;
      const m = bg.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
      if (m) {
        const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]);
        // Žlutá / zlatá tlačítka (včetně aktivní záložky v Průvodci hrou) -> modrá
        if (r > 180 && g > 140 && b < 110) {
          btn.classList.add('pr-blue-btn');
          btn.classList.remove('pr-green-btn');
        }
        // Stará matná zelená tlačítka (např. Spustit tutoriál, záložky v Průvodci) -> moderní neonová
        else if (r < 90 && g > 110 && g < 190 && b < 120) {
          btn.classList.add('pr-green-btn');
        }
      }
    });

    // Přebarví žluté texty a žluté progress bary (např. čas v zápase, nadpis klíčového momentu, podnadpis v Průvodci)
    document.querySelectorAll('#match div, #match span, #match h3, #modal div, #modal span, #modal h2, #modal h3').forEach(el => {
      const cs = getComputedStyle(el);
      const bm = cs.backgroundColor.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
      if (bm && Number(bm[1]) > 180 && Number(bm[2]) > 140 && Number(bm[3]) < 110 && el.clientHeight > 0 && el.clientHeight <= 24) {
        el.classList.add('pr-neon-bar');
      }
      const cm = cs.color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
      if (cm && Number(cm[1]) > 180 && Number(cm[2]) > 140 && Number(cm[3]) < 110) {
        el.classList.add('pr-gold-text');
      }
    });
  }

  function applyTheme(newMode) {
    mode = newMode === 'modern' ? 'modern' : 'classic';
    localStorage.setItem(STORAGE_KEY, mode);
    document.body.classList.toggle('theme-modern', mode === 'modern');
    if (mode === 'classic') {
      document.querySelectorAll('.pr-blue-btn,.pr-green-btn,.pr-neon-bar,.pr-gold-text').forEach(b => {
        b.classList.remove('pr-blue-btn', 'pr-green-btn', 'pr-neon-bar', 'pr-gold-text');
      });
    } else {
      recolorYellowButtons();
    }
    syncLogos();
  }

  function injectSettingsUI() {
    const modal = document.getElementById('modal');
    if (!modal || modal.classList.contains('hidden')) return;
    const card = modal.querySelector('.card');
    if (!card || document.getElementById('pr_theme_box')) return;

    const isSettings = card.innerHTML.includes('setLang') || card.innerHTML.includes('resetSave') || card.querySelector('#msc_vol');
    if (!isSettings) return;

    const t = TXT[getLang()];
    const box = document.createElement('div');
    box.id = 'pr_theme_box';
    box.style.cssText = 'margin:10px 0;padding:10px;border-radius:10px;background:rgba(0,0,0,0.28);border:1px solid rgba(255,255,255,0.16);';
    box.innerHTML = `
      <div style="font-size:12px;font-weight:700;margin-bottom:8px;opacity:0.9;">🎨 ${t.sec}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
        <button id="pr_btn_classic" type="button" style="min-height:40px;font-size:12px;font-weight:800;border-radius:8px;cursor:pointer;border:2px solid ${mode === 'classic' ? '#ffd23f' : 'transparent'};background:${mode === 'classic' ? 'rgba(255,210,63,0.22)' : 'rgba(255,255,255,0.08)'};color:#fff;">🟩 ${t.classic}</button>
        <button id="pr_btn_modern" type="button" style="min-height:40px;font-size:12px;font-weight:800;border-radius:8px;cursor:pointer;border:2px solid ${mode === 'modern' ? '#00E676' : 'transparent'};background:${mode === 'modern' ? 'rgba(0,230,118,0.22)' : 'rgba(255,255,255,0.08)'};color:#fff;">✨ ${t.modern}</button>
      </div>
    `;

    const bs = card.querySelectorAll(':scope > button');
    card.insertBefore(box, bs[bs.length - 1] || null);

    document.getElementById('pr_btn_classic').onclick = () => {
      applyTheme('classic');
      document.getElementById('pr_btn_classic').style.borderColor = '#ffd23f';
      document.getElementById('pr_btn_classic').style.background = 'rgba(255,210,63,0.22)';
      document.getElementById('pr_btn_modern').style.borderColor = 'transparent';
      document.getElementById('pr_btn_modern').style.background = 'rgba(255,255,255,0.08)';
    };
    document.getElementById('pr_btn_modern').onclick = () => {
      applyTheme('modern');
      document.getElementById('pr_btn_modern').style.borderColor = '#00E676';
      document.getElementById('pr_btn_modern').style.background = 'rgba(0,230,118,0.22)';
      document.getElementById('pr_btn_classic').style.borderColor = 'transparent';
      document.getElementById('pr_btn_classic').style.background = 'rgba(255,255,255,0.08)';
    };
  }

  function init() {
    injectStyles();
    applyTheme(mode);

    const modalEl = document.getElementById('modal');
    if (modalEl) {
      new MutationObserver(() => {
        injectSettingsUI();
        if (mode === 'modern') recolorYellowButtons();
      }).observe(modalEl, { attributes: true, attributeFilter: ['class'], childList: true, subtree: true });
    }

    const appEl = document.getElementById('app');
    if (appEl) {
      new MutationObserver(() => {
        if (mode === 'modern') {
          syncLogos();
          recolorYellowButtons();
        }
      }).observe(appEl, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();