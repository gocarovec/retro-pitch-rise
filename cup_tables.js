/* Pitch Rise – Reálné pohárové tabulky, Play-off pavouk a přesun 5 dovedností do Kariéry */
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
      skillsTitle: 'PLAYER ATTRIBUTES',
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
      skillsTitle: 'DOVEDNOSTI HRÁČE',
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
      skillsTitle: 'ZRUČNOSTI HRÁČA',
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
      skillsTitle: 'SPIELERATTRIBUTE',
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
      skillsTitle: 'ATTRIBUTS DU JOUEUR',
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
      skillsTitle: 'ATRIBUTOS DEL JUGADOR',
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
      skillsTitle: 'ATRIBUTOS DO JOGADOR',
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
      skillsTitle: 'НАВИЧКИ ГРАВЦЯ',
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
      skillsTitle: 'ATRYBUTY ZAWODNIKA',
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
      skillsTitle: 'УМЕНИЯ НА ИГРАЧА',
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
      skillsTitle: 'ATTRIBUTI GIOCATORE',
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
      skillsTitle: 'CHỈ SỐ CẦU THỦ',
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
      skillsTitle: 'SPELARATTRIBUT',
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
      skillsTitle: 'SPILLERATTRIBUTTER',
      close: 'LUKK'
    }
  };

  const POOLS = {
    ucl: ['Real Madrid', 'Manchester City', 'Bayern Munich', 'Arsenal', 'Inter Milan', 'Paris Saint-Germain', 'FC Barcelona', 'Liverpool', 'Bayer Leverkusen', 'Atlético Madrid', 'Borussia Dortmund', 'Juventus', 'Como', 'AC Milan', 'Benfica', 'PSV Eindhoven'],
    uel: ['AS Roma', 'Manchester Utd', 'FC Porto', 'Eintracht Frankfurt', 'Lazio', 'Real Sociedad', 'Ajax', 'Galatasaray', 'Fenerbahçe', 'Athletic Bilbao', 'Olympique Lyon', 'AZ Alkmaar'],
    uecl: ['Chelsea', 'Fiorentina', 'Real Betis', 'FC København', 'Viktoria Plzeň', 'Gent', 'Legia Warszawa', 'Djurgården', 'Rapid Wien', 'Panathinaikos', 'Molde', 'Hearts'],
    unl: ['Španělsko', 'Francie', 'Německo', 'Portugalsko', 'Nizozemsko', 'Itálie', 'Anglie', 'Chorvatsko', 'Belgie', 'Dánsko', 'Švýcarsko', 'Rakousko', 'Česko', 'Polsko', 'Skotsko', 'Maďarsko']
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

  function getActiveSave() {     if (window.PR && PR.P) { const P = PR.P; return { raw: P, club: P.club.n, nation: P.nat.replace(/^\S+\s+/, ''), season: P.season, leagueMp: (PR.L && PR.L.t[0]) ? (PR.L.t[0].P || 0) : 0 }; }
    let save = null;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        const raw = localStorage.getItem(k);
        if (!raw || (raw[0] !== '{' && raw[0] !== '[')) continue;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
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

    const hub = document.getElementById('hub');
    let clubFromDom = '';
    let natFromDom = '';
    if (hub) {
      const cards = hub.querySelectorAll('.card');
      if (cards[0]) {
        const lines = cards[0].innerText.split('\n').map(s => s.trim()).filter(Boolean);
        if (lines[1]) natFromDom = lines[1].replace(/^[^\p{L}]+/u, '').trim();
        const clubLine = lines.find(l => l.includes(','));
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

    const lines = fullText.split('\n').map(s => s.trim()).filter(Boolean);
    const matchLine = lines.find(l => l.includes(':') && (
      l.toUpperCase().includes('LIGA') || l.toUpperCase().includes('LEAGUE') ||
      l.toUpperCase().includes('EURO') || l.toUpperCase().includes('WORLD') ||
      l.toUpperCase().includes('MISTROVSTVÍ') || l.toUpperCase().includes('FINÁLE') ||
      l.toUpperCase().includes('FINAL') || l.toUpperCase().includes('GROUP') ||
      l.toUpperCase().includes('SKUPINA')
    )) || '';

    let opponent = '';
    if (matchLine.includes(':')) {
      opponent = matchLine.split(':')[1].replace(/\(.*?\)/g, '').trim();
    }

    const mlUp = matchLine.toUpperCase();
    let stage = 'group';
    if (mlUp.includes('OSMIFINÁLE') || mlUp.includes('ROUND OF 16') || mlUp.includes('1/8') || mlUp.includes('ACHTELFINALE') || mlUp.includes('HUITIÈMES') || mlUp.includes('OCTAVOS')) stage = 'r16';
    else if (mlUp.includes('ČTVRTFINÁLE') || mlUp.includes('QUARTER') || mlUp.includes('1/4') || mlUp.includes('VIERTELFINALE')) stage = 'qf';
    else if (mlUp.includes('SEMIFINÁLE') || mlUp.includes('SEMI') || mlUp.includes('1/2') || mlUp.includes('HALBFINALE')) stage = 'sf';
    else if (mlUp.includes('FINÁLE') || mlUp.includes('FINAL')) stage = 'fin';

    return { compKey, stage, opponent, matchLine };
  }

  function getRecordedCupStats(compKey, season){
  const slot=(window.PR&&PR.AS!=null)?PR.AS:-1;
  if(slot<0)return{mp:0,pts:0,gd:0,opponents:[]};
  const key=`pr_cup_stats_${slot}_s${season}_${compKey}`;
  try{
    const data=JSON.parse(localStorage.getItem(key)||'null');
    if(data&&typeof data.mp==='number')return data;
  }catch(e){}
  return{mp:0,pts:0,gd:0,opponents:[]};
}
  function watchMatchResults(){
  // Zápis jen z herního stavu; žádný MutationObserver nad #res.
  let lastAp=-1;
  setInterval(()=>{
    const P=window.PR&&PR.P;
    if(!P||P.ap===lastAp)return;
    lastAp=P.ap;
    if(!P.lastCup)return;            // hra nastaví P.lastCup při konci zápasu (viz 1c)
    const r=P.lastCup;               // {comp, stage, gf, ga, opp, season}
    if(r.stage!=='group')return;
    const slot=PR.AS;
    if(slot==null||slot<0)return;
    const key=`pr_cup_stats_${slot}_s${r.season}_${r.comp}`;
    const s=getRecordedCupStats(r.comp,r.season);
    s.mp+=1;s.gd+=(r.gf-r.ga);
    s.pts+=r.gf>r.ga?3:r.gf===r.ga?1:0;
    if(r.opp&&!s.opponents.includes(r.opp))s.opponents.push(r.opp);
    try{localStorage.setItem(key,JSON.stringify(s))}catch(e){}
    P.lastCup=null;
  },500);
}
function leagueClubPool(comp, userClub, userCountry){
  // vrací pole 36 názvů klubů; hráčův klub je vždy zařazen
  const seen=new Set();
  const out=[];
  const add=n=>{
    if(!n)return;
    const k=n.trim();
    if(!k||seen.has(k))return;
    seen.add(k);out.push(k);
  };
  add(userClub);
  // tier 1 hráčovy země a pak tier 1 ostatních zemí podle pořadí BASE_UEFA
  const order=(typeof BASE_UEFA!=='undefined'?BASE_UEFA:[]).map(u=>u.code);
  const idxList=order.map(c=>CT_CODE.indexOf(c)).filter(i=>i>=0);
  idxList.forEach(ci=>{
    if(out.length>=36)return;
    const list=(RC[ci+'-1']||'').split(',');
    list.forEach(add);
  });
  // doplnění z POOLS (záloha), pokud pořád chybí
  Object.values(POOLS).flat().forEach(add);
  // poslední pojistka: uměle pojmenované kluby (jen pokud zdroje nestačí)
  let fill=1;
  while(out.length<36)add(`${comp.toUpperCase()} klub ${fill++}`);
  return out.slice(0,36);
}

function buildLeaguePhase(comp,save){
  const teams=leagueClubPool(comp,save.club,save.nation);
  const seed=save.season*137+comp.length*29;
  const rows=teams.map((name,i)=>{
    // síla podle pořadí zdroje: nejdřív nejsilnější kluby (RC je seřazený od nejsilnějšího)
    const str=Math.max(.2,.85-i*.018)+(seededRand(seed+i*7)-.5)*.1;
    let pts=0,gd=0;
    for(let m=1;m<=8;m++){
      const r=seededRand(seed+i*31+m*17);
      if(r<str*.6){pts+=3;gd+=1+Math.floor(seededRand(seed+m+i)*2)}
      else if(r<str*.6+.22)pts+=1;
      else gd-=1+Math.floor(seededRand(seed+m*3+i)*2);
    }
    return{name,pts,gd,isUser:name===save.club};
  });
  rows.sort((a,b)=>b.pts-a.pts||b.gd-a.gd);
  rows.forEach((r,i)=>r.rank=i+1);
  return rows;
}
  function buildRealTable(ctx) {
  const save = getActiveSave();
  const isEuro = ctx.compKey === 'ucl' || ctx.compKey === 'uel' || ctx.compKey === 'uecl';
  const isIntl = ctx.compKey === 'unl' || ctx.compKey === 'euro' || ctx.compKey === 'wc';

  // Evropské soutěže: 36týmová ligová fáze
  if (isEuro) {
    const teams = leagueClubPool(ctx.compKey, save.club, save.nation);
    const seed = save.season * 137 + ctx.compKey.charCodeAt(0) * 29;
    const rec = getRecordedCupStats('ucl', save.season);
    const leagueMp = ctx.compKey === 'uecl' ? 6 : 8;
    const rows = teams.map((name, i) => {
      const isUser = name === save.club;
      if (isUser && rec.mp > 0) {
        return { name, mp: rec.mp, gd: rec.gd, pts: rec.pts, isUser: true };
      }
      const str = Math.max(0.2, 0.85 - i * 0.018) + (seededRand(seed + i * 7) - 0.5) * 0.1;
      let pts = 0, gd = 0;
      for (let m = 1; m <= leagueMp; m++) {
        const r = seededRand(seed + i * 31 + m * 17);
        if (r < str * 0.6) { pts += 3; gd += 1 + Math.floor(seededRand(seed + m + i) * 2); }
        else if (r < str * 0.6 + 0.22) pts += 1;
        else gd -= 1 + Math.floor(seededRand(seed + m * 3 + i) * 2);
      }
      return { name, mp: leagueMp, gd, pts, isUser };
    });
    rows.sort((a, b) => b.pts - a.pts || b.gd - a.gd);
    return rows;
  }

  // Ostatní soutěže: původní logika (beze změny)
  const userTeam = isIntl ? save.nation : save.club;
  const pool = isIntl ? POOLS.unl : (POOLS[ctx.compKey] || POOLS.ucl);
  const groupSize = isIntl ? 4 : 8;
  const maxMp = isIntl ? 6 : 8;

  const rec = getRecordedCupStats(ctx.compKey, save.season);
  const isKnockout = ctx.stage !== 'group';
  const mp = isKnockout ? maxMp : Math.max(rec.mp, Math.min(maxMp - 1, Math.floor(save.leagueMp / 4)));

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
    const str = isUser ? (isKnockout ? 0.78 : 0.62) : Math.max(0.28, 0.74 - idx * 0.06);
    let pts = 0, gd = 0;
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
    while (others.length < 14) others.push((isIntl ? POOLS.unl : POOLS.ucl)[others.length % POOLS.ucl.length]);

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

  // Přesune kartu s 5 ukazateli dovedností z hlavní obrazovky (#hub) do záložky KARIÉRA (#season)
  function syncSkillsToCareer() {
    const hub = document.getElementById('hub');
    const seasonSec = document.getElementById('table');
    if (!hub) return;

    let savedSkillsHtml = '';
    const cards = hub.querySelectorAll('.card');
    cards.forEach(c => {
      // Karta s 5 dovednostmi obsahuje 5 ukazatelů (.bar / progress) a nemá v sobě tlačítka
      const bars = c.querySelectorAll('.bar, [style*="width:"][style*="%"]');
      if (!c.querySelector('button') && bars.length >= 5) {
        savedSkillsHtml = c.innerHTML;
        c.style.display = 'none';
      }
    });

    // Vložíme kartu 5 dovedností dovnitř obrazovky KARIÉRA (#season)
    if (seasonSec && !seasonSec.classList.contains('hidden') && savedSkillsHtml) {
      let careerBox = document.getElementById('career_skills_card');
      if (!careerBox) {
        careerBox = document.createElement('div');
        careerBox.id = 'career_skills_card';
        careerBox.className = 'card';
        careerBox.style.marginBottom = '10px';
        const firstCard = seasonSec.querySelector('.card');
        if (firstCard && firstCard.nextSibling) {
          seasonSec.insertBefore(careerBox, firstCard.nextSibling);
        } else {
          seasonSec.prepend(careerBox);
        }
      }
      const t = TXT[getLang()];
      const html = `<h3 style="margin:0 0 8px;font-size:13px;color:#ffd23f;">⚡ ${t.skillsTitle}</h3>` + savedSkillsHtml;
      if (careerBox.dataset.h !== html) { careerBox.dataset.h = html; careerBox.innerHTML = html; }
    }
  }

  function updateHubUI() {
    syncSkillsToCareer();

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

  document.addEventListener('pr:screen', () => requestAnimationFrame(updateHubUI));
  document.addEventListener('pr:lang', () => requestAnimationFrame(updateHubUI));

  watchMatchResults();
  updateHubUI();
  function recordLastCup(){
  const P=window.PR&&PR.P; if(!P||!P.lastCup)return;
  const r=P.lastCup; P.lastCup=null;
  if(r.stage!=='group'||PR.AS==null||PR.AS<0)return;
  const s=getRecordedCupStats(r.comp,r.season);
  s.mp+=1; s.gd+=(r.gf-r.ga); s.pts+=r.gf>r.ga?3:r.gf===r.ga?1:0;
  if(r.opp&&!s.opponents.includes(r.opp))s.opponents.push(r.opp);
  try{localStorage.setItem(`pr_cup_stats_${PR.AS}_s${r.season}_${r.comp}`,JSON.stringify(s))}catch(e){}
}
window.PR_TABLE={buildRealTable,getActiveSave,rec:recordLastCup};
})();
