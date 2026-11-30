/* Pitch Rise – Skutečné oficiální názvy všech 15 ligových pyramid a pohárů */
(() => {
  'use strict';

  // Oficiální názvy soutěží pro všech 15 zemí (1. až 4. liga + hlavní pohár + ligový/superpohár)
  const OFFICIAL_COMPETITIONS = {
    cz: {
      tiers: ['Chance Liga', 'Chance Národní Liga', 'ČFL / MSFL', '4. Česká fotbalová liga (Divize)'],
      cup: 'MOL Cup',
      cup2: 'Československý Superpohár'
    },
    en: {
      tiers: ['Premier League', 'EFL Championship', 'EFL League One', 'EFL League Two'],
      cup: 'Emirates FA Cup',
      cup2: 'Carabao Cup'
    },
    es: {
      tiers: ['LaLiga EA Sports', 'LaLiga Hypermotion', 'Primera Federación', 'Segunda Federación'],
      cup: 'Copa del Rey',
      cup2: 'Supercopa de España'
    },
    it: {
      tiers: ['Serie A Enilive', 'Serie BKT', 'Serie C NOW', 'Serie D'],
      cup: 'Coppa Italia Frecciarossa',
      cup2: 'Supercoppa Italiana'
    },
    de: {
      tiers: ['Bundesliga', '2. Bundesliga', '3. Liga', 'Regionalliga'],
      cup: 'DFB-Pokal',
      cup2: 'DFL-Supercup'
    },
    fr: {
      tiers: ["Ligue 1 McDonald's", 'Ligue 2 BKT', 'Championnat National', 'National 2'],
      cup: 'Coupe de France',
      cup2: 'Trophée des Champions'
    },
    nl: {
      tiers: ['Eredivisie', 'Keuken Kampioen Divisie', 'Tweede Divisie', 'Derde Divisie'],
      cup: 'TOTO KNVB Beker',
      cup2: 'Johan Cruijff Schaal'
    },
    pt: {
      tiers: ['Liga Portugal Betclic', 'Liga Portugal 2 Meu Super', 'Liga 3', 'Campeonato de Portugal'],
      cup: 'Taça de Portugal Generali',
      cup2: 'Allianz Cup'
    },
    be: {
      tiers: ['Jupiler Pro League', 'Challenger Pro League', 'Eerste Nationale', 'Tweede Afdeling'],
      cup: 'Croky Cup',
      cup2: 'Belgian Super Cup'
    },
    tr: {
      tiers: ['Trendyol Süper Lig', 'Trendyol 1. Lig', 'Nesine 2. Lig', 'Nesine 3. Lig'],
      cup: 'Ziraat Türkiye Kupası',
      cup2: 'Turkcell Süper Kupa'
    },
    sc: {
      tiers: ['William Hill Premiership', 'William Hill Championship', 'William Hill League One', 'William Hill League Two'],
      cup: 'Scottish Gas Scottish Cup',
      cup2: 'Premier Sports Cup'
    },
    at: {
      tiers: ['ADMIRAL Bundesliga', 'ADMIRAL 2. Liga', 'Regionalliga', 'Landesliga'],
      cup: 'UNIQA ÖFB Cup',
      cup2: 'ÖFB-Supercup'
    },
    ch: {
      tiers: ['Credit Suisse Super League', 'dieci Challenge League', 'Hoval Promotion League', '1. Liga Classic'],
      cup: 'Schweizer Cup',
      cup2: 'Swiss Super Cup'
    },
    gr: {
      tiers: ['Stoiximan Super League', 'Super League 2', 'Gamma Ethniki', 'EPS Regional League'],
      cup: 'Greek Football Cup',
      cup2: 'Greek Super Cup'
    },
    dk: {
      tiers: ['3F Superliga', 'NordicBet Liga', '2. Division', '3. Division'],
      cup: 'Oddset Pokalen',
      cup2: 'Danish Super Cup'
    }
  };

  // Vytvoříme mapu přepisů (obecné názvy -> oficiální názvy) podle aktuální země
  function getCurrentCountryCode() {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const raw = localStorage.getItem(localStorage.key(i));
        if (!raw || (raw[0] !== '{' && raw[0] !== '[')) continue;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const idx = Number(localStorage.getItem('pr_slot') || localStorage.getItem('activeSlot') || 0);
          if (parsed[idx] && parsed[idx].co) return parsed[idx].co;
          const valid = parsed.find(s => s && s.co);
          if (valid) return valid.co;
        } else if (parsed && parsed.slots && Array.isArray(parsed.slots)) {
          const idx = parsed.active ?? 0;
          if (parsed.slots[idx] && parsed.slots[idx].co) return parsed.slots[idx].co;
        } else if (parsed && parsed.co) {
          return parsed.co;
        }
      }
    } catch (e) {}
    return 'cz';
  }

  // Aktualizujeme i globální pole zemí CT (pokud existuje), aby se oficiální názvy ukázaly v tvorbě hráče i přestupech
  function patchGlobalCT() {
    try {
      if (typeof CT !== 'undefined' && Array.isArray(CT)) {
        CT.forEach(c => {
          const off = OFFICIAL_COMPETITIONS[c[0]];
          if (off) {
            if (Array.isArray(c[3])) c[3] = [...off.tiers];
            if (Array.isArray(c[4])) c[4] = [...off.tiers];
          }
        });
      }
    } catch (e) {}
  }

  function applyOfficialNamesToDOM() {
    patchGlobalCT();
    const co = getCurrentCountryCode();
    const off = OFFICIAL_COMPETITIONS[co] || OFFICIAL_COMPETITIONS.cz;

    // 1. Pokud je otevřené okno Ostatní soutěže (#comp_overlay), zjistíme, která země je tam zrovna vybraná
    const compSel = document.getElementById('comp_country_sel');
    const modalCo = compSel ? compSel.value : co;
    const modalOff = OFFICIAL_COMPETITIONS[modalCo] || off;

    const compOverlay = document.getElementById('comp_overlay');
    if (compOverlay && compOverlay.style.display !== 'none') {
      const tierBtns = compOverlay.querySelectorAll('.comp_tier_btn');
      tierBtns.forEach((btn, i) => {
        if (modalOff.tiers[i] && btn.textContent.trim() !== modalOff.tiers[i]) {
          btn.textContent = modalOff.tiers[i];
        }
      });
    }

    // 2. Přepíšeme obecné názvy lig a pohárů v herním rozhraní (#app)
    const app = document.getElementById('app');
    if (!app) return;

    const replacements = [
      // Obecné úrovně lig pro aktivní zemi hráče
      [/\b(1\.\s*Liga|Tier\s*1|1st\s*Tier|Premier\s*Tier)\b/g, off.tiers[0]],
      [/\b(2\.\s*Liga|Tier\s*2|2nd\s*Tier|Championship\s*Tier|FNL)\b/g, off.tiers[1]],
      [/\b(3\.\s*Liga|Tier\s*3|3rd\s*Tier|ČFL\/MSFL)\b/g, off.tiers[2]],
      [/\b(4\.\s*Liga|Tier\s*4|4th\s*Tier|Regional\s*Div(?:ision)?(?:\s*4)?|Divize)\b/g, off.tiers[3]],
      // Domácí poháry
      [/\b(Domácí pohár|Domestic Cup|National Cup|Domáci pohár|Nationaler Pokal|Coupe Nationale|Copa Nacional|Taça Nacional)\b/gi, off.cup],
      [/\b(Ligový pohár|League Cup|Super Cup|Superpohár)\b/gi, off.cup2]
    ];

    const walker = document.createTreeWalker(app, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parentTag = node.parentElement ? node.parentElement.tagName : '';
      if (parentTag === 'SCRIPT' || parentTag === 'STYLE' || parentTag === 'OPTION') continue;
      let val = node.nodeValue;
      let changed = false;
      for (const [regex, target] of replacements) {
        if (regex.test(val) && !val.includes(target)) {
          val = val.replace(regex, target);
          changed = true;
        }
      }
      if (changed) node.nodeValue = val;
    }
  }

  const obs = new MutationObserver(applyOfficialNamesToDOM);
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true });
  }
  applyOfficialNamesToDOM();
})();