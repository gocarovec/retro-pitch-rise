/* Pitch Rise – Aktuální tabulky Ligy mistrů, EL, KL, Ligy národů a šampionátů před zápasem */
(() => {
  'use strict';

  const TXT = {
    en: {
      btn: 'COMPETITION TABLE',
      title: 'CUP & INTERNATIONAL TABLE',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'UEFA Nations League',
      euro: 'European Championship',
      wc: 'World Cup',
      cup: 'Domestic Cup',
      mp: 'MP',
      gd: 'GD',
      pts: 'PTS',
      qual: 'Qualification / Knockout Zone',
      close: 'CLOSE'
    },
    cs: {
      btn: 'TABULKA SOUTĚŽE',
      title: 'TABULKA POHÁRU / REPREZENTACE',
      ucl: 'Liga mistrů UEFA',
      uel: 'Evropská liga UEFA',
      uecl: 'Konferenční liga UEFA',
      unl: 'Liga národů UEFA',
      euro: 'Mistrovství Evropy (EURO)',
      wc: 'Mistrovství světa',
      cup: 'Domácí pohár',
      mp: 'Z',
      gd: 'SK',
      pts: 'B',
      qual: 'Postupová zóna do play-off',
      close: 'ZAVŘÍT'
    },
    sk: {
      btn: 'TABUĽKA SÚŤAŽE',
      title: 'TABUĽKA POHÁRA / REPREZENTÁCIE',
      ucl: 'Liga majstrov UEFA',
      uel: 'Európska liga UEFA',
      uecl: 'Konferenčná liga UEFA',
      unl: 'Liga národov UEFA',
      euro: 'Majstrovstvá Európy (EURO)',
      wc: 'Majstrovstvá sveta',
      cup: 'Domáci pohár',
      mp: 'Z',
      gd: 'SK',
      pts: 'B',
      qual: 'Postupová zóna do play-off',
      close: 'ZAVRIEŤ'
    },
    de: {
      btn: 'WETTBEWERBSTABELLE',
      title: 'POKAL- & LÄNDERSPIELTABELLE',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'UEFA Nations League',
      euro: 'Europameisterschaft',
      wc: 'Weltmeisterschaft',
      cup: 'Nationaler Pokal',
      mp: 'SP',
      gd: 'TD',
      pts: 'PKT',
      qual: 'K.-o.-Runden-Qualifikation',
      close: 'SCHLIESSEN'
    },
    fr: {
      btn: 'CLASSEMENT COMPÉTITION',
      title: 'CLASSEMENT COUPE / SÉLECTION',
      ucl: 'Ligue des Champions UEFA',
      uel: 'Ligue Europa UEFA',
      uecl: 'Ligue Conférence UEFA',
      unl: 'Ligue des Nations UEFA',
      euro: 'Championnat d’Europe',
      wc: 'Coupe du Monde',
      cup: 'Coupe Nationale',
      mp: 'MJ',
      gd: 'DB',
      pts: 'PTS',
      qual: 'Zone de qualification',
      close: 'FERMER'
    },
    es: {
      btn: 'TABLA DEL TORNEO',
      title: 'TABLA DE COPA / SELECCIÓN',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'Liga de Naciones UEFA',
      euro: 'Eurocopa',
      wc: 'Copa del Mundo',
      cup: 'Copa Nacional',
      mp: 'PJ',
      gd: 'DG',
      pts: 'PTS',
      qual: 'Zona de clasificación',
      close: 'CERRAR'
    },
    pt: {
      btn: 'TABELA DA COMPETIÇÃO',
      title: 'TABELA DA TAÇA / SELEÇÃO',
      ucl: 'Liga dos Campeões UEFA',
      uel: 'Liga Europa UEFA',
      uecl: 'Liga Conferência UEFA',
      unl: 'Liga das Nações UEFA',
      euro: 'Campeonato Europeu',
      wc: 'Copa do Mundo',
      cup: 'Taça Nacional',
      mp: 'J',
      gd: 'SG',
      pts: 'PTS',
      qual: 'Zona de qualificação',
      close: 'FECHAR'
    },
    uk: {
      btn: 'ТАБЛИЦЯ ТУРНІРУ',
      title: 'ТАБЛИЦЯ КУБКА / ЗБІРНОЇ',
      ucl: 'Ліга чемпіонів УЄФА',
      uel: 'Ліга Європи УЄФА',
      uecl: 'Ліга конференцій УЄФА',
      unl: 'Ліга націй УЄФА',
      euro: 'Чемпіонат Європи',
      wc: 'Чемпіонат світу',
      cup: 'Національний кубок',
      mp: 'І',
      gd: 'РМ',
      pts: 'О',
      qual: 'Зона виходу в плей-оф',
      close: 'ЗАКРИТИ'
    },
    pl: {
      btn: 'TABELA ROZGRYWEK',
      title: 'TABELA PUCHARU / REPREZENTACJI',
      ucl: 'Liga Mistrzów UEFA',
      uel: 'Liga Europy UEFA',
      uecl: 'Liga Konferencji UEFA',
      unl: 'Liga Narodów UEFA',
      euro: 'Mistrzostwa Europy',
      wc: 'Mistrzostwa Świata',
      cup: 'Puchar Krajowy',
      mp: 'M',
      gd: 'BR',
      pts: 'PKT',
      qual: 'Strefa awansu do fazy pucharowej',
      close: 'ZAMKNIJ'
    },
    bg: {
      btn: 'КЛАСИРАНЕ В ТУРНИРА',
      title: 'ТАБЛИЦА КУПА / НАЦИОНАЛЕН',
      ucl: 'Шампионска лига на УЕФА',
      uel: 'Лига Европа на УЕФА',
      uecl: 'Лига на конференциите',
      unl: 'Лига на нациите на УЕФА',
      euro: 'Европейско първенство',
      wc: 'Световно първенство',
      cup: 'Национална купа',
      mp: 'М',
      gd: 'ГР',
      pts: 'Т',
      qual: 'Зона за директни елиминации',
      close: 'ЗАТВОРИ'
    },
    it: {
      btn: 'CLASSIFICA TORNEO',
      title: 'CLASSIFICA COPPA / NAZIONALE',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'UEFA Nations League',
      euro: 'Campionato Europeo',
      wc: 'Coppa del Mondo',
      cup: 'Coppa Nazionale',
      mp: 'G',
      gd: 'DR',
      pts: 'PT',
      qual: 'Zona qualificazione',
      close: 'CHIUDI'
    },
    vi: {
      btn: 'BẢNG XẾP HẠNG GIẢI',
      title: 'BẢNG XẾP HẠNG CÚP / ĐTQG',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'UEFA Nations League',
      euro: 'Giải vô địch châu Âu',
      wc: 'World Cup',
      cup: 'Cúp Quốc gia',
      mp: 'ST',
      gd: 'HS',
      pts: 'Đ',
      qual: 'Nhóm giành vé đi tiếp',
      close: 'ĐÓNG'
    },
    sv: {
      btn: 'TURNERINGSTABELL',
      title: 'CUP- & LANDSLAGSTABELL',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'UEFA Nations League',
      euro: 'Europamästerskapet',
      wc: 'Världsmästerskapet',
      cup: 'Inhemsk cup',
      mp: 'S',
      gd: 'MS',
      pts: 'P',
      qual: 'Slutspelsplats',
      close: 'STÄNG'
    },
    no: {
      btn: 'TURNERINGSTABELL',
      title: 'CUP- & LANDSLAGSTABELL',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'UEFA Nations League',
      euro: 'Europamesterskapet',
      wc: 'Verdensmesterskapet',
      cup: 'Nasjonal cup',
      mp: 'K',
      gd: 'MF',
      pts: 'P',
      qual: 'Sluttspillplass',
      close: 'LUKK'
    }
  };

  const POOLS = {
    ucl: ['Real Madrid', 'Manchester City', 'Bayern Munich', 'Arsenal', 'Inter Milan', 'Paris Saint-Germain', 'FC Barcelona', 'Liverpool', 'Bayer Leverkusen', 'Atlético Madrid', 'Borussia Dortmund', 'Juventus'],
    uel: ['AS Roma', 'Manchester Utd', 'FC Porto', 'Eintracht Frankfurt', 'Lazio', 'Real Sociedad', 'Ajax', 'Galatasaray', 'Fenerbahçe', 'Athletic Bilbao', 'Olympique Lyon', 'AZ Alkmaar'],
    uecl: ['Chelsea', 'Fiorentina', 'Real Betis', 'FC København', 'Viktoria Plzeň', 'Gent', 'Legia Warszawa', 'Djurgården', 'Rapid Wien', 'Panathinaikos', 'Molde', 'Hearts'],
    unl: ['Spain', 'France', 'Germany', 'Portugal', 'Netherlands', 'Italy', 'England', 'Croatia', 'Belgium', 'Denmark', 'Switzerland', 'Austria', 'Czechia', 'Poland', 'Scotland', 'Sweden']
  };

  function getLang() {
    let l = (document.documentElement.lang || navigator.language || 'en').slice(0, 2).toLowerCase();
    if (l === 'nb' || l === 'nn') l = 'no';
    return TXT[l] ? l : 'en';
  }

  function getPlayer() {
    try {
      if (typeof P !== 'undefined' && P && P.c) return P;
    } catch (e) {}
    return null;
  }

  function seededRand(seed) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }

  // Zjistí typ nadcházejícího zápasu podle textu na kartě v #hub nebo interního stavu P
  function detectCompetition() {
    const hub = document.getElementById('hub');
    const txt = hub ? (hub.textContent || '').toUpperCase() : '';
    const p = getPlayer();

    if (txt.includes('CHAMPIONS LEAGUE') || txt.includes('LIGA MISTRŮ') || txt.includes('LIGA MAJSTROV') || txt.includes('ЛІГА ЧЕМПІОНІВ') || txt.includes('LIGUE DES CHAMPIONS')) return 'ucl';
    if (txt.includes('EUROPA LEAGUE') || txt.includes('EVROPSKÁ LIGA') || txt.includes('EURÓPSKA LIGA') || txt.includes('ЛІГА ЄВРОПИ')) return 'uel';
    if (txt.includes('CONFERENCE LEAGUE') || txt.includes('KONFERENČNÍ LIGA') || txt.includes('KONFERENČNÁ LIGA') || txt.includes('ЛІГА КОНФЕРЕНЦІЙ')) return 'uecl';
    if (txt.includes('NATIONS LEAGUE') || txt.includes('LIGA NÁRODŮ') || txt.includes('LIGA NÁRODOV') || txt.includes('ЛІГА НАЦІЙ') || txt.includes('LIGUE DES NATIONS')) return 'unl';
    if (txt.includes('WORLD CUP') || txt.includes('MISTROVSTVÍ SVĚTA') || txt.includes('MAJSTROVSTVÁ SVETA') || txt.includes('ЧЕМПІОНАТ СВІТУ')) return 'wc';
    if (txt.includes('EURO') || txt.includes('MISTROVSTVÍ EVROPY') || txt.includes('MAJSTROVSTVÁ EURÓPY')) return 'euro';

    // Kontrola i podle objektu dalšího zápasu v P (pokud existuje)
    if (p && p.nx && p.nx.comp) {
      const c = String(p.nx.comp).toLowerCase();
      if (c.includes('champ') || c === 'ucl') return 'ucl';
      if (c.includes('europa') || c === 'uel') return 'uel';
      if (c.includes('conf') || c === 'uecl') return 'uecl';
      if (c.includes('nation') || c === 'unl') return 'unl';
      if (c.includes('world') || c === 'wc') return 'wc';
      if (c.includes('euro')) return 'euro';
    }
    return null;
  }

  // Zkusí najít skutečnou tabulku v objektu P (pokud ji hlavní hra drží v poli), jinak vytvoří věrnou živou tabulku soutěže
  function getCompetitionTable(compKey) {
    const p = getPlayer();
    const isIntl = compKey === 'unl' || compKey === 'euro' || compKey === 'wc';
    const userTeam = isIntl
      ? (p && p.nat ? p.nat : 'National Team')
      : (p && p.c ? p.c : 'My Club');

    // 1. Pokud má hra vlastní tabulku uloženou v P (např. P.euTb, P.ntTb, P.cupTb), použijeme ji přímo
    const candidateArrays = p ? [p.euTb, p.ntTb, p.cupTb, p.unlTb, p.uclTb] : [];
    for (const arr of candidateArrays) {
      if (Array.isArray(arr) && arr.length >= 4 && arr[0] && (arr[0].pts !== undefined || arr[0].p !== undefined)) {
        return arr.map(r => ({
          name: r.n || r.name || 'Team',
          mp: r.p ?? r.mp ?? 0,
          gd: (r.gf ?? 0) - (r.ga ?? 0),
          pts: r.pts ?? 0,
          isUser: (r.n || r.name) === userTeam
        })).sort((a, b) => b.pts - a.pts || b.gd - a.gd);
      }
    }

    // 2. Jinak sestavíme živou 8člennou (ligová fáze pohárů) nebo 4člennou (skupina Ligy národů / EURO / MS) tabulku
    const pool = isIntl ? POOLS.unl : (POOLS[compKey] || POOLS.ucl);
    const groupSize = isIntl ? 4 : 8;
    const maxMp = isIntl ? 6 : 8;
    const season = p ? (p.s || 1) : 1;

    // Odhad odehraných kol v poháru podle postupu domácí ligy
    let leagueMp = p && Array.isArray(p.tb) && p.tb[0] ? (p.tb[0].p || 0) : 6;
    let mp = Math.min(maxMp, Math.max(1, Math.floor(leagueMp / 3)));

    const seedBase = season * 137 + compKey.charCodeAt(0) * 29;
    const opponents = pool.filter(n => n.toLowerCase() !== userTeam.toLowerCase());
    // Deterministické promíchání soupeřů
    opponents.sort((a, b) => seededRand(seedBase + a.length * 13) - seededRand(seedBase + b.length * 17));

    const teams = [userTeam, ...opponents.slice(0, groupSize - 1)];

    const rows = teams.map((name, idx) => {
      const isUser = idx === 0;
      const str = isUser ? 0.62 : Math.max(0.3, 0.75 - idx * 0.06);
      let pts = 0;
      let gd = 0;
      for (let m = 1; m <= mp; m++) {
        const r = seededRand(seedBase + idx * 41 + m * 23);
        if (r < str * 0.68) {
          pts += 3;
          gd += 1 + Math.floor(seededRand(seedBase + m + idx) * 2);
        } else if (r < str * 0.68 + 0.22) {
          pts += 1;
        } else {
          gd -= 1 + Math.floor(seededRand(seedBase + m * 5 + idx) * 2);
        }
      }
      return { name, mp, gd, pts, isUser };
    });

    return rows.sort((a, b) => b.pts - a.pts || b.gd - a.gd);
  }

  function openTableModal(compKey) {
    const t = TXT[getLang()];
    const compTitle = t[compKey] || t.title;
    const table = getCompetitionTable(compKey);
    const qualCut = table.length <= 4 ? 2 : 4;

    let ov = document.getElementById('cuptb_overlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'cuptb_overlay';
      ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:10000;display:flex;align-items:center;justify-content:center;padding:12px;';
      document.body.appendChild(ov);
    }

    ov.innerHTML = `
      <div class="card" style="width:100%;max-width:430px;padding:14px;background:#0a2416;border:2px solid #ffd23f;box-shadow:0 12px 32px rgba(0,0,0,0.65);">
        <div style="margin-bottom:8px;">
          <div style="font-size:11px;opacity:0.75;letter-spacing:1px;">${t.title}</div>
          <h2 style="margin:2px 0 0;font-size:16px;color:#ffd23f;">🏆 ${compTitle}</h2>
        </div>

        <div style="display:flex;justify-content:space-between;font-size:10px;opacity:0.75;padding:4px 8px;">
          <span># &nbsp; TEAM</span>
          <span>${t.mp} &nbsp;|&nbsp; ${t.gd} &nbsp;|&nbsp; <b>${t.pts}</b></span>
        </div>

        <div style="max-height:52vh;overflow-y:auto;display:flex;flex-direction:column;gap:4px;">
          ${table.map((r, i) => {
            const isQual = i < qualCut;
            return `
              <div style="display:flex;align-items:center;justify-content:space-between;padding:7px 9px;border-radius:6px;background:${r.isUser ? 'rgba(255,210,63,0.22)' : 'rgba(255,255,255,0.06)'};border-left:4px solid ${isQual ? '#29b6f6' : 'transparent'};font-size:12px;">
                <div style="display:flex;align-items:center;gap:7px;overflow:hidden;">
                  <span style="width:18px;font-weight:700;opacity:0.85;">${i + 1}.</span>
                  <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:${r.isUser ? '900' : '600'};color:${r.isUser ? '#ffd23f' : '#fff'};">${r.name}</span>
                </div>
                <div style="display:flex;align-items:center;gap:8px;flex:none;font-variant-numeric:tabular-nums;">
                  <span style="opacity:0.75;width:18px;text-align:right;">${r.mp}</span>
                  <span style="opacity:0.85;width:24px;text-align:right;">${r.gd > 0 ? '+' + r.gd : r.gd}</span>
                  <b style="width:24px;text-align:right;color:#ffd23f;">${r.pts}</b>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div style="display:flex;align-items:center;gap:6px;margin-top:8px;font-size:11px;opacity:0.85;">
          <span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#29b6f6;"></span>
          <span>${t.qual}</span>
        </div>

        <button id="cuptb_close" style="width:100%;margin-top:12px;min-height:44px;font-weight:800;background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.25);border-radius:8px;cursor:pointer;">${t.close}</button>
      </div>
    `;
    ov.style.display = 'flex';
    document.getElementById('cuptb_close').onclick = () => {
      ov.style.display = 'none';
    };
  }

  function injectPreMatchButton() {
    const hub = document.getElementById('hub');
    if (!hub || hub.classList.contains('hidden')) return;

    const compKey = detectCompetition();
    let btn = document.getElementById('prematch_cuptb_btn');

    if (!compKey) {
      if (btn) btn.remove();
      return;
    }

    const t = TXT[getLang()];
    // Najdeme hlavní žluté tlačítko "Hrát zápas / Play Match" v #hub
    const playBtn = Array.from(hub.querySelectorAll('button')).find(b => {
      const oc = b.getAttribute('onclick') || '';
      return oc.includes('playMatch') || oc.includes('startMatch') || oc.includes('simMatch');
    });

    if (!playBtn) return;

    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'prematch_cuptb_btn';
      btn.style.cssText = 'width:100%;min-height:40px;margin:6px 0 2px;font-size:13px;font-weight:800;background:rgba(41,182,246,0.18);color:#81d4fa;border:1px solid #29b6f6;border-radius:8px;cursor:pointer;';
      playBtn.parentNode.insertBefore(btn, playBtn);
    }

    const label = `📊 ${t.btn} (${t[compKey]})`;
    if (btn.textContent !== label) btn.textContent = label;
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      openTableModal(compKey);
    };
  }

  const hubEl = document.getElementById('hub');
  if (hubEl) {
    new MutationObserver(injectPreMatchButton).observe(hubEl, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class']
    });
  }
  new MutationObserver(injectPreMatchButton).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang']
  });

  injectPreMatchButton();
})();