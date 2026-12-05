/* Pitch Rise – Oficiální názvy lig, pohárů, překlady reprezentací a Síň slávy (bez zamrzání) */
(() => {
  'use strict';

  const OFFICIAL_COMPETITIONS = {
    cz: {
      tiers: ['Chance Liga', 'Chance Národní Liga', 'ČFL / MSFL', '4. Česká fotbalová liga (Divize)'],
      cup: 'MOL Cup',
      leagueCup: 'Ligový pohár',
      superCup: 'Československý Superpohár'
    },
    en: {
      tiers: ['Premier League', 'EFL Championship', 'EFL League One', 'EFL League Two'],
      cup: 'Emirates FA Cup',
      leagueCup: 'Carabao Cup',
      superCup: 'FA Community Shield'
    },
    es: {
      tiers: ['LaLiga EA Sports', 'LaLiga Hypermotion', 'Primera Federación', 'Segunda Federación'],
      cup: 'Copa del Rey',
      leagueCup: 'Copa de la Liga',
      superCup: 'Supercopa de España'
    },
    it: {
      tiers: ['Serie A Enilive', 'Serie BKT', 'Serie C NOW', 'Serie D'],
      cup: 'Coppa Italia Frecciarossa',
      leagueCup: 'Coppa di Lega',
      superCup: 'Supercoppa Italiana'
    },
    de: {
      tiers: ['Bundesliga', '2. Bundesliga', '3. Liga', 'Regionalliga'],
      cup: 'DFB-Pokal',
      leagueCup: 'DFL-Ligapokal',
      superCup: 'DFL-Supercup'
    },
    fr: {/* Pitch Rise – Oficiální názvy lig, pohárů, překlady reprezentací a Síň slávy (bez zamrzání) */
(() => {
  'use strict';

  const OFFICIAL_COMPETITIONS = {
    cz: {
      tiers: ['Chance Liga', 'Chance Národní Liga', 'ČFL / MSFL', '4. Česká fotbalová liga (Divize)'],
      cup: 'MOL Cup',
      leagueCup: 'Ligový pohár',
      superCup: 'Československý Superpohár'
    },
    en: {
      tiers: ['Premier League', 'EFL Championship', 'EFL League One', 'EFL League Two'],
      cup: 'Emirates FA Cup',
      leagueCup: 'Carabao Cup',
      superCup: 'FA Community Shield'
    },
    es: {
      tiers: ['LaLiga EA Sports', 'LaLiga Hypermotion', 'Primera Federación', 'Segunda Federación'],
      cup: 'Copa del Rey',
      leagueCup: 'Copa de la Liga',
      superCup: 'Supercopa de España'
    },
      tiers: ["Ligue 1 McDonald's", 'Ligue 2 BKT', 'Championnat National', 'National 2'],
      cup: 'Coupe de France',
      leagueCup: 'Coupe de la Ligue',
      superCup: 'Trophée des Champions'
    },
    nl: {
      tiers: ['Eredivisie', 'Keuken Kampioen Divisie', 'Tweede Divisie', 'Derde Divisie'],
      cup: 'TOTO KNVB Beker',
      leagueCup: 'League Cup',
      superCup: 'Johan Cruijff Schaal'
    },
    pt: {
      tiers: ['Liga Portugal Betclic', 'Liga Portugal 2 Meu Super', 'Liga 3', 'Campeonato de Portugal'],
      cup: 'Taça de Portugal Generali',
      leagueCup: 'Allianz Cup',
      superCup: 'Supertaça Cândido de Oliveira'
    },
    be: {
      tiers: ['Jupiler Pro League', 'Challenger Pro League', 'Eerste Nationale', 'Tweede Afdeling'],
      cup: 'Croky Cup',
      leagueCup: 'League Cup',
      superCup: 'Belgian Super Cup'
    },
    tr: {
      tiers: ['Trendyol Süper Lig', 'Trendyol 1. Lig', 'Nesine 2. Lig', 'Nesine 3. Lig'],
      cup: 'Ziraat Türkiye Kupası',
      leagueCup: 'League Cup',
      superCup: 'Turkcell Süper Kupa'
    },
    sc: {
      tiers: ['William Hill Premiership', 'William Hill Championship', 'William Hill League One', 'William Hill League Two'],
      cup: 'Scottish Gas Scottish Cup',
      leagueCup: 'Premier Sports Cup',
      superCup: 'Scottish Super Cup'
    },
    at: {
      tiers: ['ADMIRAL Bundesliga', 'ADMIRAL 2. Liga', 'Regionalliga', 'Landesliga'],
      cup: 'UNIQA ÖFB Cup',
      leagueCup: 'League Cup',
      superCup: 'ÖFB-Supercup'
    },
    ch: {
      tiers: ['Credit Suisse Super League', 'dieci Challenge League', 'Hoval Promotion League', '1. Liga Classic'],
      cup: 'Schweizer Cup',
      leagueCup: 'League Cup',
      superCup: 'Swiss Super Cup'
    },
    gr: {
      tiers: ['Stoiximan Super League', 'Super League 2', 'Gamma Ethniki', 'EPS Regional League'],
      cup: 'Greek Football Cup',
      leagueCup: 'League Cup',
      superCup: 'Greek Super Cup'
    },
    dk: {
      tiers: ['3F Superliga', 'NordicBet Liga', '2. Division', '3. Division'],
      cup: 'Oddset Pokalen',
      leagueCup: 'League Cup',
      superCup: 'Danish Super Cup'
    }
  };

  const HALL_TXT = {
    en: {
      natCup: 'National Cup',
      leagueCup: 'League Cup',
      natSuper: 'National Super Cup',
      uefaSuper: 'UEFA Super Cup',
      locked: 'Locked',
      uefaSuperHint: 'Win the Champions League or Europa League, then you will play in the UEFA Super Cup.',
      close: 'CLOSE'
    },
    cs: {
      natCup: 'Národní pohár',
      leagueCup: 'Ligový pohár',
      natSuper: 'Národní Superpohár',
      uefaSuper: 'Superpohár UEFA',
      locked: 'Zamčeno',
      uefaSuperHint: 'Vyhraj Ligu mistrů nebo Evropskou ligu, pak se zúčastníš Superpoháru UEFA.',
      close: 'ZAVŘÍT'
    },
    sk: {
      natCup: 'Národný pohár',
      leagueCup: 'Ligový pohár',
      natSuper: 'Národný Superpohár',
      uefaSuper: 'Superpohár UEFA',
      locked: 'Zamknuté',
      uefaSuperHint: 'Vyhraj Ligu majstrov alebo Európsku ligu, potom sa zúčastníš Superpohára UEFA.',
      close: 'ZAVRIEŤ'
    },
    de: {
      natCup: 'Nationaler Pokal',
      leagueCup: 'Ligapokal',
      natSuper: 'Nationaler Supercup',
      uefaSuper: 'UEFA-Superpokal',
      locked: 'Gesperrt',
      uefaSuperHint: 'Gewinne die Champions League oder Europa League, um am UEFA-Superpokal teilzunehmen.',
      close: 'SCHLIESSEN'
    },
    fr: {
      natCup: 'Coupe Nationale',
      leagueCup: 'Coupe de la Ligue',
      natSuper: 'Supercoupe Nationale',
      uefaSuper: 'Supercoupe de l’UEFA',
      locked: 'Verrouillé',
      uefaSuperHint: 'Remportez la Ligue des Champions ou la Ligue Europa pour participer à la Supercoupe de l’UEFA.',
      close: 'FERMER'
    },
    es: {
      natCup: 'Copa Nacional',
      leagueCup: 'Copa de la Liga',
      natSuper: 'Supercopa Nacional',
      uefaSuper: 'Supercopa de la UEFA',
      locked: 'Bloqueado',
      uefaSuperHint: 'Gana la Champions League o la Europa League para disputar la Supercopa de la UEFA.',
      close: 'CERRAR'
    },
    pt: {
      natCup: 'Taça Nacional',
      leagueCup: 'Taça da Liga',
      natSuper: 'Supertaça Nacional',
      uefaSuper: 'Supertaça Europeia',
      locked: 'Bloqueado',
      uefaSuperHint: 'Vence a Liga dos Campeões ou a Liga Europa para participares na Supertaça Europeia.',
      close: 'FECHAR'
    },
    uk: {
      natCup: 'Національний кубок',
      leagueCup: 'Кубок ліги',
      natSuper: 'Національний Суперкубок',
      uefaSuper: 'Суперкубок УЄФА',
      locked: 'Заблоковано',
      uefaSuperHint: 'Виграй Лігу чемпіонів або Лігу Європи, щоб зіграти в Суперкубку УЄФА.',
      close: 'ЗАКРИТИ'
    },
    pl: {
      natCup: 'Puchar Krajowy',
      leagueCup: 'Puchar Ligi',
      natSuper: 'Superpuchar Krajowy',
      uefaSuper: 'Superpuchar UEFA',
      locked: 'Zablokowane',
      uefaSuperHint: 'Wygraj Ligę Mistrzów lub Ligę Europy, aby zagrać w Superpucharze UEFA.',
      close: 'ZAMKNIJ'
    },
    bg: {
      natCup: 'Национална купа',
      leagueCup: 'Купа на лигата',
      natSuper: 'Национална Суперкупа',
      uefaSuper: 'Суперкупа на УЕФА',
      locked: 'Заключено',
      uefaSuperHint: 'Спечели Шампионската лига или Лига Европа, за да участваш за Суперкупата на УЕФА.',
      close: 'ЗАТВОРИ'
    },
    it: {
      natCup: 'Coppa Nazionale',
      leagueCup: 'Coppa di Lega',
      natSuper: 'Supercoppa Nazionale',
      uefaSuper: 'Supercoppa UEFA',
      locked: 'Bloccato',
      uefaSuperHint: 'Vinci la Champions League o l’Europa League per partecipare alla Supercoppa UEFA.',
      close: 'CHIUDI'
    },
    vi: {
      natCup: 'Cúp Quốc gia',
      leagueCup: 'Cúp Liên đoàn',
      natSuper: 'Siêu cúp Quốc gia',
      uefaSuper: 'Siêu cúp UEFA',
      locked: 'Đã khóa',
      uefaSuperHint: 'Vô địch Champions League hoặc Europa League để tham dự Siêu cúp UEFA.',
      close: 'ĐÓNG'
    },
    sv: {
      natCup: 'Inhemsk cup',
      leagueCup: 'Ligacupen',
      natSuper: 'Inhemsk Supercup',
      uefaSuper: 'UEFA Super Cup',
      locked: 'Låst',
      uefaSuperHint: 'Vinn Champions League eller Europa League för att spela i UEFA Super Cup.',
      close: 'STÄNG'
    },
    no: {
      natCup: 'Nasjonal cup',
      leagueCup: 'Ligacupen',
      natSuper: 'Nasjonal Supercup',
      uefaSuper: 'UEFA Super Cup',
      locked: 'Låst',
      uefaSuperHint: 'Vinn Champions League eller Europa League for å delta i UEFA Super Cup.',
      close: 'LUKK'
    }
  };

  const NAT_NAMES = {
    Spain:       { cs: 'Španělsko', sk: 'Španielsko', de: 'Spanien', fr: 'Espagne', es: 'España', pt: 'Espanha', pl: 'Hiszpania', uk: 'Іспанія', bg: 'Испания', it: 'Spagna', vi: 'Tây Ban Nha', sv: 'Spanien', no: 'Spania' },
    France:      { cs: 'Francie', sk: 'Francúzsko', de: 'Frankreich', fr: 'France', es: 'Francia', pt: 'França', pl: 'Francja', uk: 'Франція', bg: 'Франция', it: 'Francia', vi: 'Pháp', sv: 'Frankrike', no: 'Frankrike' },
    Germany:     { cs: 'Německo', sk: 'Nemecko', de: 'Deutschland', fr: 'Allemagne', es: 'Alemania', pt: 'Alemanha', pl: 'Niemcy', uk: 'Німеччина', bg: 'Германия', it: 'Germania', vi: 'Đức', sv: 'Tyskland', no: 'Tyskland' },
    Italy:       { cs: 'Itálie', sk: 'Taliansko', de: 'Italien', fr: 'Italie', es: 'Italia', pt: 'Itália', pl: 'Włochy', uk: 'Італія', bg: 'Италия', it: 'Italia', vi: 'Ý', sv: 'Italien', no: 'Italia' },
    Portugal:    { cs: 'Portugalsko', sk: 'Portugalsko', de: 'Portugal', fr: 'Portugal', es: 'Portugal', pt: 'Portugal', pl: 'Portugalia', uk: 'Португалія', bg: 'Португалия', it: 'Portogallo', vi: 'Bồ Đào Nha', sv: 'Portugal', no: 'Portugal' },
    Belgium:     { cs: 'Belgie', sk: 'Belgicko', de: 'Belgien', fr: 'Belgique', es: 'Bélgica', pt: 'Bélgica', pl: 'Belgia', uk: 'Бельгія', bg: 'Белгия', it: 'Belgio', vi: 'Bỉ', sv: 'Belgien', no: 'Belgia' },
    Netherlands: { cs: 'Nizozemsko', sk: 'Holandsko', de: 'Niederlande', fr: 'Pays-Bas', es: 'Países Bajos', pt: 'Países Baixos', pl: 'Holandia', uk: 'Нідерланди', bg: 'Нидерландия', it: 'Paesi Bassi', vi: 'Hà Lan', sv: 'Nederländerna', no: 'Nederland' },
    Croatia:     { cs: 'Chorvatsko', sk: 'Chorvátsko', de: 'Kroatien', fr: 'Croatie', es: 'Croacia', pt: 'Croácia', pl: 'Chorwacja', uk: 'Хорватія', bg: 'Хърватия', it: 'Croazia', vi: 'Croatia', sv: 'Kroatien', no: 'Kroatia' },
    England:     { cs: 'Anglie', sk: 'Anglicko', de: 'England', fr: 'Angleterre', es: 'Inglaterra', pt: 'Inglaterra', pl: 'Anglia', uk: 'Англія', bg: 'Англия', it: 'Inghilterra', vi: 'Anh', sv: 'England', no: 'England' },
    Czechia:     { cs: 'Česko', sk: 'Česko', de: 'Tschechien', fr: 'Tchéquie', es: 'Chequia', pt: 'Chéquia', pl: 'Czechy', uk: 'Чехія', bg: 'Чехия', it: 'Cechia', vi: 'Séc', sv: 'Tjeckien', no: 'Tsjekkia' },
    Scotland:    { cs: 'Skotsko', sk: 'Škótsko', de: 'Schottland', fr: 'Écosse', es: 'Escocia', pt: 'Escócia', pl: 'Szkocja', uk: 'Шотландія', bg: 'Шотландия', it: 'Scozia', vi: 'Scotland', sv: 'Skottland', no: 'Skottland' },
    Austria:     { cs: 'Rakousko', sk: 'Rakúsko', de: 'Österreich', fr: 'Autriche', es: 'Austria', pt: 'Áustria', pl: 'Austria', uk: 'Австрія', bg: 'Австрия', it: 'Austria', vi: 'Áo', sv: 'Österrike', no: 'Østerrike' },
    Switzerland: { cs: 'Švýcarsko', sk: 'Švajčiarsko', de: 'Schweiz', fr: 'Suisse', es: 'Suiza', pt: 'Suíça', pl: 'Szwajcaria', uk: 'Швейцарія', bg: 'Швейцария', it: 'Svizzera', vi: 'Thụy Sĩ', sv: 'Schweiz', no: 'Sveits' },
    Greece:      { cs: 'Řecko', sk: 'Grécko', de: 'Griechenland', fr: 'Grèce', es: 'Grecia', pt: 'Grécia', pl: 'Grecja', uk: 'Греція', bg: 'Гърция', it: 'Grecia', vi: 'Hy Lạp', sv: 'Grekland', no: 'Hellas' },
    Denmark:     { cs: 'Dánsko', sk: 'Dánsko', de: 'Dänemark', fr: 'Danemark', es: 'Dinamarca', pt: 'Dinamarca', pl: 'Dania', uk: 'Данія', bg: 'Дания', it: 'Danimarca', vi: 'Đan Mạch', sv: 'Danmark', no: 'Danmark' },
    Poland:      { cs: 'Polsko', sk: 'Poľsko', de: 'Polen', fr: 'Pologne', es: 'Polonia', pt: 'Polónia', pl: 'Polska', uk: 'Польща', bg: 'Полша', it: 'Polonia', vi: 'Ba Lan', sv: 'Polen', no: 'Polen' },
    Turkey:      { cs: 'Turecko', sk: 'Turecko', de: 'Türkei', fr: 'Turquie', es: 'Turquía', pt: 'Turquia', pl: 'Turcja', uk: 'Туреччина', bg: 'Турция', it: 'Turchia', vi: 'Thổ Nhĩ Kỳ', sv: 'Turkiet', no: 'Tyrkia' },
    Ukraine:     { cs: 'Ukrajina', sk: 'Ukrajina', de: 'Ukraine', fr: 'Ukraine', es: 'Ucrania', pt: 'Ucrânia', pl: 'Ukraina', uk: 'Україна', bg: 'Украйна', it: 'Ucraina', vi: 'Ukraina', sv: 'Ukraina', no: 'Ukraina' },
    Serbia:      { cs: 'Srbsko', sk: 'Srbsko', de: 'Serbien', fr: 'Serbie', es: 'Serbia', pt: 'Sérvia', pl: 'Serbia', uk: 'Сербія', bg: 'Сърбия', it: 'Serbia', vi: 'Serbia', sv: 'Serbien', no: 'Serbia' },
    Hungary:     { cs: 'Maďarsko', sk: 'Maďarsko', de: 'Ungarn', fr: 'Hongrie', es: 'Hungría', pt: 'Hungria', pl: 'Węgry', uk: 'Угорщина', bg: 'Унгария', it: 'Ungheria', vi: 'Hungary', sv: 'Ungern', no: 'Ungarn' },
    Sweden:      { cs: 'Švédsko', sk: 'Švédsko', de: 'Schweden', fr: 'Suède', es: 'Suecia', pt: 'Suécia', pl: 'Szwecja', uk: 'Швеція', bg: 'Швеция', it: 'Svezia', vi: 'Thụy Điển', sv: 'Sverige', no: 'Sverige' },
    Norway:      { cs: 'Norsko', sk: 'Nórsko', de: 'Norwegen', fr: 'Norvège', es: 'Noruega', pt: 'Noruega', pl: 'Norwegia', uk: 'Норвегія', bg: 'Норвегия', it: 'Norvegia', vi: 'Na Uy', sv: 'Norge', no: 'Norge' },
    Argentina:   { cs: 'Argentina', sk: 'Argentína', de: 'Argentinien', fr: 'Argentine', es: 'Argentina', pt: 'Argentina', pl: 'Argentyna', uk: 'Аргентина', bg: 'Аржентина', it: 'Argentina', vi: 'Argentina', sv: 'Argentina', no: 'Argentina' },
    Brazil:      { cs: 'Brazílie', sk: 'Brazília', de: 'Brasilien', fr: 'Brésil', es: 'Brasil', pt: 'Brasil', pl: 'Brazylia', uk: 'Бразилія', bg: 'Бразилия', it: 'Brasile', vi: 'Brazil', sv: 'Brasilien', no: 'Brasil' }
  };

  const NON_UEFA_TEAMS = ['Argentina', 'Brazil', 'Uruguay', 'Colombia', 'Japan', 'Morocco', 'USA', 'Mexico', 'South Korea', 'Senegal', 'Egypt', 'Nigeria', 'Canada', 'Australia'];
  const UEFA_REPLACEMENTS = ['Netherlands', 'Croatia', 'Belgium', 'Spain', 'France', 'Germany', 'Italy', 'Portugal', 'Switzerland', 'Denmark'];

  function getLang() {
    let l = (document.documentElement.lang || navigator.language || 'en').slice(0, 2).toLowerCase();
    if (l === 'nb' || l === 'nn') l = 'no';
    return HALL_TXT[l] ? l : 'en';
  }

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

  function guessCountryFromClubText(text) {
    const t = text.toLowerCase();
    if (/(paris|psg|monaco|marseille|lyon|lille|nice|lens|rennes|brest|reims|toulouse|nantes)/i.test(t)) return 'fr';
    if (/(manchester|arsenal|liverpool|chelsea|tottenham|aston villa|newcastle|west ham|brighton|everton|leeds|leicester)/i.test(t)) return 'en';
    if (/(real madrid|barcelona|atlético|atletico|sevilla|valencia|villarreal|betis|sociedad|bilbao|girona)/i.test(t)) return 'es';
    if (/(inter|milan|juventus|napoli|roma|lazio|atalanta|fiorentina|bologna|torino|como)/i.test(t)) return 'it';
    if (/(bayern|dortmund|leverkusen|leipzig|stuttgart|frankfurt|freiburg|werder|wolfsburg|hoffenheim)/i.test(t)) return 'de';
    if (/(sparta|slavia|plzeň|plzen|baník|banik|dukla|liberec|olomouc|boleslav|slovácko|slovacko|bohemians|brno|teplice|jablonec|pardubice|karviná)/i.test(t)) return 'cz';
    if (/(ajax|psv|feyenoord|alkmaar|twente|utrecht)/i.test(t)) return 'nl';
    if (/(benfica|porto|sporting|braga|guimarães)/i.test(t)) return 'pt';
    if (/(brugge|anderlecht|genk|antwerp|gent|union)/i.test(t)) return 'be';
    if (/(galatasaray|fenerbahçe|fenerbahce|beşiktaş|besiktas|trabzonspor)/i.test(t)) return 'tr';
    if (/(celtic|rangers|aberdeen|hearts|hibernian)/i.test(t)) return 'sc';
    if (/(salzburg|sturm graz|rapid wien|austria wien|lask)/i.test(t)) return 'at';
    if (/(young boys|basel|zürich|zurich|servette|lugano)/i.test(t)) return 'ch';
    if (/(olympiacos|panathinaikos|aek|paok)/i.test(t)) return 'gr';
    if (/(københavn|kobenhavn|midtjylland|brøndby|brondby|nordsjælland|aarhus)/i.test(t)) return 'dk';
    return getCurrentCountryCode();
  }

  function patchHallOfFame() {
    const lang = getLang();
    const co = getCurrentCountryCode();
    const off = OFFICIAL_COMPETITIONS[co] || OFFICIAL_COMPETITIONS.cz;
    const ht = HALL_TXT[lang] || HALL_TXT.en;

    const seasonSec = document.getElementById('season');
    if (seasonSec && !seasonSec.classList.contains('hidden')) {
      const items = Array.from(seasonSec.querySelectorAll('[onclick]')).filter(el => el.id !== 'uefa_supercup_tile');

      if (items[1]) {
        const label = Array.from(items[1].querySelectorAll('div, span')).pop();
        if (label && label.textContent.trim() !== ht.natCup) label.textContent = ht.natCup;
      }
      if (items[2]) {
        const label = Array.from(items[2].querySelectorAll('div, span')).pop();
        if (label && label.textContent.trim() !== ht.leagueCup) label.textContent = ht.leagueCup;
      }
      if (items[3]) {
        const label = Array.from(items[3].querySelectorAll('div, span')).pop();
        if (label && label.textContent.trim() !== ht.natSuper) label.textContent = ht.natSuper;
      }

      if (items.length >= 13 && !document.getElementById('uefa_supercup_tile')) {
        const lastTile = items[items.length - 1];
        const grid = lastTile.parentElement;
        if (grid) {
          const clone = lastTile.cloneNode(true);
          clone.id = 'uefa_supercup_tile';
          clone.removeAttribute('onclick');
          clone.style.cursor = 'pointer';

          const parts = clone.querySelectorAll('div, span');
          if (parts.length >= 3) {
            parts[0].textContent = '🏆';
            parts[1].textContent = '0';
            parts[parts.length - 1].textContent = ht.uefaSuper;
          }

          clone.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            const modal = document.getElementById('modal');
            if (!modal) return;
            modal.classList.remove('hidden');
            modal.innerHTML = `
              <div class="card" style="max-width:380px;margin:auto;padding:16px;background:#136b36;border:2px solid #81c784;border-radius:10px;color:#fff;">
                <h3 style="margin:0 0 10px;color:#ffd23f;font-size:15px;">🏆 ${ht.uefaSuper}</h3>
                <div style="font-size:13px;font-weight:700;margin-bottom:10px;">🔒 ${ht.locked}</div>
                <p style="font-size:13px;line-height:1.5;margin:0 0 16px;">${ht.uefaSuperHint}</p>
                <button id="close_uefa_sc_modal" style="width:100%;min-height:42px;background:#ffd23f;color:#0b2414;font-weight:900;border:none;border-radius:8px;cursor:pointer;">${ht.close}</button>
              </div>
            `;
            document.getElementById('close_uefa_sc_modal').onclick = () => modal.classList.add('hidden');
          };

          grid.appendChild(clone);
        }
      } else if (document.getElementById('uefa_supercup_tile')) {
        const tile = document.getElementById('uefa_supercup_tile');
        const parts = tile.querySelectorAll('div, span');
        if (parts.length >= 3 && parts[parts.length - 1].textContent !== ht.uefaSuper) {
          parts[parts.length - 1].textContent = ht.uefaSuper;
        }
      }
    }

    const modal = document.getElementById('modal');
    if (modal && !modal.classList.contains('hidden')) {
      const card = modal.querySelector('.card');
      if (card) {
        const html = card.innerHTML;
        const h = card.querySelector('h2, h3');

        let categoryType = null;
        if (html.includes('🥇') || /domácího poháru|domestic cup|MOL Pohár|MOL Cup/i.test(html)) categoryType = 'cup';
        else if (html.includes('🥈') || /ligového poháru|league cup/i.test(html)) categoryType = 'leagueCup';
        else if (html.includes('🛡') || /Superpohár|Super Cup/i.test(html)) categoryType = 'superCup';

        if (categoryType && h) {
          if (categoryType === 'cup' && !h.textContent.includes(ht.natCup)) h.innerHTML = '🥇 ' + ht.natCup;
          if (categoryType === 'leagueCup' && !h.textContent.includes(ht.leagueCup)) h.innerHTML = '🥈 ' + ht.leagueCup;
          if (categoryType === 'superCup' && !h.textContent.includes(ht.natSuper)) h.innerHTML = '🛡️ ' + ht.natSuper;

          card.querySelectorAll('div, li, p').forEach(row => {
            if (row.dataset.cupLabeled === '1') return;
            const rTxt = (row.innerText || '').trim();
            if (/\b(20\d\d|Sez[oó]na|Season|Saison)\b/i.test(rTxt) && rTxt.length < 180) {
              const guessedCo = guessCountryFromClubText(rTxt);
              const guessedOff = OFFICIAL_COMPETITIONS[guessedCo] || off;
              const specificName = categoryType === 'cup' ? guessedOff.cup : (categoryType === 'leagueCup' ? guessedOff.leagueCup : guessedOff.superCup);

              const badge = document.createElement('div');
              badge.style.cssText = 'font-size:11px;font-weight:900;color:#ffd23f;margin-bottom:2px;letter-spacing:0.4px;';
              badge.textContent = '🏆 ' + specificName;
              row.prepend(badge);
              row.dataset.cupLabeled = '1';
            }
          });
        }
      }
    }
  }

  let running = false;
  let timer = null;

  function scheduleUpdate() {
    if (running) return;
    clearTimeout(timer);
    timer = setTimeout(applyOfficialNamesSafe, 120);
  }

  function applyOfficialNamesSafe() {
    if (running) return;
    running = true;
    try {
      const lang = getLang();
      const co = getCurrentCountryCode();
      const off = OFFICIAL_COMPETITIONS[co] || OFFICIAL_COMPETITIONS.cz;

      const compSel = document.getElementById('comp_country_sel');
      const modalCo = compSel ? compSel.value : co;
      const modalOff = OFFICIAL_COMPETITIONS[modalCo] || off;

      const compOverlay = document.getElementById('comp_overlay');
      if (compOverlay && compOverlay.style.display !== 'none') {
        compOverlay.querySelectorAll('.comp_tier_btn').forEach((btn, i) => {
          if (modalOff.tiers[i] && btn.textContent.trim() !== modalOff.tiers[i]) {
            btn.textContent = modalOff.tiers[i];
          }
        });
      }

      patchHallOfFame();

      const app = document.getElementById('app');
      if (!app) return;

      // Během aktivního zápasu (#match) neměníme DOM, aby nikdy nezamrzlo tlačítko POKRAČOVAT
      const matchSec = document.getElementById('match');
      if (matchSec && !matchSec.classList.contains('hidden')) return;

      const isNationsLeague = /Nations League|Liga národů|Liga národov|Лига наций|Ліга націй/i.test(app.innerText);

      const replacements = [
        [/\b(1\.\s*Liga|Tier\s*1|1st\s*Tier|Premier\s*Tier)\b/g, off.tiers[0]],
        [/\b(2\.\s*Liga|Tier\s*2|2nd\s*Tier|Championship\s*Tier|FNL)\b/g, off.tiers[1]],
        [/\b(3\.\s*Liga|Tier\s*3|3rd\s*Tier|ČFL\/MSFL)\b/g, off.tiers[2]],
        [/\b(4\.\s*Liga|Tier\s*4|4th\s*Tier|Regional\s*Div(?:ision)?(?:\s*4)?|Divize)\b/g, off.tiers[3]],
        [/\b(Domácí pohár|Domestic Cup|National Cup|Domáci pohár|Nationaler Pokal|Coupe Nationale|Copa Nacional|Taça Nacional)\b/gi, off.cup],
        [/\b(Ligový pohár|League Cup)\b/gi, off.leagueCup],
        [/(?<!UEFA\s)\b(Super Cup|Superpohár)\b(?!\s*UEFA)/gi, off.superCup]
      ];

      const walker = document.createTreeWalker(app, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        const parent = node.parentElement;
        if (!parent) continue;
        const parentTag = parent.tagName;
        if (parentTag === 'SCRIPT' || parentTag === 'STYLE' || parentTag === 'OPTION') continue;
        if (parent.closest('#season')) continue;

        let val = node.nodeValue;
        let changed = false;

        if (isNationsLeague && /Nations League|Liga národů|Liga národov/i.test(val)) {
          for (let i = 0; i < NON_UEFA_TEAMS.length; i++) {
            const nonEu = NON_UEFA_TEAMS[i];
            const re = new RegExp(`\\b${nonEu}\\b`, 'g');
            if (re.test(val)) {
              val = val.replace(re, UEFA_REPLACEMENTS[i % UEFA_REPLACEMENTS.length]);
              changed = true;
            }
          }
        }

        if (lang !== 'en') {
          for (const [enName, map] of Object.entries(NAT_NAMES)) {
            const translated = map[lang];
            if (translated && translated !== enName && val.includes(enName)) {
              const re = new RegExp(`\\b${enName}\\b`, 'g');
              if (re.test(val)) {
                val = val.replace(re, translated);
                changed = true;
              }
            }
          }
        }

        for (const [regex, target] of replacements) {
          if (regex.test(val) && !val.includes(target)) {
            val = val.replace(regex, target);
            changed = true;
          }
        }

        if (changed) node.nodeValue = val;
      }
    } finally {
      running = false;
    }
  }

  // Sledujeme jen přepínání obrazovek (atribut class), nikoliv každý tik komentáře
  ['hub', 'season', 'table', 'modal', 'slots'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      new MutationObserver(scheduleUpdate).observe(el, { attributes: true, attributeFilter: ['class'] });
    }
  });
  new MutationObserver(scheduleUpdate).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  // Navíc okamžitě reagujeme na kliknutí myší/prstem (např. otevření Kariéry nebo kliknutí na trofej)
  document.addEventListener('click', () => {
    setTimeout(applyOfficialNamesSafe, 40);
  }, true);

  setTimeout(applyOfficialNamesSafe, 150);
})();