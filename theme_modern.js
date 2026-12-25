// ... existing code ...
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
      body.theme-modern *,
      body.theme-modern button,
      body.theme-modern input,
      body.theme-modern select,
      body.theme-modern h1,
      body.theme-modern h2,
      body.theme-modern h3 {
        font-family: 'Turret Road', 'Segoe UI', Roboto, Arial, sans-serif !important;
      }
// ... existing code ...
      /* Primární akce (HRÁT HRU) – futuristická zelená */
      body.theme-modern #ld_play_btn {
        background: linear-gradient(90deg, #00C853 0%, #00E676 100%) !important;
        color: #04150B !important;
        border: none !important;
        box-shadow: 0 6px 22px rgba(0, 230, 118, 0.42) !important;
        font-weight: 900 !important;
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
        font-weight: 900 !important;
      }
// ... existing code ...
  function injectStyles() {
    if (document.getElementById('pr_modern_css')) return;

    // Načtení fontu Turret Road z Google Fonts
    if (!document.getElementById('pr_futuristic_fonts')) {
      const link = document.createElement('link');
      link.id = 'pr_futuristic_fonts';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Turret+Road:wght@400;500;700;800&display=swap';
      document.head.appendChild(link);
    }

    const style = document.createElement('style');
// ... existing code ...
  // Najde i tlačítka, která jsou žlutá přes CSS třídu, a označí je pro modrý futuristický styl
  function recolorYellowButtons() {
    if (mode !== 'modern') return;
    document.querySelectorAll('button').forEach(btn => {
      if (btn.id === 'ld_play_btn' || btn.classList.contains('pr-blue-btn')) return;
      const bg = getComputedStyle(btn).backgroundColor;
      const m = bg.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
      if (m) {
        const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]);
        // Detekce žluté/zlaté barvy (vysoká červená i zelená, nízká modrá)
        if (r > 180 && g > 140 && b < 110) {
          btn.classList.add('pr-blue-btn');
        }
      }
    });
  }

  function applyTheme(newMode) {
    mode = newMode === 'modern' ? 'modern' : 'classic';
    localStorage.setItem(STORAGE_KEY, mode);
    document.body.classList.toggle('theme-modern', mode === 'modern');
    if (mode === 'classic') {
      document.querySelectorAll('.pr-blue-btn').forEach(b => b.classList.remove('pr-blue-btn'));
    } else {
      recolorYellowButtons();
    }
    syncLogos();
  }
// ... existing code ...
    const appEl = document.getElementById('app');
    if (appEl) {
      new MutationObserver(() => {
        if (mode === 'modern') {
          syncLogos();
          recolorYellowButtons();
        }
      }).observe(appEl, { childList: true, subtree: true });
    }
// ... existing code ...