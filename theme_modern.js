/* Pitch Rise – Přepínač grafického stylu (Klasické retro / Moderní tmavý neon) */
(() => {
  'use strict';

  const STORAGE_KEY = 'pr_theme_mode';
  let mode = localStorage.getItem(STORAGE_KEY) === 'modern' ? 'modern' : 'classic';

  const TXT = {
    en: { sec: 'Graphics Style', classic: 'Classic Retro', modern: 'Modern Dark', sub: 'FUTURISTIC FOOTBALL CAREER' },
    cs: { sec: 'Styl grafiky', classic: 'Klasické retro', modern: 'Moderní tmavý', sub: 'FUTURISTICKÁ FOTBALOVÁ KARIÉRA' },
    sk: { sec: 'Štýl grafiky', classic: 'Klasické retro', modern: 'Moderný tmavý', sub: 'FUTURISTICKÁ FUTBALOVÁ KARIÉRA' },
    de: { sec: 'Grafikstil', classic: 'Klassisch Retro', modern: 'Modern Dunkel', sub: 'FUTURISTISCHE FUSSBALLKARRIERE' },
    fr: { sec: 'Style graphique', classic: 'Rétro classique', modern: 'Moderne sombre', sub: 'CARRIÈRE DE FOOTBALL FUTURISTE' },
    es: { sec: 'Estilo gráfico', classic: 'Retro clásico', modern: 'Moderno oscuro', sub: 'CARRERA DE FÚTBOL FUTURISTA' },
    pt: { sec: 'Estilo gráfico', classic: 'Retrô clássico', modern: 'Moderno escuro', sub: 'CARREIRA DE FUTEBOL FUTURISTA' },
    uk: { sec: 'Стиль графіки', classic: 'Класичне ретро', modern: 'Сучасний темний', sub: 'ФУТУРИСТИЧНА ФУТБОЛЬНА КАР’ЄРА' },
    pl: { sec: 'Styl grafiki', classic: 'Klasyczne retro', modern: 'Nowoczesny ciemny', sub: 'FUTURYSTYCZNA KARIERA PIŁKARSKA' },
    bg: { sec: 'Стил на графиката', classic: 'Класическо ретро', modern: 'Модерен тъмен', sub: 'ФУТУРИСТИЧНА ФУТБОЛНА КАРИЕРА' },
    it: { sec: 'Stile grafico', classic: 'Retrò classico', modern: 'Moderno scuro', sub: 'CARRIERA CALCIO FUTURISTICA' },
    vi: { sec: 'Phong cách đồ họa', classic: 'Cổ điển', modern: 'Hiện đại tối', sub: 'SỰ NGHIỆP BÓNG ĐÁ TƯƠNG LAI' },
    sv: { sec: 'Grafikstil', classic: 'Klassisk retro', modern: 'Modern mörk', sub: 'FUTURISTISK FOTBOLLSKARRIÄR' },
    no: { sec: 'Grafikkstil', classic: 'Klassisk retro', modern: 'Moderne mørk', sub: 'FUTURISTISK FOTBALLKARRIERE' }
  };

  function getLang() {
    let l = (document.documentElement.lang || navigator.language || 'en').slice(0, 2).toLowerCase();
    if (l === 'nb' || l === 'nn') l = 'no';
    return TXT[l] ? l : 'en';
  }

  function updateFavicon() {
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    if (!link.dataset.origHref) link.dataset.origHref = link.getAttribute('href') || '';
    if (mode === 'modern') {
      link.href = '4.png';
    } else if (link.dataset.origHref) {
      link.href = link.dataset.origHref;
    }
  }

  // Skrytí starého retro emoji míče ⚽ nad logem na úvodní obrazovce
  function toggleRetroBall() {
    const ldTitle = document.getElementById('ld_title');
    if (!ldTitle) return;
    const prev = ldTitle.previousElementSibling;
    if (prev && prev.textContent.trim() === '⚽') {
      prev.style.display = mode === 'modern' ? 'none' : '';
    }
  }

  // Zobrazení tvého loga 2.png jako čisté vektorové SVG grafiky (průhledné pozadí, neonový styl)
  function getLogoSvg(heightPx) {
    return `
      <svg viewBox="0 0 360 120" style="height:${heightPx}px;width:auto;display:inline-block;vertical-align:middle;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pitch Rise">
        <defs>
          <linearGradient id="prNeonStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#00E676"/>
            <stop offset="100%" stop-color="#00B0FF"/>
          </linearGradient>
        </defs>
        <!-- Vnější rámeček (obdélník kolem PR | PITCH RISE) -->
        <rect x="8" y="28" width="218" height="64" rx="2" fill="none" stroke="url(#prNeonStroke)" stroke-width="3.5"/>
        <!-- Svislá dělící čára přesahující nahoru i dolů (podle tvého 2.png) -->
        <line x1="94" y1="8" x2="94" y2="112" stroke="#f0fdf4" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Text PR -->
        <text x="51" y="73" text-anchor="middle" fill="#f0fdf4" font-family="'Turret Road', sans-serif" font-weight="800" font-size="38" letter-spacing="1">PR</text>
        <!-- Text PITCH RISE -->
        <text x="110" y="57" fill="#f0fdf4" font-family="'Turret Road', sans-serif" font-weight="800" font-size="25" letter-spacing="1.5">PITCH</text>
        <text x="110" y="83" fill="#00E676" font-family="'Turret Road', sans-serif" font-weight="800" font-size="25" letter-spacing="1.5">RISE</text>
        <!-- Stylizovaný fotbalový míč vpravo -->
        <g transform="translate(292, 60)">
          <circle cx="0" cy="0" r="38" fill="rgba(0,230,118,0.08)" stroke="#f0fdf4" stroke-width="3"/>
          <polygon points="0,-16 15,-5 9,13 -9,13 -15,-5" fill="none" stroke="#00E676" stroke-width="2.6" stroke-linejoin="round"/>
          <line x1="0" y1="-16" x2="0" y2="-38" stroke="#f0fdf4" stroke-width="2.2"/>
          <line x1="15" y1="-5" x2="36" y2="-12" stroke="#f0fdf4" stroke-width="2.2"/>
          <line x1="9" y1="13" x2="22" y2="31" stroke="#f0fdf4" stroke-width="2.2"/>
          <line x1="-9" y1="13" x2="-22" y2="31" stroke="#f0fdf4" stroke-width="2.2"/>
          <line x1="-15" y1="-5" x2="-36" y2="-12" stroke="#f0fdf4" stroke-width="2.2"/>
        </g>
      </svg>
    `;
  }

  function syncLogos() {
    const ldTitle = document.getElementById('ld_title');
    if (ldTitle) {
      if (mode === 'modern') {
        if (!ldTitle.dataset.origHtml) ldTitle.dataset.origHtml = ldTitle.innerHTML;
        if (!ldTitle.querySelector('.pr-logo-svg-lg')) {
          ldTitle.innerHTML = `<span class="pr-logo-svg-lg" style="display:inline-block;">${getLogoSvg(74)}</span>`;
        }
      } else if (ldTitle.dataset.origHtml) {
        ldTitle.innerHTML = ldTitle.dataset.origHtml;
        delete ldTitle.dataset.origHtml;
      }
    }

    const headerTitle = document.querySelector('#app h1');
    if (headerTitle) {
      if (mode === 'modern') {
        if (!headerTitle.dataset.origHtml) headerTitle.dataset.origHtml = headerTitle.innerHTML;
        if (!headerTitle.querySelector('.pr-logo-svg-sm')) {
          headerTitle.innerHTML = `<span class="pr-logo-svg-sm" style="display:inline-block;">${getLogoSvg(32)}</span>`;
        }
      } else if (headerTitle.dataset.origHtml) {
        headerTitle.innerHTML = headerTitle.dataset.origHtml;
        delete headerTitle.dataset.origHtml;
      }
    }

    toggleRetroBall();
  }

  // Změna podtitulu na úvodní obrazovce
  function updateSubtitle() {
    const sub = document.getElementById('ld_sub');
    if (!sub) return;
    if (mode === 'modern') {
      if (!sub.dataset.origSub) sub.dataset.origSub = sub.textContent;
      const wanted = TXT[getLang()].sub;
      if (sub.textContent !== wanted) sub.textContent = wanted;
    } else if (sub.dataset.origSub) {
      sub.textContent = sub.dataset.origSub;
      delete sub.dataset.origSub;
    }
  }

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

      /* Nadpisy a texty, které byly žluté -> neonově zelená */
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

  function recolorYellowButtons() {
    if (mode !== 'modern') return;
    document.querySelectorAll('button').forEach(btn => {
      if (btn.id === 'ld_play_btn' || btn.classList.contains('pr-blue-btn')) return;
      const bg = getComputedStyle(btn).backgroundColor;
      const m = bg.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
      if (m) {
        const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]);
        if (r > 180 && g > 140 && b < 110) {
          btn.classList.add('pr-blue-btn');
          btn.classList.remove('pr-green-btn');
        } else if (r < 90 && g > 110 && g < 190 && b < 120) {
          btn.classList.add('pr-green-btn');
        }
      }
    });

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
    updateFavicon();
    updateSubtitle();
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
          recolorYellowButtons();
        }
        syncLogos();
        updateSubtitle();
      }).observe(appEl, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();