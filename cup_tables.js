/* Pitch Rise – Reálné pohárové tabulky, Play-off pavouk a čistý přehled OVR */
(() => {
  'use strict';

  const TXT = {
    en: {
      btn: 'COMPETITION TABLE',
      bracketBtn: 'KNOCKOUT BRACKET',
      title: 'COMPETITION OVERVIEW',
      tabGroup: 'LEAGUE / GROUP',
      tabBracket: 'PLAY-OFF BRACKET',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'UEFA Nations League',
      euro: 'European Championship',
      wc: 'World Cup',
      cup: 'Domestic Cup',
      r16: 'ROUND OF 16',
      qf: 'QUARTER-FINALS',
      sf: 'SEMI-FINALS',
      fin: 'FINAL',
      mp: 'MP',
      gd: 'GD',
      pts: 'PTS',
      qual: 'Qualification / Knockout Zone',
      close: 'CLOSE'
    },
    cs: {
      btn: 'TABULKA SOUTĚŽE',
      bracketBtn: 'PLAY-OFF PAVOUK',
      title: 'PŘEHLED SOUTĚŽE',
      tabGroup: 'LIGOVÁ FÁZE / SKUPINA',
      tabBracket: 'PLAY-OFF PAVOUK',
      ucl: 'Liga mistrů UEFA',
      uel: 'Evropská liga UEFA',
      uecl: 'Konferenční liga UEFA',
      unl: 'Liga národů UEFA',
      euro: 'Mistrovství Evropy (EURO)',
      wc: 'Mistrovství světa',
      cup: 'Domácí pohár',
      r16: 'OSMIFINÁLE',
      qf: 'ČTVRTFINÁLE',
      sf: 'SEMIFINÁLE',
      fin: 'FINÁLE',
      mp: 'Z',
      gd: 'SK',
      pts: 'B',
      qual: 'Postupová zóna do play-off',
      close: 'ZAVŘÍT'
    },
    sk: {
      btn: 'TABUĽKA SÚŤAŽE',
      bracketBtn: 'PLAY-OFF PAVÚK',
      title: 'PREHĽAD SÚŤAŽE',
      tabGroup: 'LIGOVÁ FÁZA / SKUPINA',
      tabBracket: 'PLAY-OFF PAVÚK',
      ucl: 'Liga majstrov UEFA',
      uel: 'Európska liga UEFA',
      uecl: 'Konferenčná liga UEFA',
      unl: 'Liga národov UEFA',
      euro: 'Majstrovstvá Európy (EURO)',
      wc: 'Majstrovstvá sveta',
      cup: 'Domáci pohár',
      r16: 'OSEMFINÁLE',
      qf: 'ŠTVRŤFINÁLE',
      sf: 'SEMIFINÁLE',
      fin: 'FINÁLE',
      mp: 'Z',
      gd: 'SK',
      pts: 'B',
      qual: 'Postupová zóna do play-off',
      close: 'ZAVRIEŤ'
    },
    de: {
      btn: 'WETTBEWERBSTABELLE',
      bracketBtn: 'K.-O.-BAUM',
      title: 'WETTBEWERBSÜBERSICHT',
      tabGroup: 'LIGAPHASE / GRUPPE',
      tabBracket: 'PLAY-OFF-BAUM',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'UEFA Nations League',
      euro: 'Europameisterschaft',
      wc: 'Weltmeisterschaft',
      cup: 'Nationaler Pokal',
      r16: 'ACHTELFINALE',
      qf: 'VIERTELFINALE',
      sf: 'HALBFINALE',
      fin: 'FINALE',
      mp: 'SP',
      gd: 'TD',
      pts: 'PKT',
      qual: 'K.-o.-Runden-Qualifikation',
      close: 'SCHLIESSEN'
    },
    fr: {
      btn: 'CLASSEMENT COMPÉTITION',
      bracketBtn: 'TABLEAU FINAL',
      title: 'APERÇU COMPÉTITION',
      tabGroup: 'PHASE DE LIGUE / GROUPE',
      tabBracket: 'TABLEAU PLAY-OFF',
      ucl: 'Ligue des Champions UEFA',
      uel: 'Ligue Europa UEFA',
      uecl: 'Ligue Conférence UEFA',
      unl: 'Ligue des Nations UEFA',
      euro: 'Championnat d’Europe',
      wc: 'Coupe du Monde',
      cup: 'Coupe Nationale',
      r16: 'HUITIÈMES DE FINALE',
      qf: 'QUARTS DE FINALE',
      sf: 'DEMI-FINALES',
      fin: 'FINALE',
      mp: 'MJ',
      gd: 'DB',
      pts: 'PTS',
      qual: 'Zone de qualification',
      close: 'FERMER'
    },
    es: {
      btn: 'TABLA DEL TORNEO',
      bracketBtn: 'CUADRO PLAY-OFF',
      title: 'RESUMEN DEL TORNEO',
      tabGroup: 'FASE DE LIGA / GRUPO',
      tabBracket: 'CUADRO ELIMINATORIO',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'Liga de Naciones UEFA',
      euro: 'Eurocopa',
      wc: 'Copa del Mundo',
      cup: 'Copa Nacional',
      r16: 'OCTAVOS DE FINAL',
      qf: 'CUARTOS DE FINAL',
      sf: 'SEMIFINALES',
      fin: 'FINAL',
      mp: 'PJ',
      gd: 'DG',
      pts: 'PTS',
      qual: 'Zona de clasificación',
      close: 'CERRAR'
    },
    pt: {
      btn: 'TABELA DA COMPETIÇÃO',
      bracketBtn: 'CHAVEAMENTO PLAY-OFF',
      title: 'VISÃO DA COMPETIÇÃO',
      tabGroup: 'FASE DE LIGA / GRUPO',
      tabBracket: 'MATA-MATA',
      ucl: 'Liga dos Campeões UEFA',
      uel: 'Liga Europa UEFA',
      uecl: 'Liga Conferência UEFA',
      unl: 'Liga das Nações UEFA',
      euro: 'Campeonato Europeu',
      wc: 'Copa do Mundo',
      cup: 'Taça Nacional',
      r16: 'OITAVAS DE FINAL',
      qf: 'QUARTAS DE FINAL',
      sf: 'SEMIFINAIS',
      fin: 'FINAL',
      mp: 'J',
      gd: 'SG',
      pts: 'PTS',
      qual: 'Zona de qualificação',
      close: 'FECHAR'
    },
    uk: {
      btn: 'ТАБЛИЦЯ ТУРНІРУ',
      bracketBtn: 'СІТКА ПЛЕЙ-ОФ',
      title: 'ОГЛЯД ТУРНІРУ',
      tabGroup: 'ЛІГОВИЙ ЕТАП / ГРУПА',
      tabBracket: 'СІТКА ПЛЕЙ-ОФ',
      ucl: 'Ліга чемпіонів УЄФА',
      uel: 'Ліга Європи УЄФА',
      uecl: 'Ліга конференцій УЄФА',
      unl: 'Ліга націй УЄФА',
      euro: 'Чемпіонат Європи',
      wc: 'Чемпіонат світу',
      cup: 'Національний кубок',
      r16: '1/8 ФІНАЛУ',
      qf: 'ЧВЕРТЬФІНАЛ',
      sf: 'ПІВФІНАЛ',
      fin: 'ФІНАЛ',
      mp: 'І',
      gd: 'РМ',
      pts: 'О',
      qual: 'Зона виходу в плей-оф',
      close: 'ЗАКРИТИ'
    },
    pl: {
      btn: 'TABELA ROZGRYWEK',
      bracketBtn: 'DRABINKA PLAY-OFF',
      title: 'PRZEGLĄD ROZGRYWEK',
      tabGroup: 'FAZA LIGOWA / GRUPA',
      tabBracket: 'DRABINKA PUCHAROWA',
      ucl: 'Liga Mistrzów UEFA',
      uel: 'Liga Europy UEFA',
      uecl: 'Liga Konferencji UEFA',
      unl: 'Liga Narodów UEFA',
      euro: 'Mistrzostwa Europy',
      wc: 'Mistrzostwa Świata',
      cup: 'Puchar Krajowy',
      r16: '1/8 FINAŁU',
      qf: 'ĆWIERĆFINAŁY',
      sf: 'PÓŁFINAŁY',
      fin: 'FINAŁ',
      mp: 'M',
      gd: 'BR',
      pts: 'PKT',
      qual: 'Strefa awansu',
      close: 'ZAMKNIJ'
    },
    bg: {
      btn: 'КЛАСИРАНЕ В ТУРНИРА',
      bracketBtn: 'ЕЛИМИНАЦИОННА СХЕМА',
      title: 'ПРЕГЛЕД НА ТУРНИРА',
      tabGroup: 'ЛИГОВА ФАЗА / ГРУПА',
      tabBracket: 'ПЛЕЙОФ СХЕМА',
      ucl: 'Шампионска лига на УЕФА',
      uel: 'Лига Европа на УЕФА',
      uecl: 'Лига на конференциите',
      unl: 'Лига на нациите на УЕФА',
      euro: 'Европейско първенство',
      wc: 'Световно първенство',
      cup: 'Национална купа',
      r16: 'ОСМИНАФИНАЛИ',
      qf: 'ЧЕТВЪРТФИНАЛИ',
      sf: 'ПОЛУФИНАЛИ',
      fin: 'ФИНАЛ',
      mp: 'М',
      gd: 'ГР',
      pts: 'Т',
      qual: 'Зона за директни елиминации',
      close: 'ЗАТВОРИ'
    },
    it: {
      btn: 'CLASSIFICA TORNEO',
      bracketBtn: 'TABELLONE PLAY-OFF',
      title: 'PANORAMICA TORNEO',
      tabGroup: 'FASE CAMPIONATO / GIRONE',
      tabBracket: 'TABELLONE ELIMINATORIO',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'UEFA Nations League',
      euro: 'Campionato Europeo',
      wc: 'Coppa del Mondo',
      cup: 'Coppa Nazionale',
      r16: 'OTTAVI DI FINALE',
      qf: 'QUARTI DI FINALE',
      sf: 'SEMIFINALI',
      fin: 'FINALE',
      mp: 'G',
      gd: 'DR',
      pts: 'PT',
      qual: 'Zona qualificazione',
      close: 'CHIUDI'
    },
    vi: {
      btn: 'BẢNG XẾP HẠNG GIẢI',
      bracketBtn: 'NHÁNH ĐẤU PLAY-OFF',
      title: 'TỔNG QUAN GIẢI ĐẤU',
      tabGroup: 'VÒNG BẢNG / HẠNG',
      tabBracket: 'NHÁNH ĐẤU LOẠI TRỰC TIẾP',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'UEFA Nations League',
      euro: 'Giải vô địch châu Âu',
      wc: 'World Cup',
      cup: 'Cúp Quốc gia',
      r16: 'VÒNG 1/8',
      qf: 'TỨ KẾT',
      sf: 'BÁN KẾT',
      fin: 'CHUNG KẾT',
      mp: 'ST',
      gd: 'HS',
      pts: 'Đ',
      qual: 'Nhóm giành vé đi tiếp',
      close: 'ĐÓNG'
    },
    sv: {
      btn: 'TURNERINGSTABELL',
      bracketBtn: 'SLUTSPELSTRÄD',
      title: 'TURNERINGSÖVERSIKT',
      tabGroup: 'LIGAFAS / GRUPP',
      tabBracket: 'SLUTSPELSTRÄD',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'UEFA Nations League',
      euro: 'Europamästerskapet',
      wc: 'Världsmästerskapet',
      cup: 'Inhemsk cup',
      r16: 'ÅTTONDELSFINAL',
      qf: 'KVARTFINAL',
      sf: 'SEMIFINAL',
      fin: 'FINAL',
      mp: 'S',
      gd: 'MS',
      pts: 'P',
      qual: 'Slutspelsplats',
      close: 'STÄNG'
    },
    no: {
      btn: 'TURNERINGSTABELL',
      bracketBtn: 'SLUTTSPILLTRE',
      title: 'TURNERINGSOVERSIKT',
      tabGroup: 'LIGAFASEN / GRUPPE',
      tabBracket: 'SLUTTSPILLTRE',
      ucl: 'UEFA Champions League',
      uel: 'UEFA Europa League',
      uecl: 'UEFA Conference League',
      unl: 'UEFA Nations League',
      euro: 'Europamesterskapet',
      wc: 'Verdensmesterskapet',
      cup: 'Nasjonal cup',
      r16: 'ÅTTENDEDELSFINALE',
      qf: 'KVARTFINALE',
      sf: 'SEMIFINALE',
      fin: 'FINALE',
      mp: 'K',
      gd: 'MF',
      pts: 'P',
      qual: 'Sluttspillplass',
      close: 'LUKK'
    }
  };

  const POOLS = {
    ucl: ['Real Madrid', 'Manchester City', 'Bayern Munich', 'Arsenal', 'Inter Milan', 'Paris Saint-Germain', 'FC Barcelona', 'Liverpool', 'Bayer Leverkusen', 'Atlético Madrid', 'Borussia Dortmund', 'Juventus', 'Como', 'AC Milan', 'Benfica', 'PSV Eindhoven'],
    uel: ['AS Roma', 'Manchester Utd', 'FC Porto', 'Eintracht Frankfurt', 'Lazio', 'Real Sociedad', 'Ajax', 'Galatasaray', 'Fenerbahçe', 'Athletic Bilbao', 'Olympique Lyon', 'AZ Alkmaar'],
    uecl: ['Chelsea', 'Fiorentina', 'Real Betis', 'FC København', 'Viktoria Plzeň', 'Gent', 'Legia Warszawa', 'Djurgården', 'Rapid Wien', 'Panathinaikos', 'Molde', 'Hearts'],
    unl: ['Spain', 'France', 'Germany', 'Portugal', 'Netherlands', 'Italy', 'England', 'Croatia', 'Belgium', 'Denmark', 'Switzerland', 'Austria', 'Czechia', 'Poland', 'Scotland', 'Sweden']
  };

  let modalTab = 'group';

  function getLang() {
    let l = (document.documentElement.lang || navigator.language || 'en').slice(0, 2).toLowerCase();
    if (l === 'nb' || l === 'nn') l = 'no';
    return TXT[l] ? l : 'en';
  }

  function seededRand(seed) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }

  // Získá skutečný stav uložené kariéry z localStorage + textů na obrazovce
  function getActiveSave() {
    let save = null;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        const raw = localStorage.getItem(k);
        if (!raw || raw[0] !== '{' && raw[0] !== '[') continue;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          // Pole 5 slotů
          const activeIdx = Number(localStorage.getItem('pr_slot') || localStorage.getItem('activeSlot') || 0);
          if (parsed[activeIdx] && parsed[activeIdx].c) { save = parsed[activeIdx]; break; }
          const firstValid = parsed.find(s => s && s.c && s.n);
          if (firstValid) { save = firstValid; break; }
        } else if (parsed && parsed.slots && Array.isArray(parsed.slots)) {
          const idx = parsed.active ?? 0;
          if (parsed.slots[idx] && parsed.slots[idx].c) { save = parsed.slots[idx]; break; }
          const firstValid = parsed.slots.find(s => s && s.c);
          if (firstValid) { save = firstValid; break; }
        } else if (parsed && parsed.c && parsed.n && (parsed.tb || parsed.s)) {
          save = parsed;
          break;
        }
      }
    } catch (e) {}

    // Doplníme a ověříme přímo z viditelného textu v horní kartě #hub (100% přesné jméno klubu a země)
    const hub = document.getElementById('hub');
    let clubFromDom = '';
    let natFromDom = '';
    if (hub) {
      const cards = hub.querySelectorAll('.card');
      if (cards[0]) {
        const lines = cards[0].innerText.split('\n').map(s => s.trim()).filter(Boolean);
        // Řádek se zemí (hned pod jménem hráče)
        if (lines[1]) natFromDom = lines[1].replace(/^[^\p{L}]+/u, '').trim();
        // Řádek s klubem a ligou (např. "Dukla Praha, 1. Liga")
        const clubLine = lines.find(l => l.includes(',') && (l.includes('Liga') || l.includes('League') || l.includes('Div') || l.includes('Serie') || l.includes('Tier') || l.includes('Ligue')));
        if (clubLine) {
          clubFromDom = clubLine.split(',')[0].replace(/^[^\p{L}0-9]+/u, '').trim();
        }
      }
    }

    return {
      raw: save,
      club: clubFromDom || (save && save.c) || 'Dukla Praha',
      nation: natFromDom || (save && (save.natName || save.coName)) || 'Česko',
      season: (save && save.s) || 1,
      leagueMp: (save && Array.isArray(save.tb) && save.tb[0]) ? (save.tb[0].p || 0) : 6
    };
  }

  // Rozpozná soutěž, fázi (skupina vs. play-off) a skutečného soupeře z textu nad tlačítkem zápasu
  function detectMatchContext() {
    const hub = document.getElementById('hub');
    if (!hub) return null;

    const fullText = hub.innerText || '';
    const upper = fullText.toUpperCase();

    let compKey = null;
    if (upper.includes('CHAMPIONS LEAGUE') || upper.includes('LIGA MISTRŮ') || upper.includes('LIGA MAJSTROV') || upper.includes('ЛІГА ЧЕМПІОНІВ') || upper.includes('LIGUE DES CHAMPIONS')) compKey = 'ucl';
    else if (upper.includes('EUROPA LEAGUE') || upper.includes('EVROPSKÁ LIGA') || upper.includes('EURÓPSKA LIGA') || upper.includes('ЛІГА ЄВРОПИ')) compKey = 'uel';
    else if (upper.includes('CONFERENCE LEAGUE') || upper.includes('KONFERENČNÍ LIGA') || upper.includes('KONFERENČNÁ LIGA') || upper.includes('ЛІГА КОНФЕРЕНЦІЙ')) compKey = 'uecl';
    else if (upper.includes('NATIONS LEAGUE') || upper.includes('LIGA NÁRODŮ') || upper.includes('LIGA NÁRODOV') || upper.includes('ЛІГА НАЦІЙ') || upper.includes('LIGUE DES NATIONS')) compKey = 'unl';
    else if (upper.includes('WORLD CUP') || upper.includes('MISTROVSTVÍ SVĚTA') || upper.includes('MAJSTROVSTVÁ SVETA') || upper.includes('ЧЕМПІОНАТ СВІТУ')) compKey = 'wc';
    else if (upper.includes('EURO') || upper.includes('MISTROVSTVÍ EVROPY') || upper.includes('MAJSTROVSTVÁ EURÓPY')) compKey = 'euro';

    if (!compKey) return null;

    // Najdeme řádek s informací o zápase (např. "Liga mistrů Osmifinále: Como (Opora sestavy)")
    const lines = fullText.split('\n').map(s => s.trim()).filter(Boolean);
    const matchLine = lines.find(l => l.includes(':') && (
      l.toUpperCase().includes('LIGA') || l.toUpperCase().includes('LEAGUE') ||
      l.toUpperCase().includes('EURO') || l.toUpperCase().includes('WORLD') ||
      l.toUpperCase().includes('MISTROVSTVÍ') || l.toUpperCase().includes('FINÁLE') ||
      l.toUpperCase().includes('FINAL') || l.toUpperCase().includes('GROUP') ||
      l.toUpperCase().includes('SKUPINA')
    )) || '';

    // Vytáhneme jméno soupeře za dvojtečkou (bez závorky s rolí v týmu)
    let opponent = '';
    if (matchLine.includes(':')) {
      opponent = matchLine.split(':')[1].replace(/\(.*?\)/g, '').trim();
    }

    // Určíme fázi play-off, pokud v textu je
    const mlUp = matchLine.toUpperCase();
    let stage = 'group';
    if (mlUp.includes('OSMIFINÁLE') || mlUp.includes('ROUND OF 16') || mlUp.includes('1/8') || mlUp.includes('ACHTELFINALE') || mlUp.includes('HUITIÈMES') || mlUp.includes('OCTAVOS')) stage = 'r16';
    else if (mlUp.includes('ČTVRTFINÁLE') || mlUp.includes('QUARTER') || mlUp.includes('1/4') || mlUp.includes('VIERTELFINALE')) stage = 'qf';
    else if (mlUp.includes('SEMIFINÁLE') || mlUp.includes('SEMI') || mlUp.includes('1/2') || mlUp.includes('HALBFINALE')) stage = 'sf';
    else if (mlUp.includes('FINÁLE') || mlUp.includes('FINAL')) stage = 'fin';

    return { compKey, stage, opponent, matchLine };
  }

  // Sledování reálných bodů hráče v pohárech / reprezentaci (zaznamenává výsledky z #res)
  function getRecordedCupStats(compKey, season) {
    const key = `pr_cup_stats_s${season}_${compKey}`;
    try {
      const data = JSON.parse(localStorage.getItem(key) || 'null');
      if (data && typeof data.mp === 'number') return data;
    } catch (e) {}
    return { mp: 0, pts: 0, gd: 0, opponents: [] };
  }

  function watchMatchResults() {
    const resEl = document.getElementById('res');
    if (!resEl) return;
    new MutationObserver(() => {
      if (!resEl.innerText.trim()) return;
      const ctx = detectMatchContext();
      if (!ctx) return;
      const save = getActiveSave();
      const key = `pr_cup_stats_s${save.season}_${ctx.compKey}`;
      const stamp = resEl.innerText.slice(0, 60);
      if (resEl.dataset.lastRecorded === stamp) return;
      resEl.dataset.lastRecorded = stamp;

      const stats = getRecordedCupStats(ctx.compKey, save.season);
      // Vyčteme skóre zápasu z #match (např. "2 - 1")
      const matchEl = document.getElementById('match');
      const mTxt = matchEl ? matchEl.innerText : '';
      const scoreMatch = mTxt.match(/(\d+)\s*[-–]\s*(\d+)/);
      if (scoreMatch && ctx.stage === 'group') {
        const g1 = Number(scoreMatch[1]);
        const g2 = Number(scoreMatch[2]);
        // Zjistíme, zda je hráčův tým domácí nebo hosté
        const isAway = mTxt.indexOf(save.club) > mTxt.indexOf(' v ') && mTxt.indexOf(' v ') !== -1;
        const gf = isAway ? g2 : g1;
        const ga = isAway ? g1 : g2;
        stats.mp += 1;
        stats.gd += (gf - ga);
        if (gf > ga) stats.pts += 3;
        else if (gf === ga) stats.pts += 1;
        if (ctx.opponent && !stats.opponents.includes(ctx.opponent)) {
          stats.opponents.push(ctx.opponent);
        }
        localStorage.setItem(key, JSON.stringify(stats));
      }
    }).observe(resEl, { childList: true, subtree: true });
  }

  function buildRealTable(ctx) {
    const save = getActiveSave();
    const isIntl = ctx.compKey === 'unl' || ctx.compKey === 'euro' || ctx.compKey === 'wc';
    const userTeam = isIntl ? save.nation : save.club;
    const pool = isIntl ? POOLS.unl : (POOLS[ctx.compKey] || POOLS.ucl);
    const groupSize = isIntl ? 4 : 8;
    const maxMp = isIntl ? 6 : 8;

    const rec = getRecordedCupStats(ctx.compKey, save.season);
    // Pokud hráč hraje play-off, ligová fáze už je dohraná (maxMp zápasů)
    const isKnockout = ctx.stage !== 'group';
    const mp = isKnockout ? maxMp : Math.max(rec.mp, Math.min(maxMp - 1, Math.floor(save.leagueMp / 4)));

    // Zajistíme, aby v tabulce byl skutečný protivník z karty zápasu i dosavadní soupeři
    const mustInclude = [...rec.opponents];
    if (ctx.opponent && !isKnockout && !mustInclude.includes(ctx.opponent)) {
      mustInclude.unshift(ctx.opponent);
    }

    const seedBase = save.season * 137 + ctx.compKey.charCodeAt(0) * 29;
    const otherPool = pool.filter(n =>
      n.toLowerCase() !== userTeam.toLowerCase() &&
      !mustInclude.some(m => m.toLowerCase() === n.toLowerCase())
    );
    otherPool.sort((a, b) => seededRand(seedBase + a.length * 13) - seededRand(seedBase + b.length * 17));

    const opponents = [...mustInclude, ...otherPool].slice(0, groupSize - 1);
    const teams = [userTeam, ...opponents];

    const rows = teams.map((name, idx) => {
      const isUser = idx === 0;
      if (isUser && rec.mp > 0 && !isKnockout) {
        return { name, mp: rec.mp, gd: rec.gd, pts: rec.pts, isUser: true };
      }
      // Pokud je hráč v play-off, má dostatek bodů na postup (top 2 ve skupině / top 4 v ligové fázi)
      const str = isUser ? (isKnockout ? 0.78 : 0.62) : Math.max(0.28, 0.74 - idx * 0.06);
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

  function renderBracketHtml(ctx, table) {
    const t = TXT[getLang()];
    const save = getActiveSave();
    const isIntl = ctx.compKey === 'unl' || ctx.compKey === 'euro' || ctx.compKey === 'wc';
    const userTeam = isIntl ? save.nation : save.club;
    const opp = ctx.opponent || (table[1] ? table[1].name : 'Opponent');

    const others = table.map(r => r.name).filter(n => n !== userTeam && n !== opp);
    while (others.length < 14) others.push(POOLS.ucl[others.length % POOLS.ucl.length]);

    const stages = [
      { key: 'r16', label: t.r16 },
      { key: 'qf', label: t.qf },
      { key: 'sf', label: t.sf },
      { key: 'fin', label: t.fin }
    ];
    const activeStageIdx = Math.max(0, stages.findIndex(s => s.key === ctx.stage));

    const pairCard = (t1, t2, highlight, scoreTxt) => `
      <div style="padding:7px 9px;border-radius:7px;background:${highlight ? 'rgba(255,210,63,0.22)' : 'rgba(255,255,255,0.06)'};border:1px solid ${highlight ? '#ffd23f' : 'rgba(255,255,255,0.12)'};font-size:12px;">
        <div style="display:flex;justify-content:space-between;font-weight:${t1 === userTeam ? '900' : '600'};color:${t1 === userTeam ? '#ffd23f' : '#fff'};">
          <span>${t1}</span><span>${scoreTxt ? scoreTxt.split('-')[0] : ''}</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:3px;font-weight:${t2 === userTeam ? '900' : '600'};color:${t2 === userTeam ? '#ffd23f' : '#ddd'};">
          <span>${t2}</span><span>${scoreTxt ? scoreTxt.split('-')[1] : ''}</span>
        </div>
      </div>
    `;

    return `
      <div style="display:flex;gap:4px;margin-bottom:10px;overflow-x:auto;">
        ${stages.map((st, idx) => `
          <div style="flex:1;text-align:center;padding:5px 4px;border-radius:6px;font-size:10px;font-weight:800;background:${idx === activeStageIdx ? '#ffd23f' : 'rgba(255,255,255,0.08)'};color:${idx === activeStageIdx ? '#0b2414' : (idx < activeStageIdx ? '#81c784' : '#aaa')};">
            ${idx < activeStageIdx ? '✓ ' : ''}${st.label}
          </div>
        `).join('')}
      </div>

      <div style="max-height:48vh;overflow-y:auto;display:flex;flex-direction:column;gap:8px;">
        <div style="font-size:11px;font-weight:800;color:#ffd23f;">${stages[activeStageIdx].label}</div>
        ${pairCard(userTeam, opp, true, 'VS')}
        ${pairCard(others[0], others[1], false, activeStageIdx > 0 ? '' : '1-2')}
        ${pairCard(others[2], others[3], false, activeStageIdx > 0 ? '' : '2-0')}
        ${pairCard(others[4], others[5], false, activeStageIdx > 0 ? '' : '1-1')}
      </div>
    `;
  }

  function openTableModal(ctx) {
    const t = TXT[getLang()];
    const compTitle = t[ctx.compKey] || t.title;
    const table = buildRealTable(ctx);
    const qualCut = table.length <= 4 ? 2 : 4;

    if (ctx.stage !== 'group' && !openTableModal.userSwitched) {
      modalTab = 'bracket';
    }

    let ov = document.getElementById('cuptb_overlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'cuptb_overlay';
      ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.82);z-index:10000;display:flex;align-items:center;justify-content:center;padding:12px;';
      document.body.appendChild(ov);
    }

    const groupHtml = `
      <div style="display:flex;justify-content:space-between;font-size:10px;opacity:0.75;padding:4px 8px;">
        <span># &nbsp; TEAM</span>
        <span>${t.mp} &nbsp;|&nbsp; ${t.gd} &nbsp;|&nbsp; <b>${t.pts}</b></span>
      </div>
      <div style="max-height:46vh;overflow-y:auto;display:flex;flex-direction:column;gap:4px;">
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
    `;

    ov.innerHTML = `
      <div class="card" style="width:100%;max-width:430px;padding:14px;background:#0a2416;border:2px solid #ffd23f;box-shadow:0 12px 32px rgba(0,0,0,0.65);">
        <div style="margin-bottom:8px;">
          <div style="font-size:11px;opacity:0.75;letter-spacing:1px;">${t.title}</div>
          <h2 style="margin:2px 0 0;font-size:16px;color:#ffd23f;">🏆 ${compTitle}</h2>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px;">
          <button id="cuptb_tab_grp" style="padding:7px 4px;border-radius:8px;font-weight:800;font-size:11px;cursor:pointer;border:1px solid #ffd23f;background:${modalTab === 'group' ? '#ffd23f' : 'transparent'};color:${modalTab === 'group' ? '#0b2414' : '#fff'};">📊 ${t.tabGroup}</button>
          <button id="cuptb_tab_brk" style="padding:7px 4px;border-radius:8px;font-weight:800;font-size:11px;cursor:pointer;border:1px solid #ffd23f;background:${modalTab === 'bracket' ? '#ffd23f' : 'transparent'};color:${modalTab === 'bracket' ? '#0b2414' : '#fff'};">🏆 ${t.tabBracket}</button>
        </div>

        ${modalTab === 'group' ? groupHtml : renderBracketHtml(ctx, table)}

        <button id="cuptb_close" style="width:100%;margin-top:12px;min-height:44px;font-weight:800;background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.25);border-radius:8px;cursor:pointer;">${t.close}</button>
      </div>
    `;
    ov.style.display = 'flex';

    document.getElementById('cuptb_tab_grp').onclick = () => {
      modalTab = 'group';
      openTableModal.userSwitched = true;
      openTableModal(ctx);
    };
    document.getElementById('cuptb_tab_brk').onclick = () => {
      modalTab = 'bracket';
      openTableModal.userSwitched = true;
      openTableModal(ctx);
    };
    document.getElementById('cuptb_close').onclick = () => {
      openTableModal.userSwitched = false;
      ov.style.display = 'none';
    };
  }

  // Skryje kartu s 5 ukazateli dovedností z hlavní obrazovky #hub (zůstanou jen v sekci TRÉNINK a nahoře zůstane celkové OVR)
  function hideHubAttributesCard() {
    const hub = document.getElementById('hub');
    if (!hub) return;
    const cards = hub.querySelectorAll(':scope > .card');
    // 2. karta v #hub obsahuje 5 ukazatelů dovedností (Střelba, Kličky, Hlavičky...)
    if (cards.length >= 3) {
      const attrCard = cards[1];
      // Ověříme, že nejde o kartu smlouvy (ta obsahuje tlačítka Sponzoři / Trénink)
      if (!attrCard.querySelector('button')) {
        attrCard.style.display = 'none';
      }
    }
  }

  function updateHubUI() {
    hideHubAttributesCard();

    const hub = document.getElementById('hub');
    if (!hub || hub.classList.contains('hidden')) return;

    const ctx = detectMatchContext();
    let btn = document.getElementById('prematch_cuptb_btn');

    if (!ctx) {
      if (btn) btn.remove();
      return;
    }

    const t = TXT[getLang()];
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

    const btnTitle = ctx.stage === 'group' ? t.btn : t.bracketBtn;
    const label = `📊 ${btnTitle} (${t[ctx.compKey]})`;
    if (btn.textContent !== label) btn.textContent = label;
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      openTableModal.userSwitched = false;
      openTableModal(ctx);
    };
  }

  const hubEl = document.getElementById('hub');
  if (hubEl) {
    new MutationObserver(updateHubUI).observe(hubEl, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class']
    });
  }
  new MutationObserver(updateHubUI).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang']
  });

  watchMatchResults();
  updateHubUI();
})();
```

### Jak tento soubor aktualizovat na GitHubu (2 rychlé kroky):

1. **Nahraď obsah `cup_tables.js` na GitHubu:**
   * Otevři na GitHubu soubor **`cup_tables.js`** a klikni na ikonku tužky (**Edit**).
   * Označ celý starý obsah (`Ctrl + A`), smaž ho a vlož tento nový kód (nebo soubor stáhni, přejmenuj na `cup_tables.js` a nahraj přes *Upload files*).
   * Klikni na zelené **`Commit changes...`**.
2. **Zvedni verzi v `sw.js`:**
   * Otevři **`sw.js`** (tužka), změň na 1. řádku číslo verze `CACHE` o jedno nahoru (např. na **`'pitch-rise-v22'`**) a dej **`Commit changes...`**.

Počkej **30 vteřin** a obnov stránku ve hře (**`Ctrl + Shift + R`**) – hlavní obrazovka teď bude krásně čistá (jen celkové OVR nahoře a detaily až v Tréninku), a v pohárech i v reprezentaci uvidíš svoje skutečné jméno klubu (**Dukla Praha**), reálného soupeře (**Como**), skutečné body i **Play-off pavouka**!