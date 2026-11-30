/* Pitch Rise – Oficiální názvy lig, pohárů, překlady reprezentací a oprava Síně slávy */
(() => {
  'use strict';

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

  // Všechny názvy domácích pohárů (pro správné rozpoznání v detailech Síně slávy)
  const ALL_CUPS_1 = [...Object.values(OFFICIAL_COMPETITIONS).map(x => x.cup), 'MOL Pohár'];
  const ALL_CUPS_2 = Object.values(OFFICIAL_COMPETITIONS).map(x => x.cup2);

  // Názvy kategorií v Síni slávy a popisek pro Superpohár UEFA ve všech 14 jazycích
  const HALL_TXT = {
    en: {
      natCup: 'National Cup',
      natSuper: 'National Super Cup',
      uefaSuper: 'UEFA Super Cup',
      uefaSuperHint: 'Win the Champions League or Europa League to qualify for the UEFA Super Cup.'
    },
    cs: {
      natCup: 'Národní pohár',
      natSuper: 'Národní Superpohár',
      uefaSuper: 'Superpohár UEFA',
      uefaSuperHint: 'Vyhraj Ligu mistrů nebo Evropskou ligu, pak se zúčastníš Superpoháru UEFA.'
    },
    sk: {
      natCup: 'Národný pohár',
      natSuper: 'Národný Superpohár',
      uefaSuper: 'Superpohár UEFA',
      uefaSuperHint: 'Vyhraj Ligu majstrov alebo Európsku ligu, potom sa zúčastníš Superpohára UEFA.'
    },
    de: {
      natCup: 'Nationaler Pokal',
      natSuper: 'Nationaler Supercup',
      uefaSuper: 'UEFA-Superpokal',
      uefaSuperHint: 'Gewinne die Champions League oder Europa League, um am UEFA-Superpokal teilzunehmen.'
    },
    fr: {
      natCup: 'Coupe Nationale',
      natSuper: 'Supercoupe Nationale',
      uefaSuper: 'Supercoupe de l’UEFA',
      uefaSuperHint: 'Remportez la Ligue des Champions ou la Ligue Europa pour participer à la Supercoupe de l’UEFA.'
    },
    es: {
      natCup: 'Copa Nacional',
      natSuper: 'Supercopa Nacional',
      uefaSuper: 'Supercopa de la UEFA',
      uefaSuperHint: 'Gana la Champions League o la Europa League para disputar la Supercopa de la UEFA.'
    },
    pt: {
      natCup: 'Taça Nacional',
      natSuper: 'Supertaça Nacional',
      uefaSuper: 'Supertaça Europeia',
      uefaSuperHint: 'Vence a Liga dos Campeões ou a Liga Europa para participares na Supertaça Europeia.'
    },
    uk: {
      natCup: 'Національний кубок',
      natSuper: 'Національний Суперкубок',
      uefaSuper: 'Суперкубок УЄФА',
      uefaSuperHint: 'Виграй Лігу чемпіонів або Лігу Європи, щоб зіграти в Суперкубку УЄФА.'
    },
    pl: {
      natCup: 'Puchar Krajowy',
      natSuper: 'Superpuchar Krajowy',
      uefaSuper: 'Superpuchar UEFA',
      uefaSuperHint: 'Wygraj Ligę Mistrzów lub Ligę Europy, aby zagrać w Superpucharze UEFA.'
    },
    bg: {
      natCup: 'Национална купа',
      natSuper: 'Национална Суперкупа',
      uefaSuper: 'Суперкупа на УЕФА',
      uefaSuperHint: 'Спечели Шампионската лига или Лига Европа, за да участваш за Суперкупата на УЕФА.'
    },
    it: {
      natCup: 'Coppa Nazionale',
      natSuper: 'Supercoppa Nazionale',
      uefaSuper: 'Supercoppa UEFA',
      uefaSuperHint: 'Vinci la Champions League o l’Europa League per partecipare alla Supercoppa UEFA.'
    },
    vi: {
      natCup: 'Cúp Quốc gia',
      natSuper: 'Siêu cúp Quốc gia',
      uefaSuper: 'Siêu cúp UEFA',
      uefaSuperHint: 'Vô địch Champions League hoặc Europa League để tham dự Siêu cúp UEFA.'
    },
    sv: {
      natCup: 'Inhemsk cup',
      natSuper: 'Inhemsk Supercup',
      uefaSuper: 'UEFA Super Cup',
      uefaSuperHint: 'Vinn Champions League eller Europa League för att spela i UEFA Super Cup.'
    },
    no: {
      natCup: 'Nasjonal cup',
      natSuper: 'Nasjonal Supercup',
      uefaSuper: 'UEFA Super Cup',
      uefaSuperHint: 'Vinn Champions League eller Europa League for å delta i UEFA Super Cup.'
    }
  };

  // Překlady jmen reprezentací do zvoleného jazyka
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
    Brazil:      { cs: 'Brazílie', sk: 'Brazília', de: 'Brasilien', fr: 'Brésil', es: 'Brasil', pt: 'Brasil', pl: 'Brazylia', uk: 'Бразилія', bg: 'Бразилия', it: 'Brasile', vi: 'Brazil', sv: 'Brasilien', no: 'Brasil' },
    Uruguay:     { cs: 'Uruguay', sk: 'Uruguaj', de: 'Uruguay', fr: 'Uruguay', es: 'Uruguay', pt: 'Uruguai', pl: 'Urugwaj', uk: 'Уругвай', bg: 'Уругвай', it: 'Uruguay', vi: 'Uruguay', sv: 'Uruguay', no: 'Uruguay' },
    Colombia:    { cs: 'Kolumbie', sk: 'Kolumbia', de: 'Kolumbien', fr: 'Colombie', es: 'Colombia', pt: 'Colômbia', pl: 'Kolumbia', uk: 'Колумбія', bg: 'Колумбия', it: 'Colombia', vi: 'Colombia', sv: 'Colombia', no: 'Colombia' },
    Japan:       { cs: 'Japonsko', sk: 'Japonsko', de: 'Japan', fr: 'Japon', es: 'Japón', pt: 'Japão', pl: 'Japonia', uk: 'Японія', bg: 'Япония', it: 'Giappone', vi: 'Nhật Bản', sv: 'Japan', no: 'Japan' },
    Morocco:     { cs: 'Maroko', sk: 'Maroko', de: 'Marokko', fr: 'Maroc', es: 'Marruecos', pt: 'Marrocos', pl: 'Maroko', uk: 'Марокко', bg: 'Мароко', it: 'Marocco', vi: 'Ma-rốc', sv: 'Marocko', no: 'Marokko' },
    USA:         { cs: 'USA', sk: 'USA', de: 'USA', fr: 'États-Unis', es: 'EE. UU.', pt: 'EUA', pl: 'USA', uk: 'США', bg: 'САЩ', it: 'USA', vi: 'Mỹ', sv: 'USA', no: 'USA' }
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

  // Zjistí zemi podle názvu klubu z historie trofeje (např. PSG -> fr, Arsenal -> en, Dukla Praha -> cz)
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

  // Oprava Síň slávy (#season) – obecné kategorie + správný Superpohár UEFA
  function patchHallOfFame(lang, off) {
    const ht = HALL_TXT[lang] || HALL_TXT.en;
    const seasonSec = document.getElementById('season');
    if (seasonSec) {
      // Projdeme všechny textové uzly přímo v Síni slávy
      const w = document.createTreeWalker(seasonSec, NodeFilter.SHOW_TEXT, null);
      let n;
      while ((n = w.nextNode())) {
        const txt = (n.nodeValue || '').trim();
        if (!txt) continue;

        // 1. Kategorie Národní pohár (místo pevného "MOL Pohár" / "MOL Cup" / "FA Cup")
        if (ALL_CUPS_1.some(c => c.toLowerCase() === txt.toLowerCase()) || /^(Domácí pohár|Domestic Cup|National Cup|Domáci pohár|MOL\s*Pohár|MOL\s*Cup)$/i.test(txt)) {
          n.nodeValue = n.nodeValue.replace(txt, ht.natCup);
        }
        // 2. Kategorie Národní Superpohár vs. Superpohár UEFA (4. políčko se štítem 🛡️)
        else if (ALL_CUPS_2.some(c => c.toLowerCase() === txt.toLowerCase()) || /^(Ligový pohár|League Cup|Superpohár|Super Cup|UEFA Super Cup|Superpohár UEFA)$/i.test(txt)) {
          const box = n.parentElement ? n.parentElement.closest('div[onclick], .tr-item, div') : null;
          const parentBox = box && box.parentElement ? box.parentElement : box;
          const cardHtml = (box ? box.innerHTML : '') + (parentBox ? parentBox.innerHTML : '');
          // 4. trofej v mřížce (index 3) nebo trofej se štítem 🛡️ je vždy Superpohár UEFA
          const allBoxes = Array.from(seasonSec.querySelectorAll('[onclick]'));
          const idx = box ? allBoxes.indexOf(box.closest('[onclick]')) : -1;
          if (idx === 3 || cardHtml.includes('🛡') || /uefa/i.test(cardHtml)) {
            n.nodeValue = n.nodeValue.replace(txt, ht.uefaSuper);
          } else {
            n.nodeValue = n.nodeValue.replace(txt, ht.natSuper);
          }
        }
      }
    }

    // 3. Oprava modalu po kliknutí na trofej v Síni slávy (#modal)
    const modal = document.getElementById('modal');
    if (modal && !modal.classList.contains('hidden')) {
      const card = modal.querySelector('.card');
      if (card) {
        const html = card.innerHTML;
        // Pokud jde o detail Superpoháru UEFA (má štít 🛡️)
        if (html.includes('🛡') || /UEFA\s*Super|Superpohár\s*UEFA/i.test(html)) {
          const h = card.querySelector('h2, h3');
          if (h) h.innerHTML = '🛡️ ' + ht.uefaSuper;
          card.querySelectorAll('p, div').forEach(el => {
            if (el.children.length === 0 && /0x|Win|Vyhraj|Champions|Superpohár|Československý/i.test(el.textContent) && !el.textContent.includes(ht.uefaSuper)) {
              el.textContent = ht.uefaSuperHint;
            }
          });
        }
        // Pokud jde o detail Národního poháru nebo Národního Superpoháru -> nad každou výhru vypíšeme přesný pohár té země!
        else if (html.includes(ht.natCup) || html.includes(ht.natSuper) || ALL_CUPS_1.some(c => html.includes(c)) || ALL_CUPS_2.some(c => html.includes(c))) {
          const isSuper = html.includes(ht.natSuper) || ALL_CUPS_2.some(c => html.includes(c));
          const h = card.querySelector('h2, h3');
          if (h) {
            const icon = isSuper ? '🥈 ' : '🥇 ';
            h.innerHTML = icon + (isSuper ? ht.natSuper : ht.natCup);
          }

          card.querySelectorAll('div, li, p').forEach(row => {
            if (row.dataset.cupLabeled === '1') return;
            const rTxt = (row.innerText || '').trim();
            if (/\b(20\d\d|Sez[oó]na|Season|Saison)\b/i.test(rTxt) && rTxt.length < 180) {
              const guessedCo = guessCountryFromClubText(rTxt);
              const guessedOff = OFFICIAL_COMPETITIONS[guessedCo] || off;
              const specificCupName = isSuper ? guessedOff.cup2 : guessedOff.cup;

              const badge = document.createElement('div');
              badge.style.cssText = 'font-size:11px;font-weight:900;color:#ffd23f;margin-bottom:2px;letter-spacing:0.4px;';
              badge.textContent = '🏆 ' + specificCupName;
              row.prepend(badge);
              row.dataset.cupLabeled = '1';
            }
          });
        }
      }
    }
  }

  function applyOfficialNamesToDOM() {
    patchGlobalCT();
    const lang = getLang();
    const co = getCurrentCountryCode();
    const off = OFFICIAL_COMPETITIONS[co] || OFFICIAL_COMPETITIONS.cz;

    // Přepis tlačítek úrovní v modalu Ostatní soutěže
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

    patchHallOfFame(lang, off);

    const app = document.getElementById('app');
    if (!app) return;

    const isNationsLeague = /Nations League|Liga národů|Liga národov|Лига наций|Ліга націй/i.test(app.innerText);

    const replacements = [
      [/\b(1\.\s*Liga|Tier\s*1|1st\s*Tier|Premier\s*Tier)\b/g, off.tiers[0]],
      [/\b(2\.\s*Liga|Tier\s*2|2nd\s*Tier|Championship\s*Tier|FNL)\b/g, off.tiers[1]],
      [/\b(3\.\s*Liga|Tier\s*3|3rd\s*Tier|ČFL\/MSFL)\b/g, off.tiers[2]],
      [/\b(4\.\s*Liga|Tier\s*4|4th\s*Tier|Regional\s*Div(?:ision)?(?:\s*4)?|Divize)\b/g, off.tiers[3]],
      [/\b(Domácí pohár|Domestic Cup|National Cup|Domáci pohár|Nationaler Pokal|Coupe Nationale|Copa Nacional|Taça Nacional)\b/gi, off.cup],
      [/(?<!UEFA\s)\b(Ligový pohár|League Cup|Super Cup|Superpohár)\b(?!\s*UEFA)/gi, off.cup2]
    ];

    const walker = document.createTreeWalker(app, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent) continue;
      const parentTag = parent.tagName;
      if (parentTag === 'SCRIPT' || parentTag === 'STYLE' || parentTag === 'OPTION') continue;
      // V Síni slávy (#season) nepřepisujeme názvy trofejí na konkrétní pohár jedné země (tam patří obecné "Národní pohár")
      if (parent.closest('#season')) continue;

      let val = node.nodeValue;
      let changed = false;

      // V Lize národů nahradíme případného neevropského soupeře za evropského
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

      // Překlad názvů reprezentací do aktivního jazyka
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

      // Oficiální názvy lig a domácích pohárů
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