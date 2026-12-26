/* Pitch Rise – Síň trofejí v menu slotů (souhrn všech slotů + řádek u každého slotu) */
(() => {
  'use strict';

  const LI = { en:0, de:1, fr:2, es:3, pt:4, cs:5, uk:6, pl:7, sk:8, bg:9, it:10, vi:11, sv:12, no:13 };
  const TT = ['TROPHY CABINET (ALL SAVES)','TROPHÄENSCHRANK (ALLE SPEICHER)','SALLE DES TROPHÉES (TOUTES LES SAUVEGARDES)','VITRINA DE TROFEOS (TODAS LAS PARTIDAS)','SALA DE TROFÉUS (TODOS OS JOGOS)','SÍŇ SLÁVY (VŠECHNY ULOŽENÍ)','ВІТРИНА ТРОФЕЇВ (УСІ ЗБЕРЕЖЕННЯ)','GABLOTA Z PUCHARAMI (WSZYSTKIE ZAPISY)','SIEŇ SLÁVY (VŠETKY ULOŽENIA)','ВИТРИНА С ТРОФЕИ (ВСИЧКИ ЗАПИСИ)','BACHECA DEI TROFEI (TUTTI I SALVATAGGI)','TỦ CÚP (TẤT CẢ BẢN LƯU)','TROFÉSKÅP (ALLA SPARFILER)','TROFESKAP (ALLE LAGRINGER)'];
  // [ikona, pole: en, de, fr, es, pt, cs, uk, pl, sk, bg, it, vi, sv, no]
  const K = [
    ['🏆','lg','League titles','Meistertitel','Titres de champion','Ligas ganadas','Títulos de liga','Ligové tituly','Титули ліги','Tytuły ligowe','Ligové tituly','Титли от лигата','Titoli di campionato','Chức vô địch giải','Ligatitlar','Ligatitler'],
    ['🥇','cup','Domestic Cup','Landespokal','Coupe nationale','Copa nacional','Taça nacional','Domácí pohár','Національний кубок','Puchar krajowy','Domáci pohár','Национална купа','Coppa nazionale','Cúp Quốc gia','Inhemsk cup','Nasjonal cup'],
    ['🥈','lc','League Cup','Ligapokal','Coupe de la Ligue','Copa de la Liga','Taça da Liga','Ligový pohár','Кубок ліги','Puchar Ligi','Ligový pohár','Купа на лигата','Coppa di Lega','Cúp Liên đoàn','Ligacupen','Ligacupen'],
    ['🛡️','sc','Super Cup','Supercup','Supercoupe','Supercopa','Supertaça','Superpohár','Суперкубок','Superpuchar','Superpohár','Суперкупа','Supercoppa','Siêu cúp','Supercup','Supercupen'],
    ['⭐','cl','Champions League','Champions League','Ligue des champions','Liga de Campeones','Liga dos Campeões','Liga mistrů','Ліга чемпіонів','Liga Mistrzów','Liga majstrov','Шампионска лига','Champions League','Champions League','Champions League','Champions League'],
    ['🟠','el','Europa League','Europa League','Ligue Europa','Europa League','Liga Europa','Evropská liga','Ліга Європи','Liga Europy','Európska liga','Лига Европа','Europa League','Europa League','Europa League','Europa League'],
    ['🟢','ecl','Conference League','Conference League','Ligue Conférence','Conference League','Liga Conferência','Konferenční liga','Ліга конференцій','Liga Konferencji','Konferenčná liga','Лига на конференциите','Conference League','Conference League','Conference League','Conference League'],
    ['🌍','wc','World Cup','Weltmeisterschaft','Coupe du monde','Mundial','Mundial','Mistrovství světa','Чемпіонат світу','Mistrzostwa świata','Majstrovstvá sveta','Световно първенство','Mondiali','World Cup','VM','VM'],
    ['🌐','co','Continental title','EM / Kontinent','Titre continental','Título continental','Título continental','Kontinentální titul','Континентальний титул','Tytuł kontynentalny','Kontinentálny titul','Континентална титла','Titolo continentale','Vô địch châu lục','Kontinentaltitel','Kontinentaltittel'],
    ['🔷','nl','Nations League','Nations League','Ligue des nations','Liga de Naciones','Liga das Nações','Liga národů','Ліга націй','Liga Narodów','Liga národov','Лига на нациите','Nations League','Nations League','Nations League','Nations League'],
    ['⚔️','fin','Finalissima','Finalissima','Finalissima','Finalissima','Finalissima','Finalissima','Фіналіссіма','Finalissima','Finalissima','Финалисима','Finalissima','Finalissima','Finalissima','Finalissima'],
    ['🎖️','poty','Player of Year','Spieler des Jahres','Joueur de l\'année','Jugador del año','Jogador do ano','Hráč roku','Гравець року','Piłkarz roku','Hráč roka','Играч на годината','Giocatore dell\'anno','Cầu thủ của năm','Årets spelare','Årets spiller'],
    ['🏅','bd','Ballon d\'Or','Ballon d\'Or','Ballon d\'Or','Balón de Oro','Bola de Ouro','Zlatý míč','Золотий м\'яч','Złota Piłka','Zlatá lopta','Златната топка','Pallone d\'Oro','Quả bóng vàng','Ballon d\'Or','Ballon d\'Or'],
    ['🇪🇺','usc','UEFA Super Cup','UEFA-Superpokal','Supercoupe UEFA','Supercopa UEFA','Supertaça Europeia','Superpohár UEFA','Суперкубок УЄФА','Superpuchar UEFA','Superpohár UEFA','Суперкупа на УЕФА','Supercoppa UEFA','Siêu cúp UEFA','UEFA Super Cup','UEFA Super Cup']
  ];
  const lang = () => { let l = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase(); return l === 'nb' || l === 'nn' ? 'no' : l; };
  const L = () => TT[LI[lang()] ?? 0];
  const KL = (row) => row[2 + (LI[lang()] ?? 0)];

  // Stejná logika jako cnt() v index.html (historie + čítače v P.tr)
  function count(P, k) {
    if (!P) return 0;
    const th = (P.th || []).filter(x => x.k === k).length;
    const tr = P.tr || {};
    let o = { lg: tr.lg, cup: tr.cup, lc: tr.lc, sc: tr.sc, wc: tr.wc, co: tr.co, nl: tr.nl,
              fin: tr.fin, poty: tr.poty, bd: tr.bd }[k] || 0;
    if (k === 'cl' && !(P.th || []).some(x => x.k === 'el' || x.k === 'ecl')) o = tr.eu || 0;
    return Math.max(th, o);
  }

  function render() {
    const host = document.getElementById('slots');
    if (!host || host.classList.contains('hidden') || document.getElementById('trophy_cab')) return;
    if (typeof slots !== 'function') return;

    const data = slots();
    const cards = [...host.querySelectorAll(':scope > .card')];
    const slotCards = cards.slice(1); // cards[0] = hlavička "CAREER SLOTS"

    // Řádek trofejí pod každý slot
    slotCards.forEach((card, i) => {
      const P = data[i] && data[i].P;
      if (!P) return;
      const parts = K.map(row => [row[0], row[1]]).map(([e, k]) => [e, count(P, k)]).filter(x => x[1] > 0);
      const row = document.createElement('div');
      row.className = 'trophy_row';
      row.style.cssText = 'margin-top:6px;font-size:13px;line-height:1.6';
      row.innerHTML = parts.length
        ? parts.map(([e, n]) => `<span style="margin-right:8px;white-space:nowrap">${e} ${n}</span>`).join('')
        : '<small>—</small>';
      card.appendChild(row);
    });

    // Souhrnná vitrína napříč všemi sloty
    const tot = K.map(row => [row[0], row[1], data.reduce((s, x) => s + count(x && x.P, row[1]), 0)]);
    const cab = document.createElement('div');
    cab.id = 'trophy_cab';
    cab.className = 'card';
    cab.innerHTML = `<h2>${L()}</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">` +
      tot.map(([e, k, n]) => `<div style="display:flex;align-items:center;gap:8px;opacity:${n ? 1 : .35}">` +
        `<span style="font-size:20px">${e}</span><span style="flex:1;font-size:11px">${KL(K.find(r => r[1] === k))}</span><b>${n}</b></div>`).join('') +
      `</div>`;
    host.firstElementChild.after(cab);
  }

  document.addEventListener('pr:screen', e => {
    if (e.detail === 'slots') requestAnimationFrame(render);
      if (document.getElementById('slots') && !document.getElementById('slots').classList.contains('hidden')) render();
  });
})();
