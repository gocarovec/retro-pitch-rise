/* Pitch Rise – oficiální názvy přes hooky window.PR_OFF / PR_TLBL / PR_HINT / PR_TROPHY (bez DOM observerů) */
(() => {
  'use strict';

  const CT_CODE = ['en','es','it','de','fr','nl','pt','be','tr','cz','sc','at','ch','gr','dk','pl','no','sv','hr','rs','ua','ro','hu','sk','si','bg','cy','il','az','kz'];

  const OFF = {
    cz: { tiers: ['Chance Liga','Chance Národní Liga','ČFL / MSFL','4. Česká fotbalová liga (Divize)'], cup: 'MOL Cup', leagueCup: 'Ligový pohár', superCup: 'Československý Superpohár' },
    en: { tiers: ['Premier League','EFL Championship','EFL League One','EFL League Two'], cup: 'Emirates FA Cup', leagueCup: 'Carabao Cup', superCup: 'FA Community Shield' },
    es: { tiers: ['LaLiga EA Sports','LaLiga Hypermotion','Primera Federación','Segunda Federación'], cup: 'Copa del Rey', leagueCup: 'Copa de la Liga', superCup: 'Supercopa de España' },
    it: { tiers: ['Serie A Enilive','Serie BKT','Serie C NOW','Serie D'], cup: 'Coppa Italia Frecciarossa', leagueCup: 'Coppa di Lega', superCup: 'Supercoppa Italiana' },
    de: { tiers: ['Bundesliga','2. Bundesliga','3. Liga','Regionalliga'], cup: 'DFB-Pokal', leagueCup: 'DFL-Ligapokal', superCup: 'DFL-Supercup' },
    fr: { tiers: ["Ligue 1 McDonald's",'Ligue 2 BKT','Championnat National','National 2'], cup: 'Coupe de France', leagueCup: 'Coupe de la Ligue', superCup: 'Trophée des Champions' },
    nl: { tiers: ['Eredivisie','Keuken Kampioen Divisie','Tweede Divisie','Derde Divisie'], cup: 'TOTO KNVB Beker', leagueCup: 'League Cup', superCup: 'Johan Cruijff Schaal' },
    pt: { tiers: ['Liga Portugal Betclic','Liga Portugal 2 Meu Super','Liga 3','Campeonato de Portugal'], cup: 'Taça de Portugal Generali', leagueCup: 'Allianz Cup', superCup: 'Supertaça Cândido de Oliveira' },
    be: { tiers: ['Jupiler Pro League','Challenger Pro League','Eerste Nationale','Tweede Afdeling'], cup: 'Croky Cup', leagueCup: 'League Cup', superCup: 'Belgian Super Cup' },
    tr: { tiers: ['Trendyol Süper Lig','Trendyol 1. Lig','Nesine 2. Lig','Nesine 3. Lig'], cup: 'Ziraat Türkiye Kupası', leagueCup: 'League Cup', superCup: 'Turkcell Süper Kupa' },
    sc: { tiers: ['William Hill Premiership','William Hill Championship','William Hill League One','William Hill League Two'], cup: 'Scottish Gas Scottish Cup', leagueCup: 'Premier Sports Cup', superCup: 'Scottish Super Cup' },
    at: { tiers: ['ADMIRAL Bundesliga','ADMIRAL 2. Liga','Regionalliga','Landesliga'], cup: 'UNIQA ÖFB Cup', leagueCup: 'League Cup', superCup: 'ÖFB-Supercup' },
    ch: { tiers: ['Credit Suisse Super League','dieci Challenge League','Hoval Promotion League','1. Liga Classic'], cup: 'Schweizer Cup', leagueCup: 'League Cup', superCup: 'Swiss Super Cup' },
    gr: { tiers: ['Stoiximan Super League','Super League 2','Gamma Ethniki','EPS Regional League'], cup: 'Greek Football Cup', leagueCup: 'League Cup', superCup: 'Greek Super Cup' },
    dk: { tiers: ['3F Superliga','NordicBet Liga','2. Division','3. Division'], cup: 'Oddset Pokalen', leagueCup: 'League Cup', superCup: 'Danish Super Cup' },
    pl: { tiers: ['PKO BP Ekstraklasa','Pierwsza liga','Druga liga','Trzecia liga'], cup: 'Fortuna Puchar Polski', leagueCup: 'Puchar Ligi', superCup: 'Superpuchar Polski' },
    no: { tiers: ['Eliteserien','OBOS-ligaen','2. divisjon','3. divisjon'], cup: 'NM Cupen', leagueCup: 'Ligacupen', superCup: 'Supercupen' },
    sv: { tiers: ['Allsvenskan','Superettan','Ettan','Division 2'], cup: 'Svenska Cupen', leagueCup: 'Ligacupen', superCup: 'Svenska Supercupen' },
    hr: { tiers: ['SuperSport HNL','2. HNL','3. HNL','Regionalna liga'], cup: 'Hrvatski nogometni kup', leagueCup: 'Liga kup', superCup: 'Hrvatski superkup' },
    rs: { tiers: ['Mozzart Bet SuperLiga','Prva liga','Srpska liga','Zone League'], cup: 'Kup Srbije', leagueCup: 'Liga kup', superCup: 'Superkup Srbije' },
    ua: { tiers: ['Ukrainian Premier League','Persha Liga','Druha Liga','Amateur'], cup: 'Kubok Ukrainy', leagueCup: 'Kubok ligi', superCup: 'Superkubok Ukrainy' },
    ro: { tiers: ['SuperLiga','Liga 2','Liga 3','Liga 4'], cup: 'Cupa României', leagueCup: 'Cupa Ligii', superCup: 'Supercupa României' },
    hu: { tiers: ['OTP Bank Liga','NB II','NB III','Megyei I'], cup: 'MOL Magyar Kupa', leagueCup: 'Ligakupa', superCup: 'Szuperkupa' },
    sk: { tiers: ['Niké liga','2. liga','3. liga','4. liga'], cup: 'Slovnaft Cup', leagueCup: 'Ligový pohár', superCup: 'Superpohár' },
    si: { tiers: ['PrvaLiga','2. SNL','3. SNL','Regionalna liga'], cup: 'Pokal Pivovarna Union', leagueCup: 'Ligaški pokal', superCup: 'Superpokal' },
    bg: { tiers: ['efbet Liga','Parva liga','Vtora liga','Regionalna grupa'], cup: 'Kupa na Bulgaria', leagueCup: 'Kupa na lygata', superCup: 'Superkupa na Bulgaria' },
    cy: { tiers: ['Cyprus League','Cypriot Second Division','Cypriot Third Division','Amateur'], cup: 'Cypriot Cup', leagueCup: 'League Cup', superCup: 'Cypriot Super Cup' },
    il: { tiers: ['Israeli Premier League','Liga Leumit','Liga Alef','Liga Bet'], cup: 'Israel State Cup', leagueCup: 'Toto Cup', superCup: 'Israel Super Cup' },
    az: { tiers: ['Premyer Liqa','Birinci Liqa','İkinci Liqa','Regional'], cup: 'Azərbaycan Kuboku', leagueCup: 'Liqa kuboku', superCup: 'Azərbaycan Superkuboku' },
    kz: { tiers: ['Kazakhstan Premier League','First League','Second League','Regional'], cup: 'Kazakhstan Cup', leagueCup: 'League Cup', superCup: 'Kazakhstan Super Cup' }
  };

  const HALL = {
    en: { natCup: 'National Cup', leagueCup: 'League Cup', natSuper: 'National Super Cup', uefaSuper: 'UEFA Super Cup', uefaSuperHint: 'Win the Champions League or Europa League, then you will play in the UEFA Super Cup.' },
    cs: { natCup: 'Národní pohár', leagueCup: 'Ligový pohár', natSuper: 'Národní Superpohár', uefaSuper: 'Superpohár UEFA', uefaSuperHint: 'Vyhraj Ligu mistrů nebo Evropskou ligu, pak se zúčastníš Superpoháru UEFA.' },
    sk: { natCup: 'Národný pohár', leagueCup: 'Ligový pohár', natSuper: 'Národný Superpohár', uefaSuper: 'Superpohár UEFA', uefaSuperHint: 'Vyhraj Ligu majstrov alebo Európsku ligu, potom sa zúčastníš Superpohára UEFA.' },
    de: { natCup: 'Nationaler Pokal', leagueCup: 'Ligapokal', natSuper: 'Nationaler Supercup', uefaSuper: 'UEFA-Superpokal', uefaSuperHint: 'Gewinne die Champions League oder Europa League, um am UEFA-Superpokal teilzunehmen.' },
    fr: { natCup: 'Coupe Nationale', leagueCup: 'Coupe de la Ligue', natSuper: 'Supercoupe Nationale', uefaSuper: 'Supercoupe de l’UEFA', uefaSuperHint: 'Remportez la Ligue des Champions ou la Ligue Europa pour participer à la Supercoupe de l’UEFA.' },
    es: { natCup: 'Copa Nacional', leagueCup: 'Copa de la Liga', natSuper: 'Supercopa Nacional', uefaSuper: 'Supercopa de la UEFA', uefaSuperHint: 'Gana la Champions League o la Europa League para disputar la Supercopa de la UEFA.' },
    pt: { natCup: 'Taça Nacional', leagueCup: 'Taça da Liga', natSuper: 'Supertaça Nacional', uefaSuper: 'Supertaça Europeia', uefaSuperHint: 'Vence a Liga dos Campeões ou a Liga Europa para participares na Supertaça Europeia.' },
    uk: { natCup: 'Національний кубок', leagueCup: 'Кубок ліги', natSuper: 'Національний Суперкубок', uefaSuper: 'Суперкубок УЄФА', uefaSuperHint: 'Виграй Лігу чемпіонів або Лігу Європи, щоб зіграти в Суперкубку УЄФА.' },
    pl: { natCup: 'Puchar Krajowy', leagueCup: 'Puchar Ligi', natSuper: 'Superpuchar Krajowy', uefaSuper: 'Superpuchar UEFA', uefaSuperHint: 'Wygraj Ligę Mistrzów lub Ligę Europy, aby zagrać w Superpucharze UEFA.' },
    bg: { natCup: 'Национална купа', leagueCup: 'Купа на лигата', natSuper: 'Национална Суперкупа', uefaSuper: 'Суперкупа на УЕФА', uefaSuperHint: 'Спечели Шампионската лига или Лига Европа, за да участваш за Суперкупата на УЕФА.' },
    it: { natCup: 'Coppa Nazionale', leagueCup: 'Coppa di Lega', natSuper: 'Supercoppa Nazionale', uefaSuper: 'Supercoppa UEFA', uefaSuperHint: 'Vinci la Champions League o l’Europa League per partecipare alla Supercoppa UEFA.' },
    vi: { natCup: 'Cúp Quốc gia', leagueCup: 'Cúp Liên đoàn', natSuper: 'Siêu cúp Quốc gia', uefaSuper: 'Siêu cúp UEFA', uefaSuperHint: 'Vô địch Champions League hoặc Europa League để tham dự Siêu cúp UEFA.' },
    sv: { natCup: 'Inhemsk cup', leagueCup: 'Ligacupen', natSuper: 'Inhemsk Supercup', uefaSuper: 'UEFA Super Cup', uefaSuperHint: 'Vinn Champions League eller Europa League för att spela i UEFA Super Cup.' },
    no: { natCup: 'Nasjonal cup', leagueCup: 'Ligacupen', natSuper: 'Nasjonal Supercup', uefaSuper: 'UEFA Super Cup', uefaSuperHint: 'Vinn Champions League eller Europa League for å delta i UEFA Super Cup.' }
  };

  const NAT = {
    Spain: { cs: 'Španělsko', sk: 'Španielsko', de: 'Spanien', fr: 'Espagne', es: 'España', pt: 'Espanha', pl: 'Hiszpania', uk: 'Іспанія', bg: 'Испания', it: 'Spagna', vi: 'Tây Ban Nha', sv: 'Spanien', no: 'Spania' },
    France: { cs: 'Francie', sk: 'Francúzsko', de: 'Frankreich', fr: 'France', es: 'Francia', pt: 'França', pl: 'Francja', uk: 'Франція', bg: 'Франция', it: 'Francia', vi: 'Pháp', sv: 'Frankrike', no: 'Frankrike' },
    Germany: { cs: 'Německo', sk: 'Nemecko', de: 'Deutschland', fr: 'Allemagne', es: 'Alemania', pt: 'Alemanha', pl: 'Niemcy', uk: 'Німеччина', bg: 'Германия', it: 'Germania', vi: 'Đức', sv: 'Tyskland', no: 'Tyskland' },
    Italy: { cs: 'Itálie', sk: 'Taliansko', de: 'Italien', fr: 'Italie', es: 'Italia', pt: 'Itália', pl: 'Włochy', uk: 'Італія', bg: 'Италия', it: 'Italia', vi: 'Ý', sv: 'Italien', no: 'Italia' },
    Portugal: { cs: 'Portugalsko', sk: 'Portugalsko', de: 'Portugal', fr: 'Portugal', es: 'Portugal', pt: 'Portugal', pl: 'Portugalia', uk: 'Португалія', bg: 'Португалия', it: 'Portogallo', vi: 'Bồ Đào Nha', sv: 'Portugal', no: 'Portugal' },
    Belgium: { cs: 'Belgie', sk: 'Belgicko', de: 'Belgien', fr: 'Belgique', es: 'Bélgica', pt: 'Bélgica', pl: 'Belgia', uk: 'Бельгія', bg: 'Белгия', it: 'Belgio', vi: 'Bỉ', sv: 'Belgien', no: 'Belgia' },
    Netherlands: { cs: 'Nizozemsko', sk: 'Holandsko', de: 'Niederlande', fr: 'Pays-Bas', es: 'Países Bajos', pt: 'Países Baixos', pl: 'Holandia', uk: 'Нідерланди', bg: 'Нидерландия', it: 'Paesi Bassi', vi: 'Hà Lan', sv: 'Nederländerna', no: 'Nederland' },
    Croatia: { cs: 'Chorvatsko', sk: 'Chorvátsko', de: 'Kroatien', fr: 'Croatie', es: 'Croacia', pt: 'Croácia', pl: 'Chorwacja', uk: 'Хорватія', bg: 'Хърватия', it: 'Croazia', vi: 'Croatia', sv: 'Kroatien', no: 'Kroatia' },
    England: { cs: 'Anglie', sk: 'Anglicko', de: 'England', fr: 'Angleterre', es: 'Inglaterra', pt: 'Inglaterra', pl: 'Anglia', uk: 'Англія', bg: 'Англия', it: 'Inghilterra', vi: 'Anh', sv: 'England', no: 'England' },
    Czechia: { cs: 'Česko', sk: 'Česko', de: 'Tschechien', fr: 'Tchéquie', es: 'Chequia', pt: 'Chéquia', pl: 'Czechy', uk: 'Чехія', bg: 'Чехия', it: 'Cechia', vi: 'Séc', sv: 'Tjeckien', no: 'Tsjekkia' },
    Scotland: { cs: 'Skotsko', sk: 'Škótsko', de: 'Schottland', fr: 'Écosse', es: 'Escocia', pt: 'Escócia', pl: 'Szkocja', uk: 'Шотландія', bg: 'Шотландия', it: 'Scozia', vi: 'Scotland', sv: 'Skottland', no: 'Skottland' },
    Austria: { cs: 'Rakousko', sk: 'Rakúsko', de: 'Österreich', fr: 'Autriche', es: 'Austria', pt: 'Áustria', pl: 'Austria', uk: 'Австрія', bg: 'Австрия', it: 'Austria', vi: 'Áo', sv: 'Österrike', no: 'Østerrike' },
    Switzerland: { cs: 'Švýcarsko', sk: 'Švajčiarsko', de: 'Schweiz', fr: 'Suisse', es: 'Suiza', pt: 'Suíça', pl: 'Szwajcaria', uk: 'Швейцарія', bg: 'Швейцария', it: 'Svizzera', vi: 'Thụy Sĩ', sv: 'Schweiz', no: 'Sveits' },
    Greece: { cs: 'Řecko', sk: 'Grécko', de: 'Griechenland', fr: 'Grèce', es: 'Grecia', pt: 'Grécia', pl: 'Grecja', uk: 'Греція', bg: 'Гърция', it: 'Grecia', vi: 'Hy Lạp', sv: 'Grekland', no: 'Hellas' },
    Denmark: { cs: 'Dánsko', sk: 'Dánsko', de: 'Dänemark', fr: 'Danemark', es: 'Dinamarca', pt: 'Dinamarca', pl: 'Dania', uk: 'Данія', bg: 'Дания', it: 'Danimarca', vi: 'Đan Mạch', sv: 'Danmark', no: 'Danmark' },
    Brazil: { cs: 'Brazílie', sk: 'Brazília', de: 'Brasilien', fr: 'Brésil', es: 'Brasil', pt: 'Brasil', pl: 'Brazylia', uk: 'Бразилія', bg: 'Бразилия', it: 'Brasile', vi: 'Brazil', sv: 'Brasilien', no: 'Brasil' }
  };
  const NATRX = new RegExp('\\b(' + Object.keys(NAT).join('|') + ')\\b', 'g');

  const lang = () => (window.PR && PR.LANG) || 'en';
  const hasP = () => !!(window.PR && PR.P && PR.P.club);
  const curCode = () => { try { return CT_CODE[PR.P.club.c] || 'cz'; } catch (e) { return 'cz'; } };

  // Hook pro tl(): přepíše názvy úrovní a národní jména (vstup i výstup jsou text)
  window.PR_OFF = (s) => {
    if (typeof s !== 'string' || !hasP()) return s;
    const i = PR.P.club.c, off = OFF[CT_CODE[i]], tiers = CT[i] && CT[i][3];
    let out = s;
    if (off && tiers) tiers.forEach((t, k) => { if (off.tiers[k] && t && out.indexOf(t) > -1) out = out.split(t).join(off.tiers[k]); });
    const L = lang();
    if (L !== 'en') out = out.replace(NATRX, m => (NAT[m] && NAT[m][L]) || m);
    return out;
  };

  // Lokalizované obecné názvy trofejí (Síň slávy)
  window.PR_TLBL = (k, def) => {
    const h = HALL[lang()] || HALL.en;
    const m = { cup: h.natCup, lc: h.leagueCup, sc: h.natSuper, usc: h.uefaSuper };
    return m[k] || def;
  };
  window.PR_HINT = (k) => k === 'usc' ? ((HALL[lang()] || HALL.en).uefaSuperHint) : null;

  // Detail trofeje: u každé výhry přesný oficiální název poháru dané země
  window.PR_TROPHY = (k, box) => {
    const key = { cup: 'cup', lc: 'leagueCup', sc: 'superCup' }[k];
    if (!key || !box || !hasP()) return;
    const row = code => `<div style="font-size:10px;color:#ffd23f;margin-top:4px">🏷 ${(OFF[code] || OFF.en)[key]}</div>`;
    const cards = box.querySelectorAll('.card');
    if (cards.length) cards.forEach(c => {
      const i = CT.findIndex(x => c.innerHTML.includes(x[0]));
      c.insertAdjacentHTML('beforeend', row(i >= 0 ? CT_CODE[i] : curCode()));
    });
    else box.insertAdjacentHTML('afterbegin', row(curCode()));
  };

  // Při každé změně obrazovky přeložit existující uzly znovu (nová země / jazyk)
  document.addEventListener('pr:screen', () => requestAnimationFrame(() => {
    if (typeof trAll === 'function') trAll(document.body, true);
  }));
  requestAnimationFrame(() => { if (typeof trAll === 'function') trAll(document.body, true); });
})();
