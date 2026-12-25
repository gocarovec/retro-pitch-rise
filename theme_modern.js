/* Pitch Rise – Přepínač grafického stylu (Classic Retro vs. Futuristic Dark Neon + Zekton Font) */
(() => {
  'use strict';

  const STORAGE_KEY = 'pr_theme_mode'; // 'classic' | 'modern'
  let mode = localStorage.getItem(STORAGE_KEY) || 'classic';

  const TXT = {
    en: { theme: 'Visual Style', classic: 'Classic Retro', modern: 'Futuristic Dark', sub: 'FUTURISTIC FOOTBALL CAREER' },
    cs: { theme: 'Styl grafiky', classic: 'Klasické retro', modern: 'Futuristický tmavý', sub: 'FUTURISTICKÁ FOTBALOVÁ KARIÉRA' },
    sk: { theme: 'Štýl grafiky', classic: 'Klasické retro', modern: 'Futuristický tmavý', sub: 'FUTURISTICKÁ FUTBALOVÁ KARIÉRA' },
    de: { theme: 'Grafikstil', classic: 'Klassik Retro', modern: 'Futuristisch Dunkel', sub: 'FUTURISTISCHE FUSSBALLKARRIERE' },
    fr: { theme: 'Style visuel', classic: 'Rétro classique', modern: 'Futuriste Sombre', sub: 'CARRIÈRE DE FOOTBALL FUTURISTE' },
    es: { theme: 'Estilo visual', classic: 'Retro clásico', modern: 'Futurista Oscuro', sub: 'CARRERA DE FÚTBOL FUTURISTA' },
    pt: { theme: 'Estilo visual', classic: 'Retrô clássico', modern: 'Futurista Escuro', sub: 'CARREIRA DE FUTEBOL FUTURISTA' },
    uk: { theme: 'Стиль графіки', classic: 'Класичне ретро', modern: 'Футуристичний темний', sub: 'ФУТУРИСТИЧНА ФУТБОЛЬНА КАР’ЄРА' },
    pl: { theme: 'Styl grafiki', classic: 'Klasyczne retro', modern: 'Futurystyczny ciemny', sub: 'FUTURYSTYCZNA KARIERA PIŁKARSKA' },
    bg: { theme: 'Стил на графиката', classic: 'Класическо ретро', modern: 'Футуристичен тъмен', sub: 'ФУТУРИСТИЧНА ФУТБОЛНА КАРИЕРА' },
    it: { theme: 'Stile grafico', classic: 'Retrò classico', modern: 'Futuristico Scuro', sub: 'CARRIERA CALCIO FUTURISTICA' },
    vi: { theme: 'Phong cách đồ họa', classic: 'Cổ điển', modern: 'Tương lai tối', sub: 'SỰ NGHIỆP BÓNG ĐÁ TƯƠNG LAI' },
    sv: { theme: 'Grafikstil', classic: 'Klassisk retro', modern: 'Futuristisk mörk', sub: 'FUTURISTISK FOTBOLLSKARRIÄR' },
    no: { theme: 'Grafikkstil', classic: 'Klassisk retro', modern: 'Futuristisk mørk', sub: 'FUTURISTISK FOTBALLKARRIERE' }
  };

  function getLang() {
    let l = (document.documentElement.lang || navigator.language || 'en').slice(0, 2).toLowerCase();
    if (l === 'nb' || l === 'nn') l = 'no';
    return TXT[l] ? l : 'en';
  }

  // Vektorové SVG nového loga (PR | PITCH RISE + míč)
  const SVG_LOGO_HEADER = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 290 74" height="28" style="display:block;vertical-align:middle;">
      <rect x="4" y="14" width="194" height="46" fill="none" stroke="#FFFFFF" stroke-width="4.5" rx="3"/>
      <line x1="80" y1="2" x2="80" y2="72" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>
      <text x="42" y="48" fill="#FFFFFF" font-family="'Zekton', 'Orbitron', sans-serif" font-weight="900" font-size="30" text-anchor="middle" letter-spacing="-1">PR</text>
      <text x="92" y="34" fill="#FFFFFF" font-family="'Zekton', 'Orbitron', sans-serif" font-weight="900" font-size="18" letter-spacing="0.5">PITCH</text>
      <text x="92" y="53" fill="#00E676" font-family="'Zekton', 'Orbitron', sans-serif" font-weight="900" font-size="18" letter-spacing="0.5">RISE</text>
      <g transform="translate(242,37)">
        <circle r="24" fill="none" stroke="#FFFFFF" stroke-width="3.5"/>
        <polygon points="0,-9 8.5,-3 5,7 -5,7 -8.5,-3" fill="none" stroke="#00B0FF" stroke-width="2.5" stroke-linejoin="round"/>
        <line x1="0" y1="-9" x2="0" y2="-23" stroke="#FFFFFF" stroke-width="2.2"/>
        <line x1="8.5" y1="-3" x2="21" y2="-8" stroke="#FFFFFF" stroke-width="2.2"/>
        <line x1="5" y1="7" x2="14" y2="19" stroke="#FFFFFF" stroke-width="2.2"/>
        <line x1="-5" y1="7" x2="-14" y2="19" stroke="#FFFFFF" stroke-width="2.2"/>
        <line x1="-8.5" y1="-3" x2="-21" y2="-8" stroke="#FFFFFF" stroke-width="2.2"/>
      </g>
    </svg>
  `;

  // Kompaktní ikona PR + míč pro úvodní obrazovku
  const SVG_LOGO_HERO = `
    <div style="display:flex;flex-direction:column;align-items:center;gap:6px;margin-bottom:6px;">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 90" width="168" style="display:block;filter:drop-shadow(0 0 18px rgba(0,176,255,0.45));">
        <text x="64" y="64" fill="#FFFFFF" font-family="'Zekton', 'Orbitron', sans-serif" font-weight="900" font-size="54" text-anchor="middle" letter-spacing="-2">PR</text>
        <g transform="translate(162,45)">
          <circle r="34" fill="rgba(0,230,118,0.08)" stroke="#FFFFFF" stroke-width="4.2"/>
          <polygon points="0,-13 12,-4 7.5,10 -7.5,10 -12,-4" fill="none" stroke="#00E676" stroke-width="3" stroke-linejoin="round"/>
          <line x1="0" y1="-13" x2="0" y2="-33" stroke="#FFFFFF" stroke-width="2.8"/>
          <line x1="12" y1="-4" x2="31" y2="-11" stroke="#FFFFFF" stroke-width="2.8"/>
          <line x1="7.5" y1="10" x2="20" y2="27" stroke="#FFFFFF" stroke-width="2.8"/>
          <line x1="-7.5" y1="10" x2="-20" y2="27" stroke="#FFFFFF" stroke-width="2.8"/>
          <line x1="-12" y1="-4" x2="-31" y2="-11" stroke="#FFFFFF" stroke-width="2.8"/>
        </g>
      </svg>
    </div>
  `;

  function injectStyles() {
    if (document.getElementById('pr_modern_css')) return;
    const style = document.createElement('style');
    style.id = 'pr_modern_css';
    style.textContent = `
      /* Načtení lokálního fontu Zekton (stačí nahrát Zekton.ttf do složky hry na GitHubu) */
      @font-face {
        font-family: 'Zekton';
        src: url('./Zekton.ttf') format('truetype'),
             url('./zekton.ttf') format('truetype'),
             url('./Zekton.woff2') format('woff2');
        font-weight: 400 900;
        font-style: normal;
        font-display: swap;
      }

      /* === FUTURISTIC DARK NEON THEME (Green + Electric Blue) === */
      body.theme-modern,
      body.theme-modern button,
      body.theme-modern input,
      body.theme-modern select,
      body.theme-modern h1,
      body.theme-modern h2,
      body.theme-modern h3 {
        font-family: 'Zekton', 'Exo 2', 'Segoe UI', Roboto, Arial, sans-serif !important;
      }

      body.theme-modern {
        background: #06090C !important;
        background-image:
          radial-gradient(ellipse 85% 48% at 50% 108%, rgba(0, 230, 118, 0.24) 0%, rgba(0, 176, 255, 0.10) 45%, transparent 72%),
          radial-gradient(circle at 12% 18%, rgba(0, 176, 255, 0.14) 0%, transparent 45%) !important;
        background-attachment: fixed !important;
        color: #F2FAFF !important;
      }

      body.theme-modern #app {
        background: rgba(8, 12, 16, 0.78) !important;
        border: 1px solid rgba(0, 176, 255, 0.22) !important;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.78) !important;
        backdrop-filter: blur(10px);
      }

      body.theme-modern .card {
        background: linear-gradient(145deg, rgba(14, 22, 28, 0.92), rgba(7, 11, 15, 0.96)) !important;
        border: 1px solid rgba(0, 176, 255, 0.24) !important;
        border-radius: 16px !important;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;
      }

      /* Tlačítka ve tvaru futuristických neonových pilulek */
      body.theme-modern button {
        border-radius: 12px !important;
        transition: transform 0.12s ease, box-shadow 0.15s ease, background 0.15s ease !important;
        letter-spacing: 0.4px;
      }
      body.theme-modern button:active {
        transform: scale(0.97);
      }

      /* Primární akce (HRÁT HRU) – futuristická zelená */
      body.theme-modern #ld_play_btn {
        background: linear-gradient(90deg, #00C853 0%, #00E676 100%) !important;
        color: #04150B !important;
        border: none !important;
        box-shadow: 0 6px 22px rgba(0, 230, 118, 0.42) !important;
        font-weight: 900 !important;
      }

      /* Všechna původně žlutá tlačítka -> futuristická elektrická modrá (motiv 60008.png) */
      body.theme-modern button[style*="#ffd23f"] {
        background: linear-gradient(90deg, #0077FF 0%, #00C6FF 100%) !important;
        color: #04101C !important;
        border: none !important;
        box-shadow: 0 6px 20px rgba(0, 176, 255, 0.38) !important;
        font-weight: 900 !important;
      }

      /* Úvodní obrazovka Futuristic Dark */
      body.theme-modern #landing_screen .card {
        background:
          linear-gradient(90deg, rgba(0, 176, 255, 0.12) 0%, transparent 65%),
          radial-gradient(circle at 50% 95%, rgba(0, 230, 118, 0.22) 0%, rgba(8, 12, 16, 0.96) 65%) !important;
        border: 1px solid rgba(0, 230, 118, 0.38) !important;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.68), 0 0 28px rgba(0, 176, 255, 0.14) !important;
      }

      body.theme-modern #ld_title {
        color: #FFFFFF !important;
        letter-spacing: 2px !important;
        font-weight: 900 !important;
      }

      body.theme-modern #ld_sub {
        color: #00E676 !important;
        opacity: 0.95 !important;
        font-weight: 700 !important;
      }

      /* Ukazatele (progress bars) – přechod z modré do neonové zelené */
      body.theme-modern .bar {
        background: rgba(255, 255, 255, 0.08) !important;
        border-radius: 99px !important;
        overflow: hidden;
      }
      body.theme-modern .bar > div,
      body.theme-modern .bar > span {
        background: linear-gradient(90deg, #00B0FF, #00E676) !important;
        border-radius: 99px !important;
      }

      /* Modály */
      body.theme-modern #modal .card,
      body.theme-modern #comp_overlay .card,
      body.theme-modern #cuptb_overlay .card {
        background: #091016 !important;
        border: 1px solid rgba(0, 176, 255, 0.45) !important;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.88) !important;
      }

      .pr-theme-switch {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
        margin: 8px 0 10px;
      }
      .pr-theme-switch button {
        padding: 9px 6px;
        font-size: 12px;
        font-weight: 800;
        border-radius: 8px;
        cursor: pointer;
        border: 1px solid rgba(255,255,255,0.22);
        background: rgba(255,255,255,0.08);
        color: #fff;
      }
      .pr-theme-switch button.active {
        background: linear-gradient(90deg, #0077FF 0%, #00C6FF 100%) !important;
        color: #04101C !important;
        border-color: #00C6FF !important;
      }
    `;
    document.head.appendChild(style);
  }

  function applyTheme(newMode) {
    mode = newMode === 'modern' ? 'modern' : 'classic';
    localStorage.setItem(STORAGE_KEY, mode);
    document.body.classList.toggle('theme-modern', mode === 'modern');
    syncLogos();
  }

  function syncLogos() {
    const app = document.getElementById('app');
    if (!app) return;

    // 1. Horní levé logo hry (h1)
    const h1 = app.querySelector('h1');
    if (h1) {
      if (!h1.dataset.origHtml) h1.dataset.origHtml = h1.innerHTML;
      if (mode === 'modern') {
        if (!h1.dataset.modernApplied) {
          h1.innerHTML = SVG_LOGO_HEADER;
          h1.dataset.modernApplied = '1';
        }
      } else if (h1.dataset.modernApplied) {
        h1.innerHTML = h1.dataset.origHtml;
        delete h1.dataset.modernApplied;
      }
    }

    // 2. Úvodní obrazovka (landing.js) – nové logo + změna "RETRO" -> "FUTURISTICKÁ"
    const ldCard = document.querySelector('#landing_screen .card');
    if (ldCard) {
      const iconDiv = ldCard.firstElementChild;
      if (iconDiv && !iconDiv.dataset.origHtml) iconDiv.dataset.origHtml = iconDiv.innerHTML;
      if (mode === 'modern') {
        if (iconDiv && !iconDiv.dataset.modernApplied) {
          iconDiv.innerHTML = SVG_LOGO_HERO;
          iconDiv.dataset.modernApplied = '1';
        }
      } else if (iconDiv && iconDiv.dataset.modernApplied) {
        iconDiv.innerHTML = iconDiv.dataset.origHtml;
        delete iconDiv.dataset.modernApplied;
      }
    }

    const ldSub = document.getElementById('ld_sub');
    if (ldSub) {
      if (!ldSub.dataset.origText) ldSub.dataset.origText = ldSub.textContent;
      if (mode === 'modern') {
        const wanted = TXT[getLang()].sub;
        if (ldSub.textContent !== wanted) ldSub.textContent = wanted;
      } else if (ldSub.dataset.origText && ldSub.textContent !== ldSub.dataset.origText) {
        ldSub.textContent = ldSub.dataset.origText;
      }
    }
  }

  // Vloží přepínač grafiky do okna Nastavení (#modal)
  function injectSettingsControl() {
    const modal = document.getElementById('modal');
    if (!modal || modal.classList.contains('hidden')) return;
    const card = modal.querySelector('.card');
    if (!card || document.getElementById('pr_theme_picker')) return;

    const isSettings = card.innerHTML.includes('setLang') || card.innerHTML.includes('resetSave') || card.querySelector('#msc_vol');
    if (!isSettings) return;

    const t = TXT[getLang()];
    const box = document.createElement('div');
    box.id = 'pr_theme_picker';
    box.style.cssText = 'margin:10px 0;padding:9px;border-radius:10px;background:rgba(0,0,0,0.28);border:1px solid rgba(255,255,255,0.14);';
    box.innerHTML = `
      <div style="font-size:12px;font-weight:800;margin-bottom:6px;opacity:0.9;">🎨 ${t.theme}</div>
      <div class="pr-theme-switch">
        <button type="button" id="pr_btn_classic" class="${mode === 'classic' ? 'active' : ''}">🟩 ${t.classic}</button>
        <button type="button" id="pr_btn_modern" class="${mode === 'modern' ? 'active' : ''}">✨ ${t.modern}</button>
      </div>
    `;

    const closeBtn = card.querySelector(':scope > button:last-of-type');
    card.insertBefore(box, closeBtn || null);

    document.getElementById('pr_btn_classic').onclick = () => {
      applyTheme('classic');
      document.getElementById('pr_btn_classic').classList.add('active');
      document.getElementById('pr_btn_modern').classList.remove('active');
    };
    document.getElementById('pr_btn_modern').onclick = () => {
      applyTheme('modern');
      document.getElementById('pr_btn_modern').classList.add('active');
      document.getElementById('pr_btn_classic').classList.remove('active');
    };
  }

  function init() {
    injectStyles();
    applyTheme(mode);

    const modalEl = document.getElementById('modal');
    if (modalEl) {
      new MutationObserver(injectSettingsControl).observe(modalEl, { attributes: true, attributeFilter: ['class'] });
    }
    const appEl = document.getElementById('app');
    if (appEl) {
      new MutationObserver(() => {
        if (mode === 'modern') syncLogos();
      }).observe(appEl, { childList: true });
    }
    new MutationObserver(() => {
      if (mode === 'modern') syncLogos();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();