/* Pitch Rise – Národnosti (země s pyramidou), 14jazyčné překlady, odznaky, dilemata a konec kariéry */
(() => {
  'use strict';

  const LG = ['en','de','fr','es','pt','cs','uk','pl','sk','bg','it','vi','sv','no'];
  const idx = () => { let l = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase(); if (l === 'nb' || l === 'nn') l = 'no'; const i = LG.indexOf(l); return i < 0 ? 0 : i; };
  const t = row => row[idx()] ?? row[0];        // řádek 14 překladů
  const ta = row => row[1 + idx()] ?? row[1];   // řádek [ikona/vlajka, 14 překladů]
  const KEY = n => (n === 'Czech Republic' ? 'Czechia' : n);

  // [vlajka, en, de, fr, es, pt, cs, uk, pl, sk, bg, it, vi, sv, no]
  const NAT = {
    'England':    ['🇬🇧','England','England','Angleterre','Inglaterra','Inglaterra','Anglie','Англія','Anglia','Anglicko','Англия','Inghilterra','Anh','England','England'],
    'Scotland':   ['🏴','Scotland','Schottland','Écosse','Escocia','Escócia','Skotsko','Шотландія','Szkocja','Škótsko','Шотландия','Scozia','Scotland','Skottland','Skottland'],
    'Spain':      ['🇪🇸','Spain','Spanien','Espagne','España','Espanha','Španělsko','Іспанія','Hiszpania','Španielsko','Испания','Spagna','Tây Ban Nha','Spanien','Spania'],
    'Italy':      ['🇮🇹','Italy','Italien','Italie','Italia','Itália','Itálie','Італія','Włochy','Taliansko','Италия','Italia','Ý','Italien','Italia'],
    'Germany':    ['🇩🇪','Germany','Deutschland','Allemagne','Alemania','Alemanha','Německo','Німеччина','Niemcy','Nemecko','Германия','Germania','Đức','Tyskland','Tyskland'],
    'France':     ['🇫🇷','France','Frankreich','France','Francia','França','Francie','Франція','Francja','Francúzsko','Франция','Francia','Pháp','Frankrike','Frankrike'],
    'Netherlands':['🇳🇱','Netherlands','Niederlande','Pays-Bas','Países Bajos','Países Baixos','Nizozemsko','Нідерланди','Holandia','Holandsko','Нидерландия','Paesi Bassi','Hà Lan','Nederländerna','Nederland'],
    'Portugal':   ['🇵🇹','Portugal','Portugal','Portugal','Portugal','Portugal','Portugalsko','Португалія','Portugalia','Portugalsko','Португалия','Portogallo','Bồ Đào Nha','Portugal','Portugal'],
    'Belgium':    ['🇧🇪','Belgium','Belgien','Belgique','Bélgica','Bélgica','Belgie','Бельгія','Belgia','Belgicko','Белгия','Belgio','Bỉ','Belgien','Belgia'],
    'Turkey':     ['🇹🇷','Turkey','Türkei','Turquie','Turquía','Turquia','Turecko','Туреччина','Turcja','Turecko','Турция','Turchia','Thổ Nhĩ Kỳ','Turkiet','Tyrkia'],
    'Czechia':    ['🇨🇿','Czechia','Tschechien','Tchéquie','Chequia','Chéquia','Česko','Чехія','Czechy','Česko','Чехия','Cechia','Séc','Tjeckien','Tsjekkia'],
    'Austria':    ['🇦🇹','Austria','Österreich','Autriche','Austria','Áustria','Rakousko','Австрія','Austria','Rakúsko','Австрия','Austria','Áo','Österrike','Østerrike'],
    'Switzerland':['🇨🇭','Switzerland','Schweiz','Suisse','Suiza','Suíça','Švýcarsko','Швейцарія','Szwajcaria','Švajčiarsko','Швейцария','Svizzera','Thụy Sĩ','Schweiz','Sveits'],
    'Greece':     ['🇬🇷','Greece','Griechenland','Grèce','Grecia','Grécia','Řecko','Греція','Grecja','Grécko','Гърция','Grecia','Hy Lạp','Grekland','Hellas'],
    'Denmark':    ['🇩🇰','Denmark','Dänemark','Danemark','Dinamarca','Dinamarca','Dánsko','Данія','Dania','Dánsko','Дания','Danimarca','Đan Mạch','Danmark','Danmark'],
    'Poland':     ['🇵🇱','Poland','Polen','Pologne','Polonia','Polónia','Polsko','Польща','Polska','Poľsko','Полша','Polonia','Ba Lan','Polen','Polen'],
    'Norway':     ['🇳🇴','Norway','Norwegen','Norvège','Noruega','Noruega','Norsko','Норвегія','Norwegia','Nórsko','Норвегия','Norvegia','Na Uy','Norge','Norge'],
    'Sweden':     ['🇸🇪','Sweden','Schweden','Suède','Suecia','Suécia','Švédsko','Швеція','Szwecja','Švédsko','Швеция','Svezia','Thụy Điển','Sverige','Sverige'],
    'Croatia':    ['🇭🇷','Croatia','Kroatien','Croatie','Croacia','Croácia','Chorvatsko','Хорватія','Chorwacja','Chorvátsko','Хърватия','Croazia','Croatia','Kroatien','Kroatia'],
    'Serbia':     ['🇷🇸','Serbia','Serbien','Serbie','Serbia','Sérvia','Srbsko','Сербія','Serbia','Srbsko','Сърбия','Serbia','Serbia','Serbien','Serbia'],
    'Ukraine':    ['🇺🇦','Ukraine','Ukraine','Ukraine','Ucrania','Ucrânia','Ukrajina','Україна','Ukraina','Ukrajina','Украйна','Ucraina','Ukraina','Ukraina','Ukraina'],
    'Romania':    ['🇷🇴','Romania','Rumänien','Roumanie','Rumanía','Roménia','Rumunsko','Румунія','Rumunia','Rumunsko','Румъния','Romania','Romania','Rumänien','Romania'],
    'Hungary':    ['🇭🇺','Hungary','Ungarn','Hongrie','Hungría','Hungria','Maďarsko','Угорщина','Węgry','Maďarsko','Унгария','Ungheria','Hungary','Ungern','Ungarn'],
    'Slovakia':   ['🇸🇰','Slovakia','Slowakei','Slovaquie','Eslovaquia','Eslováquia','Slovensko','Словаччина','Słowacja','Slovensko','Словакия','Slovacchia','Slovakia','Slovakien','Slovakia'],
    'Slovenia':   ['🇸🇮','Slovenia','Slowenien','Slovénie','Eslovenia','Eslovénia','Slovinsko','Словенія','Słowenia','Slovinsko','Словения','Slovenia','Slovenia','Slovenien','Slovenia'],
    'Bulgaria':   ['🇧🇬','Bulgaria','Bulgarien','Bulgarie','Bulgaria','Bulgária','Bulharsko','Болгарія','Bułgaria','Bulharsko','България','Bulgaria','Bulgaria','Bulgarien','Bulgaria'],
    'Cyprus':     ['🇨🇾','Cyprus','Zypern','Chypre','Chipre','Chipre','Kypr','Кіпр','Cypr','Cyprus','Кипър','Cipro','Síp','Cypern','Kypros'],
    'Israel':     ['🇮🇱','Israel','Israel','Israël','Israel','Israel','Izrael','Ізраїль','Izrael','Izrael','Израел','Israele','Israel','Israel','Israel'],
    'Azerbaijan': ['🇦🇿','Azerbaijan','Aserbaidschan','Azerbaïdjan','Azerbaiyán','Azerbaijão','Ázerbájdžán','Азербайджан','Azerbejdżan','Azerbajdžan','Азербайджан','Azerbaigian','Azerbaijan','Azerbajdzjan','Aserbajdsjan'],
    'Kazakhstan': ['🇰🇿','Kazakhstan','Kasachstan','Kazakhstan','Kazajistán','Cazaquistão','Kazachstán','Казахстан','Kazachstan','Kazachstan','Казахстан','Kazakistan','Kazakhstan','Kazakstan','Kasakhstan']
  };

  // [ikona, en, de, fr, es, pt, cs, uk, pl, sk, bg, it, vi, sv, no]
  const AT = {
    first_goal:  ['⚽','First goal','Erstes Tor','Premier but','Primer gol','Primeiro golo','První gól','Перший гол','Pierwszy gol','Prvý gól','Първи гол','Primo gol','Bàn thắng đầu tiên','Första målet','Første mål'],
    hat_50:      ['🎯','50 goals','50 Tore','50 buts','50 goles','50 golos','50 gólů','50 голів','50 goli','50 gólov','50 гола','50 gol','50 bàn thắng','50 mål','50 mål'],
    app_100:     ['👟','100 appearances','100 Einsätze','100 apparitions','100 partidos','100 jogos','100 zápasů','100 матчів','100 występów','100 zápasov','100 мача','100 presenze','100 trận','100 matcher','100 kamper'],
    cap_captain: ['©','Club captain','Kapitän des Klubs','Capitaine du club','Capitán del club','Capitão do clube','Kapitán klubu','Капітан клубу','Kapitan klubu','Kapitán klubu','Капитан на клуба','Capitano del club','Đội trưởng CLB','Klubbkapten','Klubbkaptein'],
    nat_call:    ['🇪🇺','National call-up','Nominierung Nationalmannschaft','Sélection en équipe nationale','Convocatoria a la selección','Convocatória à seleção','Nominace do reprezentace','Виклик до збірної','Powołanie do reprezentacji','Nominácia do reprezentácie','Повикване в националния отбор','Convocazione in nazionale','Triệu tập đội tuyển','Landslagsuttagning','Landslagsinnkalling'],
    league_1:    ['🏆','League champion','Meister der Liga','Champion de ligue','Campeón de liga','Campeão da liga','Mistr ligy','Чемпіон ліги','Mistrz ligi','Majster ligy','Шампион на лигата','Campione di campionato','Vô địch giải','Ligamästare','Ligamester'],
    cup_1:       ['🥇','Cup winner','Pokalsieger','Vainqueur de la coupe','Ganador de la copa','Vencedor da taça','Vítěz poháru','Переможець кубка','Zdobywca pucharu','Víťaz pohára','Носител на купата','Vincitore della coppa','Vô địch cúp','Cupvinnare','Cupvinner'],
    wc_1:        ['🌍','World champion','Weltmeister','Champion du monde','Campeón del mundo','Campeão do mundo','Mistr světa','Чемпіон світу','Mistrz świata','Majster sveta','Световен шампион','Campione del mondo','Vô địch thế giới','Världsmästare','Verdensmester'],
    bd_1:        ['🏅','Ballon d’Or','Ballon d’Or','Ballon d’Or','Balón de Oro','Bola de Ouro','Zlatý míč','Золотий м’яч','Złota Piłka','Zlatá lopta','Златната топка','Pallone d’Oro','Quả bóng vàng','Ballon d’Or','Ballon d’Or'],
    iron_man:    ['💪','Iron man','Eiserner Mann','Homme de fer','Hombre de hierro','Homem de ferro','Železný muž','Залізна людина','Żelazny człowiek','Železný muž','Железният човек','Uomo di ferro','Người sắt','Järnmannen','Jernmannen'],
    legend_10:   ['📜','10 seasons','10 Saisons','10 saisons','10 temporadas','10 épocas','10 sezón','10 сезонів','10 sezonów','10 sezón','10 сезона','10 stagioni','10 mùa giải','10 säsonger','10 sesonger']
  };

  // Klubová legenda (club_legend.js)
  const LEG = ['CLUB LEGEND','VEREINSLEGENDE','LÉGENDE DU CLUB','LEYENDA DEL CLUB','LENDA DO CLUBE','LEGENDA KLUBU','ЛЕГЕНДА КЛУБУ','LEGENDA KLUBU','LEGENDA KLUBU','KLUBOVA LEGENDA','LEGGENDA DEL CLUB','HUYỀN THOẠI CLB','KLUBBLEGEND','KLUBBLEGENDE'];

  // Texty dilemat, konce kariéry a hlavičky: klíč = anglický text v relations_retire.js
  const RT = {
    'DILEMMA': ['DILEMMA','DILEMMA','DILEMME','DILEMA','DILEMA','DILEMA','ДИЛЕМА','DYLEMAT','DILEMA','ДИЛЕМА','DILEMMA','LỰA CHỌN KHÓ','DILEMMA','DILEMMA'],
    'CAREER ENDS?': ['CAREER ENDS?','KARRIEREENDE?','FIN DE CARRIÈRE ?','¿FIN DE LA CARRERA?','FIM DA CARREIRA?','KONEC KARIÉRY?','КІНЕЦЬ КАР’ЄРИ?','KONIEC KARIERY?','KONIEC KARIÉRY?','КРАЙ НА КАРИЕРАТА?','FINE CARRIERA?','KẾT THÚC SỰ NGHIỆP?','KARRIÄREN SLUT?','KARRIEREN SLUTT?'],
    'Legacy score': ['Legacy score','Vermächtniswert','Score d\'héritage','Puntuación de legado','Pontuação de legado','Skóre odkazu','Оцінка спадщини','Wynik dziedzictwa','Skóre odkazu','Резултат на наследство','Punteggio eredità','Điểm di sản','Arvspoäng','Arvepoeng'],
    'RETIRE → NEW GENERATION': ['RETIRE → NEW GENERATION','RÜCKTRITT → NEUE GENERATION','RETRAITE → NOUVELLE GÉNÉRATION','RETIRARSE → NUEVA GENERACIÓN','REFORMAR → NOVA GERAÇÃO','UKONČIT → NOVÁ GENERACE','ЗАВЕРШИТИ → НОВЕ ПОКОЛІННЯ','ZAKOŃCZ → NOWE POKOLENIE','UKONČIŤ → NOVÁ GENERÁCIA','ОТТЕГЛЯНЕ → НОВО ПОКОЛЕНИЕ','RITIRATI → NUOVA GENERAZIONE','GIẢI NGHỆ → THẾ HỆ MỚI','AVSLUTA → NY GENERATION','AVSLUTT → NY GENERASJON'],
    'PLAY ONE MORE SEASON': ['PLAY ONE MORE SEASON','NOCH EINE SAISON SPIELEN','JOUER ENCORE UNE SAISON','JUGAR UNA TEMPORADA MÁS','JOGAR MAIS UMA ÉPOCA','HRÁT JEŠTĚ JEDNU SEZÓNU','ЗІГРАТИ ЩЕ ОДИН СЕЗОН','ZAGRAJ JESZCZE JEDEN SEZON','HRAŤ EŠTE JEDNU SEZÓNU','ОЩЕ ЕДИН СЕЗОН','GIOCA ANCORA UNA STAGIONE','CHƠI THÊM MỘT MÙA','SPELA ÄN EN SÄSONG','SPILL ÉN SESONG TIL'],
    'Name of your successor:': ['Name of your successor:','Name des Nachfolgers:','Nom de ton successeur :','Nombre de tu sucesor:','Nome do teu sucessor:','Jméno nástupce:','Ім’я наступника:','Imię następcy:','Meno nástupcu:','Име на наследника:','Nome del tuo successore:','Tên người kế nhiệm:','Namn på din efterträdare:','Navn på etterfølgeren:'],
    'Team': ['Team','Team','Équipe','Equipo','Equipa','Tým','Команда','Drużyna','Tím','Отбор','Squadra','Đội','Lag','Lag'],
    'Fans': ['Fans','Fans','Supporters','Afición','Adeptos','Fanoušci','Фанати','Kibice','Fanúšikovia','Фенове','Tifosi','Người hâm mộ','Fans','Fans'],
    'BADGES': ['BADGES','ABZEICHEN','BADGES','INSIGNIAS','DISTINTIVOS','ODZNAKY','ВІДЗНАКИ','ODZNAKI','ODZNAKY','ЗНАЧКИ','DISTINTIVI','HUY HIỆU','MÄRKEN','MERKER'],
    'CLOSE': ['CLOSE','SCHLIESSEN','FERMER','CERRAR','FECHAR','ZAVŘÍT','ЗАКРИТИ','ZAMKNIJ','ZAVRIEŤ','ЗАТВОРИ','CHIUDI','ĐÓNG','STÄNG','LUKK'],
    'A journalist asks why you were substituted.': ['A journalist asks why you were substituted.','Ein Journalist fragt, warum du ausgewechselt wurdest.','Un journaliste demande pourquoi tu as été remplacé.','Un periodista pregunta por qué te sustituyeron.','Um jornalista pergunta porque foste substituído.','Novinář se ptá, proč jsi byl stažen.','Журналіст питає, чому тебе замінили.','Dziennikarz pyta, dlaczego zszedłeś z boiska.','Novinár sa pýta, prečo si bol stiahnutý.','Журналист пита защо си бил сменен.','Un giornalista chiede perché sei stato sostituito.','Một phóng viên hỏi tại sao bạn bị thay ra.','En journalist frågar varför du byttes ut.','En journalist spør hvorfor du ble byttet ut.'],
    'A teammate blames you for conceding.': ['A teammate blames you for conceding.','Ein Mitspieler gibt dir die Schuld für das Gegentor.','Un coéquipier te reproche le but encaissé.','Un compañero te culpa por el gol encajado.','Um colega culpa-te pelo golo sofrido.','Spoluhráč ti vyčítá obdrženou branku.','Партнер звинувачує тебе у пропущеному голі.','Kolega obwinia cię za stracony gol.','Spoluhráč ti vyčíta inkasovaný gól.','Съотборник те обвинява за допуснатия гол.','Un compagno ti dà la colpa del gol subito.','Một đồng đội đổ lỗi cho bạn vì bàn thua.','En lagkamrat skyller på dig för insläppt mål.','En lagkamerat skylder deg for målet som ble sluppet inn.'],
    'Rumours link you with a bigger club.': ['Rumours link you with a bigger club.','Gerüchte bringen dich mit einem größeren Klub in Verbindung.','Des rumeurs te lient à un plus grand club.','Los rumores te relacionan con un club más grande.','Rumores ligam-te a um clube maior.','Spekulace tě spojují s větším klubem.','Чутки пов’язують тебе з більшим клубом.','Plotki łączą cię z większym klubem.','Špekulácie ťa spájajú s väčším klubom.','Слухове те свързват с по-голям клуб.','Voci ti collegano a un club più grande.','Tin đồn cho rằng bạn sắp sang một câu lạc bộ lớn hơn.','Rykten kopplar dig till en större klubb.','Rykter kobler deg til en større klubb.'],
    'A sponsor invites you to a promo day.': ['A sponsor invites you to a promo day.','Ein Sponsor lädt dich zu einem Promotionstag ein.','Un sponsor t\'invite à une journée promotionnelle.','Un patrocinador te invita a un día promocional.','Um patrocinador convida-te para um dia promocional.','Sponzor tě zve na propagační den.','Спонсор запрошує тебе на промоційний день.','Sponsor zaprasza cię na dzień promocyjny.','Sponzor ťa pozýva na propagačný deň.','Спонсор те кани на промоционален ден.','Uno sponsor ti invita a una giornata promozionale.','Nhà tài trợ mời bạn tham gia một ngày quảng bá.','En sponsor bjuder in dig till en reklamdag.','En sponsor inviterer deg til en reklamedag.'],
    'The squad wants to celebrate a win.': ['The squad wants to celebrate a win.','Die Mannschaft will einen Sieg feiern.','L\'équipe veut fêter une victoire.','La plantilla quiere celebrar una victoria.','O plantel quer celebrar uma vitória.','Tým chce oslavit výhru.','Команда хоче відсвяткувати перемогу.','Drużyna chce świętować zwycięstwo.','Tím chce osláviť výhru.','Отборът иска да отпразнува победа.','La squadra vuole festeggiare una vittoria.','Cả đội muốn ăn mừng chiến thắng.','Laget vill fira en seger.','Laget vil feire en seier.'],
    'Fans ask for a signature after training.': ['Fans ask for a signature after training.','Fans bitten nach dem Training um ein Autogramm.','Des supporters demandent un autographe après l\'entraînement.','Los aficionados piden un autógrafo tras el entrenamiento.','Os adeptos pedem um autógrafo após o treino.','Fanoušci chtějí po tréninku autogram.','Фанати просять автограф після тренування.','Kibice proszą o autograf po treningu.','Fanúšikovia chcú po tréningu autogram.','Феновете искат автограф след тренировката.','Dei tifosi chiedono un autografo dopo l\'allenamento.','Người hâm mộ xin chữ ký sau buổi tập.','Fans ber om autograf efter träningen.','Fansen ber om autograf etter treningen.'],
    'Be honest': ['Be honest','Sei ehrlich','Sois honnête','Sé sincero','Sê honesto','Buď upřímný','Будь чесним','Bądź szczery','Buď úprimný','Бъди откровен','Sii onesto','Thành thật','Var ärlig','Vær ærlig'],
    'Deflect politely': ['Deflect politely','Höflich ausweichen','Éluder poliment','Esquivar amablemente','Desviar educadamente','Zdvořile odvést řeč','Ввічливо ухилитися','Grzecznie uniknąć odpowiedzi','Zdvorilo odviesť reč','Учтиво да отклоня','Glissare con garbo','Lảng tránh một cách lịch sự','Svara undvikande men artigt','Svare unnvikende på en høflig måte'],
    'Apologise': ['Apologise','Entschuldigen','S\'excuser','Disculparte','Pedir desculpa','Omluvit se','Вибачитися','Przeprosić','Ospravedlniť sa','Да се извиниш','Scusarsi','Xin lỗi','Be om ursäkt','Be om unnskyldning'],
    'Ignore him': ['Ignore him','Ihn ignorieren','L\'ignorer','Ignorarlo','Ignorá-lo','Ignorovat ho','Ігнорувати його','Zignorować go','Ignorovať ho','Да го игнорираш','Ignorarlo','Phớt lờ anh ấy','Ignorera honom','Ignorere ham'],
    'Deny publicly': ['Deny publicly','Öffentlich dementieren','Démentir publiquement','Desmentirlo públicamente','Desmentir publicamente','Veřejně popřít','Публічно спростувати','Publicznie zaprzeczyć','Verejne poprieť','Публично да отречеш','Smentire pubblicamente','Công khai phủ nhận','Dementera offentligt','Dementere offentlig'],
    'Say you are open to it': ['Say you are open to it','Sagen, dass du offen dafür bist','Dire que tu es ouvert à l\'idée','Decir que estás abierto a ello','Dizer que estás aberto à ideia','Říct, že jsi otevřený','Сказати, що ти відкритий до цього','Powiedzieć, że jesteś otwarty','Povedať, že si otvorený','Да кажеш, че си отворен','Dire che sei aperto all\'idea','Nói rằng bạn sẵn sàng','Säga att du är öppen för det','Si at du er åpen for det'],
    'Attend': ['Attend','Teilnehmen','Y aller','Asistir','Comparecer','Zúčastnit se','Прийти','Wziąć udział','Zúčastniť sa','Да участваш','Partecipare','Tham dự','Delta','Delta'],
    'Skip it, rest': ['Skip it, rest','Auslassen und ausruhen','Passer, te reposer','Saltártelo y descansar','Faltar e descansar','Vynechat a odpočinout si','Пропустити, відпочити','Odpuścić i odpocząć','Vynechať a oddýchnuť si','Да пропуснеш и да си починеш','Saltarlo e riposare','Bỏ qua và nghỉ ngơi','Skippa och vila','Hopp over og hvile'],
    'Party with the team': ['Party with the team','Mit dem Team feiern','Faire la fête avec l\'équipe','Celebrarlo con el equipo','Festejar com a equipa','Oslavit s týmem','Святкувати з командою','Świętować z drużyną','Osláviť s tímom','Да празнуваш с отбора','Festeggiare con la squadra','Ăn mừng cùng đội','Fira med laget','Feire med laget'],
    'Early night and training': ['Early night and training','Früh ins Bett und trainieren','Coucher tôt et s\'entraîner','Acostarse pronto y entrenar','Deitar cedo e treinar','Brzy spát a trénovat','Рано спати і тренуватися','Wcześnie spać i trenować','Skoro spať a trénovať','Рано да легнеш и да тренираш','Dormire presto e allenarsi','Ngủ sớm và tập luyện','Tidig läggning och träning','Tidlig leggetid og trening'],
    'Sign everything': ['Sign everything','Alles signieren','Tout signer','Firmarlo todo','Assinar tudo','Podepsat vše','Підписати все','Podpisać wszystko','Podpísať všetko','Да подпишеш всичко','Firmare tutto','Ký tất cả','Skriva på allt','Signere alt'],
    'Stay focused': ['Stay focused','Konzentriert bleiben','Rester concentré','Mantenerse concentrado','Manter o foco','Zůstat soustředěný','Залишатися зосередженим','Zachować koncentrację','Zostať sústredený','Да останеш концентриран','Restare concentrato','Giữ tập trung','Förbli fokuserad','Holde fokus'],
    'Team ': ['Team','Team','Équipe','Equipo','Equipa','Tým','Команда','Drużyna','Tím','Отбор','Squadra','Đội','Lag','Lag']
  };
  delete RT['Team '];

  // Veřejné hooky
  window.PR_RT = en => (RT[en] ? t(RT[en]) : en);
  window.PR_AT = id => (AT[id] ? ta(AT[id]) : null);
  window.PR_LT = k => (k === 'legend' ? t(LEG) : null);

  // Seznam národností (#nt) a startovní země (#cc) v jazyce hry
  function fillNat() {
    const nt = document.getElementById('nt'), cc = document.getElementById('cc');
    if (!nt) return;
    const i = idx(), prev = nt.value;
    const list = Object.keys(NAT)
      .map(k => ({ v: NAT[k][0] + ' ' + k, f: NAT[k][0], n: ta(NAT[k]) }))
      .sort((a, b) => a.n.localeCompare(b.n, LG[i]));
    nt.innerHTML = list.map(o => `<option value="${o.v}">${o.f} ${o.n}</option>`).join('');
    if ([...nt.options].some(o => o.value === prev)) nt.value = prev;
    if (cc && typeof CT !== 'undefined') {
      const cv = cc.value;
      cc.innerHTML = CT.map((c, k) => {
        const e = NAT[KEY(c[1])];
        return `<option value="${k}">${e ? e[0] + ' ' + ta(e) : c[0] + ' ' + c[1]}</option>`;
      }).join('');
      cc.value = cv;
    }
  }

  // Odznaky: vitrína v překladech
  function showAch() {
    const s = (window.PR && PR.AS != null) ? PR.AS : -1;
    let got = [];
    try { got = JSON.parse(localStorage.getItem('pr_ach_' + s) || '[]'); } catch (e) {}
    const html = Object.keys(AT).map(id =>
      `<div style="opacity:${got.includes(id) ? 1 : .3};margin:4px 0"><span style="font-size:18px">${AT[id][0]}</span> ${ta(AT[id])}</div>`).join('');
    let ov = document.getElementById('ach_overlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'ach_overlay';
      ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.8);z-index:10001;display:flex;align-items:center;justify-content:center;padding:12px';
      ov.onclick = e => { if (e.target === ov) ov.style.display = 'none'; };
      document.body.appendChild(ov);
    }
    ov.innerHTML = `<div class="card" style="width:100%;max-width:400px;max-height:85vh;overflow:auto;background:#0a2416;border:2px solid #ffd23f">
      <h2>${PR_RT('BADGES')}</h2>${html}
      <button onclick="this.closest('#ach_overlay').style.display='none'">${PR_RT('CLOSE')}</button></div>`;
    ov.style.display = 'flex';
  }

  fillNat();
  document.addEventListener('pr:lang', fillNat);
  if (window.PR_ACH) PR_ACH.show = showAch;
})();
