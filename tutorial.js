/* Pitch Rise – interactive tutorial + game guide (14 languages). Loaded last in index.html */
(function(){
/* order: 0 next,1 back,2 skip,3 finish,4 guide title,5 close,6 start tutorial,7-10 tab titles,11-16 step titles,17-22 step texts,23-26 guide tabs */
const TT={
en:["Next","Back","Skip tutorial","Let's play!","GAME GUIDE","CLOSE","▶ START TUTORIAL",
"Match & Positions","Career & Captain","Leagues & Cups","Training & Shop",
"Your Player & OVR","Energy, Mood & Training","Matches & Key Moments","Squad Role & Contracts","League Pyramid & Cups","Luxury Shop & Sponsors",
"Here you see your position (GK, DEF, MID, FWD), age and OVR, the overall rating from your 5 skills. Stats grow slowly over a 15–20 season career, and decline after about 31.",
"Train up to 2 times per week; each session costs 15 energy plus XP and money. Low energy raises injury risk and hurts match ratings, so rest and keep Mood high. The 5 position skills raise your OVR.",
"A match simulates 90 minutes and pauses for Key Moments built for your position: tap, time or pick to win them. Use ⏸️ (or P / Esc) to pause any time. Better ratings give more XP, money and fame.",
"Rise from Reserve Squad to Impact Sub to Key Starter with strong ratings and manager trust, then earn the Captain's armband (©). Contracts last several seasons; clubs send transfer offers and you can extend or request a move.",
"Four tiers, down to Tier 4. Colored table zones show promotion, play-offs and relegation. Tier 1 clubs reach the Champions, Europa or Conference League. Domestic cups run all season; national call-ups bring EURO, Nations League and the World Cup.",
"Earn money from wages, match bonuses and sponsors. Spend it on staff, lifestyle assets, one-time energy boosters and rotating gear for your position. Items have weekly upkeep, so watch your balance.",
"GK: tap LEFT, MID or RIGHT to dive where the ball is going.\nDEF: hit the green zone to tackle or head (gold = perfect); tap a side to block shots.\nMID: tap the open lane (green ring) for passes and dribbles; time shots and interceptions.\nFWD: time finishes and headers; pick the free lane to dribble past.\nKeys: ← ↑ → or Space.",
"You start in the Reserve Squad (reduced rewards), then become Impact Sub, then Key Starter. Good ratings and training raise manager trust; poor form lowers it.\nAfter 2+ seasons as a trusted Key Starter with high ratings you become club captain (©): +15% wage and team talks before big matches.\nWhen a contract ends, extend, stay or join another club.",
"Table colors: green = promotion, yellow = play-offs, red = relegation. Tier 1 zones give Champions, Europa and Conference League places.\nDomestic cup and League Cup are knockouts.\nFrom OVR 72 you get national call-ups: Nations League, continental championship (EURO), World Cup qualifiers and the World Cup every 4th season.",
"Training: max 2 sessions per week, each costs 15 energy, XP and money. Energy below 35% greatly raises injury risk; matches and rest restore it.\nInjured players miss matches.\nLuxury Shop: staff (nutritionist, physio, agent), cars, homes and gear (Fame and Mood, weekly upkeep), plus boosters and position gear."],
de:["Weiter","Zurück","Tutorial überspringen","Los geht's!","SPIELANLEITUNG","SCHLIESSEN","▶ TUTORIAL STARTEN",
"Spiel & Positionen","Karriere & Kapitän","Ligen & Pokale","Training & Shop",
"Dein Spieler & OVR","Energie, Stimmung & Training","Spiele & Schlüsselmomente","Kaderrolle & Verträge","Ligapyramide & Pokale","Luxusshop & Sponsoren",
"Hier siehst du Position (GK, DEF, MID, FWD), Alter und OVR, die Gesamtwertung aus deinen 5 Werten. Werte wachsen langsam über eine Karriere von 15–20 Saisons und sinken ab etwa 31.",
"Trainiere bis zu 2-mal pro Woche; jede Einheit kostet 15 Energie sowie XP und Geld. Wenig Energie erhöht das Verletzungsrisiko und senkt die Spielnote, also ruhe dich aus und halte die Stimmung hoch. Die 5 Positionswerte steigern dein OVR.",
"Ein Spiel simuliert 90 Minuten und stoppt für Schlüsselmomente passend zu deiner Position: tippen, timen oder wählen. Mit ⏸️ (oder P / Esc) pausierst du jederzeit. Bessere Noten bringen mehr XP, Geld und Ruhm.",
"Steige mit guten Noten und Trainervertrauen von Reserve über Joker zum Stammspieler auf und erhalte dann die Kapitänsbinde (©). Verträge laufen mehrere Saisons; Vereine schicken Angebote, du kannst verlängern oder einen Wechsel verlangen.",
"Vier Ligastufen bis Stufe 4. Farbige Tabellenzonen zeigen Aufstieg, Play-offs und Abstieg. Erstligisten erreichen Champions, Europa oder Conference League. Pokale laufen die ganze Saison; Nominierungen bringen EURO, Nations League und WM.",
"Verdiene Geld mit Gehalt, Spielprämien und Sponsoren. Gib es für Betreuer, Lifestyle, einmalige Energie-Booster und wechselnde Ausrüstung für deine Position aus. Gegenstände haben wöchentliche Kosten, achte auf dein Guthaben.",
"TW: tippe LINKS, MITTE oder RECHTS, um dorthin zu hechten, wohin der Ball fliegt.\nABW: triff die grüne Zone für Zweikampf oder Kopfball (Gold = perfekt); tippe eine Seite, um Schüsse zu blocken.\nMF: tippe die freie Bahn (grüner Ring) für Pässe und Dribblings; timen bei Schüssen und Abfangen.\nST: timen bei Abschlüssen und Kopfbällen; wähle die freie Bahn zum Dribbeln.\nTasten: ← ↑ → oder Leertaste.",
"Du startest im Reserveteam (geringere Belohnung), wirst dann Joker und schließlich Stammspieler. Gute Noten und Training steigern das Trainervertrauen, schwache Form senkt es.\nNach 2+ Saisons als vertrauter Stammspieler mit hohen Noten wirst du Kapitän (©): +15 % Gehalt und Ansprachen vor Großspielen.\nLäuft der Vertrag aus, verlängere, bleibe oder wechsle.",
"Tabellenfarben: grün = Aufstieg, gelb = Play-offs, rot = Abstieg. Zonen der 1. Liga bringen Plätze in Champions, Europa und Conference League.\nLandespokal und Ligapokal sind K.-o.-Wettbewerbe.\nAb OVR 72 gibt es Nationalmannschafts-Nominierungen: Nations League, Kontinentalmeisterschaft (EURO), WM-Quali und alle 4 Saisons die WM.",
"Training: max. 2 Einheiten pro Woche, je 15 Energie, XP und Geld. Unter 35 % Energie steigt das Verletzungsrisiko stark; Spiele und Ruhe füllen sie auf.\nVerletzte Spieler verpassen Spiele.\nLuxusshop: Betreuer (Ernährung, Physio, Berater), Autos, Häuser und Ausrüstung (Ruhm und Stimmung, wöchentliche Kosten) sowie Booster und Positionsausrüstung."],
fr:["Suivant","Retour","Passer le tutoriel","On joue !","GUIDE DU JEU","FERMER","▶ LANCER LE TUTORIEL",
"Match & Postes","Carrière & Capitaine","Ligues & Coupes","Entraînement & Boutique",
"Ton joueur & OVR","Énergie, moral & entraînement","Matchs & moments clés","Rôle & contrats","Pyramide & coupes","Boutique de luxe & sponsors",
"Tu vois ici ton poste (GK, DEF, MID, FWD), ton âge et ton OVR, la note globale de tes 5 stats. Elles progressent lentement sur 15 à 20 saisons de carrière et baissent vers 31 ans.",
"Entraîne-toi jusqu'à 2 fois par semaine ; chaque séance coûte 15 d'énergie, de l'XP et de l'argent. Une énergie basse augmente le risque de blessure et baisse tes notes : repose-toi et garde un bon moral. Les 5 stats de ton poste font monter l'OVR.",
"Un match simule 90 minutes et s'arrête pour des moments clés adaptés à ton poste : touche, minute le geste ou choisis. Utilise ⏸️ (ou P / Échap) pour mettre en pause. De meilleures notes rapportent XP, argent et célébrité.",
"Passe de l'équipe réserve à remplaçant décisif puis titulaire grâce aux notes et à la confiance du coach, puis obtiens le brassard (©). Les contrats durent plusieurs saisons ; des clubs font des offres, tu peux prolonger ou demander un transfert.",
"Quatre divisions, jusqu'à la D4. Les zones colorées du classement montrent promotion, barrages et relégation. Les clubs de D1 visent la Ligue des champions, l'Europa ou la Conférence. Les coupes durent toute la saison ; la sélection ouvre l'EURO, la Ligue des nations et la Coupe du monde.",
"Gagne de l'argent avec salaire, primes de match et sponsors. Dépense-le en staff, style de vie, boosters d'énergie ponctuels et équipement tournant pour ton poste. Les achats ont un coût hebdomadaire, surveille ton solde.",
"GK : touche GAUCHE, MILIEU ou DROITE pour plonger là où va le ballon.\nDEF : vise la zone verte pour tacler ou dégager de la tête (or = parfait) ; touche un côté pour contrer les tirs.\nMID : touche la voie libre (cercle vert) pour passes et dribbles ; minute tirs et interceptions.\nFWD : minute finitions et têtes ; choisis la voie libre pour dribbler.\nTouches : ← ↑ → ou Espace.",
"Tu débutes en équipe réserve (récompenses réduites), puis remplaçant décisif, puis titulaire. De bonnes notes et l'entraînement augmentent la confiance du coach, une mauvaise forme la baisse.\nAprès 2+ saisons comme titulaire de confiance avec de hautes notes, tu deviens capitaine (©) : +15 % de salaire et discours avant les grands matchs.\nÀ la fin du contrat, prolonge, reste ou rejoins un autre club.",
"Couleurs : vert = promotion, jaune = barrages, rouge = relégation. Les places de D1 mènent à la Ligue des champions, l'Europa et la Conférence.\nCoupe nationale et Coupe de la Ligue sont à élimination directe.\nÀ partir de 72 OVR, tu es sélectionné : Ligue des nations, championnat continental (EURO), qualifications et Coupe du monde tous les 4 ans.",
"Entraînement : 2 séances max par semaine, chacune coûte 15 d'énergie, XP et argent. Sous 35 % d'énergie, le risque de blessure grimpe ; matchs et repos la restaurent.\nUn joueur blessé rate les matchs.\nBoutique : staff (nutrition, kiné, agent), voitures, maisons, équipement (célébrité et moral, coût hebdomadaire), boosters et équipement de poste."],
es:["Siguiente","Atrás","Saltar tutorial","¡A jugar!","GUÍA DEL JUEGO","CERRAR","▶ INICIAR TUTORIAL",
"Partido y posiciones","Carrera y capitán","Ligas y copas","Entreno y tienda",
"Tu jugador y OVR","Energía, ánimo y entreno","Partidos y momentos clave","Rol y contratos","Pirámide y copas","Tienda de lujo y patrocinios",
"Aquí ves tu posición (GK, DEF, MID, FWD), edad y OVR, la nota global de tus 5 atributos. Crecen despacio durante una carrera de 15–20 temporadas y bajan hacia los 31.",
"Entrena hasta 2 veces por semana; cada sesión cuesta 15 de energía, XP y dinero. Con poca energía sube el riesgo de lesión y bajan tus notas: descansa y mantén el ánimo alto. Los 5 atributos de tu posición suben el OVR.",
"Un partido simula 90 minutos y se detiene en momentos clave de tu posición: toca, sincroniza o elige. Usa ⏸️ (o P / Esc) para pausar. Mejores notas dan más XP, dinero y fama.",
"Sube de Filial a Revulsivo y a Titular con buenas notas y confianza del míster, y luego consigue el brazalete (©). Los contratos duran varias temporadas; llegan ofertas y puedes renovar o pedir el traspaso.",
"Cuatro niveles, hasta el Nivel 4. Los colores de la tabla marcan ascenso, play-offs y descenso. Los clubes de Primera acceden a Champions, Europa o Conference League. Las copas duran toda la temporada; las convocatorias traen la Eurocopa, la Liga de Naciones y el Mundial.",
"Gana dinero con salario, primas y patrocinadores. Gástalo en staff, estilo de vida, potenciadores de energía puntuales y equipamiento rotativo para tu posición. Los artículos tienen coste semanal: vigila tu saldo.",
"GK: toca IZQ., CENTRO o DCHA. para lanzarte hacia donde va el balón.\nDEF: acierta la zona verde para entrar o cabecear (oro = perfecto); toca un lado para bloquear tiros.\nMID: toca el carril libre (aro verde) para pases y regates; sincroniza tiros e intercepciones.\nFWD: sincroniza remates y cabezazos; elige el carril libre para regatear.\nTeclas: ← ↑ → o Espacio.",
"Empiezas en la Filial (menos recompensas), luego Revulsivo y después Titular. Buenas notas y entrenamiento suben la confianza del míster; la mala forma la baja.\nTras 2+ temporadas como titular de confianza con notas altas serás capitán (©): +15 % de salario y charlas antes de partidos grandes.\nAl acabar el contrato, renueva, quédate o ficha por otro club.",
"Colores: verde = ascenso, amarillo = play-offs, rojo = descenso. Las zonas de Primera dan plazas en Champions, Europa y Conference League.\nLa copa nacional y la Copa de la Liga son eliminatorias.\nDesde OVR 72 te convoca tu selección: Liga de Naciones, campeonato continental (EURO), clasificatorias y el Mundial cada 4 temporadas.",
"Entreno: máx. 2 sesiones por semana, cada una cuesta 15 de energía, XP y dinero. Por debajo del 35 % de energía el riesgo de lesión se dispara; partidos y descanso la recuperan.\nLos lesionados se pierden partidos.\nTienda: staff (nutrición, fisio, agente), coches, casas y equipamiento (fama y ánimo, coste semanal), además de potenciadores y equipo de posición."],
pt:["Seguinte","Voltar","Saltar tutorial","Vamos jogar!","GUIA DO JOGO","FECHAR","▶ INICIAR TUTORIAL",
"Jogo e posições","Carreira e capitão","Ligas e taças","Treino e loja",
"O teu jogador e OVR","Energia, moral e treino","Jogos e momentos-chave","Papel e contratos","Pirâmide e taças","Loja de luxo e patrocínios",
"Aqui vês a tua posição (GK, DEF, MID, FWD), idade e OVR, a nota global dos teus 5 atributos. Crescem devagar numa carreira de 15–20 épocas e descem por volta dos 31.",
"Treina até 2 vezes por semana; cada sessão custa 15 de energia, XP e dinheiro. Pouca energia aumenta o risco de lesão e baixa as notas: descansa e mantém a moral alta. Os 5 atributos da tua posição sobem o OVR.",
"Um jogo simula 90 minutos e pára em momentos-chave da tua posição: toca, acerta o tempo ou escolhe. Usa ⏸️ (ou P / Esc) para pausar. Melhores notas dão mais XP, dinheiro e fama.",
"Sobe da Equipa B a Suplente de impacto e a Titular com boas notas e confiança do treinador, e depois ganha a braçadeira (©). Os contratos duram várias épocas; chegam ofertas e podes renovar ou pedir transferência.",
"Quatro escalões, até ao Escalão 4. As cores da tabela mostram subida, play-offs e descida. Clubes da 1.ª divisão chegam à Liga dos Campeões, Liga Europa ou Conferência. As taças decorrem todo o ano; as convocatórias trazem o EURO, a Liga das Nações e o Mundial.",
"Ganha dinheiro com salário, bónus de jogo e patrocinadores. Gasta em staff, estilo de vida, reforços de energia pontuais e equipamento rotativo da tua posição. Os itens têm custo semanal: vigia o saldo.",
"GK: toca ESQ., CENTRO ou DIR. para mergulhar para onde vai a bola.\nDEF: acerta na zona verde para desarmar ou cabecear (ouro = perfeito); toca num lado para bloquear remates.\nMID: toca na faixa livre (anel verde) para passes e dribles; acerta o tempo em remates e interceções.\nFWD: acerta o tempo em finalizações e cabeceamentos; escolhe a faixa livre para driblar.\nTeclas: ← ↑ → ou Espaço.",
"Começas na Equipa B (menos recompensas), depois Suplente de impacto e Titular. Boas notas e treino aumentam a confiança do treinador; má forma diminui-a.\nApós 2+ épocas como titular de confiança com notas altas serás capitão (©): +15 % de salário e palestras antes de jogos grandes.\nQuando o contrato acaba, renova, fica ou muda de clube.",
"Cores: verde = subida, amarelo = play-offs, vermelho = descida. As zonas da 1.ª divisão dão lugares na Liga dos Campeões, Liga Europa e Conferência.\nTaça nacional e Taça da Liga são eliminatórias.\nA partir de OVR 72 és convocado: Liga das Nações, campeonato continental (EURO), qualificação e Mundial a cada 4 épocas.",
"Treino: máx. 2 sessões por semana, cada uma custa 15 de energia, XP e dinheiro. Abaixo de 35 % de energia o risco de lesão sobe muito; jogos e descanso recuperam-na.\nLesionados falham jogos.\nLoja: staff (nutrição, fisio, agente), carros, casas e equipamento (fama e moral, custo semanal), além de reforços e equipamento de posição."],
cs:["Další","Zpět","Přeskočit tutoriál","Jdeme hrát!","PRŮVODCE HROU","ZAVŘÍT","▶ SPUSTIT TUTORIÁL",
"Zápas a posty","Kariéra a kapitán","Ligy a poháry","Trénink a obchod",
"Tvůj hráč a OVR","Energie, nálada a trénink","Zápasy a klíčové momenty","Role v týmu a smlouvy","Ligová pyramida a poháry","Luxusní obchod a sponzoři",
"Tady vidíš svůj post (GK, DEF, MID, FWD), věk a OVR, celkové hodnocení z 5 dovedností. Rostou pomalu během kariéry dlouhé 15–20 sezón a kolem 31 let klesají.",
"Trénuj nejvýše 2× týdně; každý trénink stojí 15 energie, XP a peníze. Nízká energie zvyšuje riziko zranění a snižuje hodnocení, proto odpočívej a udržuj dobrou náladu. 5 dovedností tvého postu zvyšuje OVR.",
"Zápas simuluje 90 minut a zastaví se u klíčových momentů pro tvůj post: klepni, načasuj nebo vyber. Pauzu zapneš tlačítkem ⏸️ (nebo P / Esc). Lepší hodnocení dává víc XP, peněz a slávy.",
"S dobrým hodnocením a důvěrou trenéra postupuješ z rezervy přes střídajícího hráče do základní sestavy a pak získáš kapitánskou pásku (©). Smlouvy trvají několik sezón; kluby posílají nabídky a můžeš prodloužit nebo žádat o přestup.",
"Čtyři ligy až po 4. ligu. Barevné zóny tabulky značí postup, baráž a sestup. Kluby 1. ligy se dostanou do Ligy mistrů, Evropské nebo Konferenční ligy. Poháry se hrají celou sezónu; nominace přinese EURO, Ligu národů a MS.",
"Peníze získáš z platu, prémií za zápasy a od sponzorů. Utrácej za tým lidí, životní styl, jednorázové energetické boostery a střídavé vybavení pro svůj post. Položky mají týdenní náklady, hlídej si zůstatek.",
"GK: klepni VLEVO, STŘED nebo VPRAVO a skoč tam, kam letí míč.\nDEF: trefa do zelené zóny je skluz nebo hlavička (zlatá = perfektní); klepnutím na stranu blokuješ střely.\nMID: klepni na volný pruh (zelený kruh) pro přihrávky a kličky; střely a zachycení načasuj.\nFWD: načasuj zakončení a hlavičky; vyber volný pruh pro kličku.\nKlávesy: ← ↑ → nebo mezerník.",
"Začínáš v rezervě (nižší odměny), pak jsi střídající hráč a nakonec opora sestavy. Dobré hodnocení a trénink zvyšují důvěru trenéra, špatná forma ji snižuje.\nPo 2+ sezónách jako důvěryhodná opora s vysokým hodnocením se staneš kapitánem (©): +15 % k platu a proslovy před velkými zápasy.\nPo skončení smlouvy prodluž, zůstaň, nebo přestup jinam.",
"Barvy tabulky: zelená = postup, žlutá = baráž, červená = sestup. Zóny 1. ligy dávají místa v Lize mistrů, Evropské a Konferenční lize.\nDomácí pohár a Ligový pohár jsou vyřazovací.\nOd OVR 72 dostaneš nominaci: Liga národů, kontinentální šampionát (EURO), kvalifikace a MS každou 4. sezónu.",
"Trénink: max. 2× týdně, každý stojí 15 energie, XP a peníze. Pod 35 % energie riziko zranění prudce roste; zápasy a odpočinek ji obnovují.\nZraněný hráč zápasy vynechá.\nObchod: tým lidí (výživa, fyzio, agent), auta, domy a vybavení (sláva a nálada, týdenní náklady), boostery a vybavení pro post."],
uk:["Далі","Назад","Пропустити навчання","Граймо!","ПОСІБНИК","ЗАКРИТИ","▶ ПОЧАТИ НАВЧАННЯ",
"Матч і позиції","Кар'єра і капітан","Ліги та кубки","Тренування і магазин",
"Твій гравець і OVR","Енергія, настрій і тренування","Матчі та ключові моменти","Роль у складі та контракти","Піраміда ліг і кубки","Розкішний магазин і спонсори",
"Тут твоя позиція (GK, DEF, MID, FWD), вік і OVR — загальний рейтинг із 5 навичок. Вони ростуть повільно протягом кар'єри в 15–20 сезонів і падають приблизно після 31 року.",
"Тренуйся до 2 разів на тиждень; кожне тренування коштує 15 енергії, XP і гроші. Низька енергія збільшує ризик травм і знижує рейтинг, тож відпочивай і підтримуй настрій. 5 навичок позиції підвищують OVR.",
"Матч симулює 90 хвилин і зупиняється на ключових моментах для твоєї позиції: торкайся, влучай у час або вибирай. Кнопка ⏸️ (або P / Esc) ставить паузу. Вищий рейтинг дає більше XP, грошей і слави.",
"З хорошим рейтингом і довірою тренера піднімайся з резерву до гравця з лави, а потім до основи, і здобудь капітанську пов'язку (©). Контракти тривають кілька сезонів; клуби надсилають пропозиції, можна продовжити контракт або просити трансфер.",
"Чотири рівні, до 4-го. Кольорові зони таблиці показують підвищення, плей-оф і вильот. Клуби вищої ліги потрапляють до Ліги чемпіонів, Ліги Європи чи Ліги конференцій. Кубки тривають увесь сезон; виклики до збірної відкривають ЄВРО, Лігу націй і ЧС.",
"Заробляй гроші із зарплати, бонусів за матчі та спонсорів. Витрачай на штаб, спосіб життя, разові бустери енергії та спорядження для своєї позиції. Покупки мають тижневе утримання, стеж за балансом.",
"GK: торкнись ЛІВО, ЦЕНТР або ПРАВО, щоб стрибнути туди, куди летить м'яч.\nDEF: влучай у зелену зону для відбору чи удару головою (золото = ідеально); торкнись сторони, щоб блокувати удар.\nMID: торкайся вільної доріжки (зелене коло) для передач і дриблінгу; удари та перехоплення — вчасно.\nFWD: завершення й удари головою — вчасно; обирай вільну доріжку для дриблінгу.\nКлавіші: ← ↑ → або пробіл.",
"Ти починаєш у резерві (менші нагороди), далі гравець із лави, потім основа. Хороший рейтинг і тренування підвищують довіру тренера, погана форма знижує.\nПісля 2+ сезонів в основі з високим рейтингом ти станеш капітаном (©): +15 % до зарплати та промови перед великими матчами.\nКоли контракт завершується, продовж його, залишся або перейди в інший клуб.",
"Кольори таблиці: зелений — підвищення, жовтий — плей-оф, червоний — вильот. Зони вищої ліги дають путівки до Ліги чемпіонів, Ліги Європи та Ліги конференцій.\nНаціональний кубок і Кубок ліги — на вибування.\nВід OVR 72 тебе викликають до збірної: Ліга націй, континентальний чемпіонат (ЄВРО), кваліфікація та ЧС кожного 4-го сезону.",
"Тренування: макс. 2 на тиждень, кожне коштує 15 енергії, XP і гроші. Нижче 35 % енергії ризик травм різко зростає; матчі та відпочинок її відновлюють.\nТравмовані гравці пропускають матчі.\nМагазин: штаб (дієтолог, фізіо, агент), авто, житло та спорядження (слава й настрій, тижневе утримання), бустери та спорядження позиції."],
pl:["Dalej","Wstecz","Pomiń samouczek","Gramy!","PRZEWODNIK","ZAMKNIJ","▶ URUCHOM SAMOUCZEK",
"Mecz i pozycje","Kariera i kapitan","Ligi i puchary","Trening i sklep",
"Twój zawodnik i OVR","Energia, nastrój i trening","Mecze i kluczowe momenty","Rola w kadrze i kontrakty","Piramida lig i puchary","Luksusowy sklep i sponsorzy",
"Tu widzisz pozycję (GK, DEF, MID, FWD), wiek i OVR, czyli ogólną ocenę z 5 umiejętności. Rosną powoli w trakcie kariery trwającej 15–20 sezonów i spadają około 31. roku życia.",
"Trenuj maksymalnie 2 razy w tygodniu; każdy trening kosztuje 15 energii, XP i pieniądze. Niska energia zwiększa ryzyko kontuzji i obniża oceny, więc odpoczywaj i dbaj o nastrój. 5 umiejętności pozycji podnosi OVR.",
"Mecz symuluje 90 minut i zatrzymuje się na kluczowych momentach dla twojej pozycji: dotknij, trafiaj w czas lub wybieraj. Przyciskiem ⏸️ (lub P / Esc) zapauzujesz grę. Lepsze oceny dają więcej XP, pieniędzy i sławy.",
"Z dobrymi ocenami i zaufaniem trenera awansujesz z rezerw przez rezerwowego do podstawowego składu, a potem dostaniesz opaskę kapitana (©). Kontrakty trwają kilka sezonów; kluby składają oferty, możesz przedłużyć umowę lub poprosić o transfer.",
"Cztery poziomy, aż do 4. ligi. Kolory w tabeli pokazują awans, baraże i spadek. Kluby z 1. ligi grają w Lidze Mistrzów, Lidze Europy lub Lidze Konferencji. Puchary trwają cały sezon; powołania do kadry dają EURO, Ligę Narodów i MŚ.",
"Zarabiaj na pensji, premiach meczowych i sponsorach. Wydawaj na sztab, styl życia, jednorazowe boostery energii i rotujący sprzęt dla swojej pozycji. Przedmioty mają tygodniowe koszty, pilnuj salda.",
"GK: dotknij LEWO, ŚRODEK lub PRAWO, by rzucić się tam, gdzie leci piłka.\nDEF: trafiaj w zieloną strefę, by odebrać piłkę lub główkować (złoto = idealnie); dotknij strony, by blokować strzały.\nMID: dotykaj wolnego toru (zielony okrąg) przy podaniach i dryblingu; strzały i przechwyty w odpowiednim momencie.\nFWD: wykończenia i główki w odpowiednim momencie; wybierz wolny tor do dryblingu.\nKlawisze: ← ↑ → lub spacja.",
"Zaczynasz w rezerwach (mniejsze nagrody), potem jesteś rezerwowym, a na końcu graczem podstawowym. Dobre oceny i trening zwiększają zaufanie trenera, słaba forma je obniża.\nPo 2+ sezonach jako zaufany gracz podstawowy z wysokimi ocenami zostaniesz kapitanem (©): +15 % pensji i przemowy przed ważnymi meczami.\nGdy kontrakt wygasa, przedłuż go, zostań lub przejdź do innego klubu.",
"Kolory tabeli: zielony = awans, żółty = baraże, czerwony = spadek. Strefy 1. ligi dają miejsca w Lidze Mistrzów, Lidze Europy i Lidze Konferencji.\nPuchar krajowy i Puchar Ligi to rozgrywki pucharowe.\nOd OVR 72 dostajesz powołania: Liga Narodów, mistrzostwa kontynentu (EURO), eliminacje i MŚ co 4. sezon.",
"Trening: maks. 2 w tygodniu, każdy kosztuje 15 energii, XP i pieniądze. Poniżej 35 % energii ryzyko kontuzji mocno rośnie; mecze i odpoczynek ją odnawiają.\nKontuzjowani nie grają.\nSklep: sztab (dietetyk, fizjo, agent), auta, domy i sprzęt (sława i nastrój, tygodniowe koszty), boostery oraz sprzęt dla pozycji."],
sk:["Ďalej","Späť","Preskočiť tutoriál","Ideme hrať!","PRÍRUČKA K HRE","ZAVRIEŤ","▶ SPUSTIŤ TUTORIÁL",
"Zápas a posty","Kariéra a kapitán","Ligy a poháre","Tréning a obchod",
"Tvoj hráč a OVR","Energia, nálada a tréning","Zápasy a kľúčové momenty","Rola v tíme a zmluvy","Ligová pyramída a poháre","Luxusný obchod a sponzori",
"Tu vidíš svoj post (GK, DEF, MID, FWD), vek a OVR, celkové hodnotenie z 5 zručností. Rastú pomaly počas kariéry dlhej 15–20 sezón a okolo 31 rokov klesajú.",
"Trénuj najviac 2× týždenne; každý tréning stojí 15 energie, XP a peniaze. Nízka energia zvyšuje riziko zranenia a znižuje hodnotenie, preto oddychuj a udržuj dobrú náladu. 5 zručností tvojho postu zvyšuje OVR.",
"Zápas simuluje 90 minút a zastaví sa pri kľúčových momentoch pre tvoj post: klepni, načasuj alebo vyber. Pauzu zapneš tlačidlom ⏸️ (alebo P / Esc). Lepšie hodnotenie dáva viac XP, peňazí a slávy.",
"S dobrým hodnotením a dôverou trénera postupuješ z rezervy cez striedajúceho hráča do základnej zostavy a potom získaš kapitánsku pásku (©). Zmluvy trvajú niekoľko sezón; kluby posielajú ponuky a môžeš predĺžiť alebo žiadať o prestup.",
"Štyri ligy až po 4. ligu. Farebné zóny tabuľky značia postup, baráž a zostup. Kluby 1. ligy sa dostanú do Ligy majstrov, Európskej alebo Konferenčnej ligy. Poháre sa hrajú celú sezónu; nominácia prinesie EURO, Ligu národov a MS.",
"Peniaze získaš z platu, prémií za zápasy a od sponzorov. Míňaj na tím ľudí, životný štýl, jednorazové energetické boostery a striedavé vybavenie pre svoj post. Položky majú týždenné náklady, sleduj zostatok.",
"GK: klepni VĽAVO, STRED alebo VPRAVO a skoč tam, kam letí lopta.\nDEF: trafa do zelenej zóny je skluz alebo hlavička (zlatá = perfektné); klepnutím na stranu blokuješ strely.\nMID: klepni na voľný pruh (zelený kruh) pre prihrávky a kľučky; strely a zachytenia načasuj.\nFWD: načasuj zakončenia a hlavičky; vyber voľný pruh na kľučku.\nKlávesy: ← ↑ → alebo medzerník.",
"Začínaš v rezerve (nižšie odmeny), potom si striedajúci hráč a nakoniec opora zostavy. Dobré hodnotenie a tréning zvyšujú dôveru trénera, zlá forma ju znižuje.\nPo 2+ sezónach ako dôveryhodná opora s vysokým hodnotením sa staneš kapitánom (©): +15 % k platu a príhovory pred veľkými zápasmi.\nPo skončení zmluvy predĺž, zostaň alebo prestúp inam.",
"Farby tabuľky: zelená = postup, žltá = baráž, červená = zostup. Zóny 1. ligy dávajú miesta v Lige majstrov, Európskej a Konferenčnej lige.\nDomáci pohár a Ligový pohár sú vyraďovacie.\nOd OVR 72 dostaneš nomináciu: Liga národov, kontinentálny šampionát (EURO), kvalifikácia a MS každú 4. sezónu.",
"Tréning: max. 2× týždenne, každý stojí 15 energie, XP a peniaze. Pod 35 % energie riziko zranenia prudko rastie; zápasy a oddych ju obnovujú.\nZranený hráč zápasy vynechá.\nObchod: tím ľudí (výživa, fyzio, agent), autá, domy a vybavenie (sláva a nálada, týždenné náklady), boostery a vybavenie pre post."],
bg:["Напред","Назад","Пропусни урока","Да играем!","РЪКОВОДСТВО","ЗАТВОРИ","▶ СТАРТИРАЙ УРОКА",
"Мач и позиции","Кариера и капитан","Лиги и купи","Тренировки и магазин",
"Твоят играч и OVR","Енергия, настроение и тренировки","Мачове и ключови моменти","Роля в отбора и договори","Лигова пирамида и купи","Луксозен магазин и спонсори",
"Тук виждаш позицията си (GK, DEF, MID, FWD), възрастта и OVR – общата оценка от 5-те умения. Те растат бавно в кариера от 15–20 сезона и намаляват след около 31 години.",
"Тренирай до 2 пъти седмично; всяка тренировка струва 15 енергия, XP и пари. Ниската енергия повишава риска от контузии и сваля оценките, затова почивай и пази настроението. 5-те умения на позицията вдигат OVR.",
"Мачът симулира 90 минути и спира за ключови моменти за твоята позиция: докосвай, улучвай момента или избирай. С ⏸️ (или P / Esc) паузираш по всяко време. По-високите оценки дават повече XP, пари и слава.",
"С добри оценки и доверие от треньора израстваш от резервите през резерва до титуляр, после получаваш капитанската лента (©). Договорите са за няколко сезона; клубове пращат оферти, можеш да подновиш или да поискаш трансфер.",
"Четири нива до ниво 4. Цветните зони в класирането показват промоция, бараж и изпадане. Клубовете от първо ниво стигат до Шампионската лига, Лига Европа или Лигата на конференциите. Купите текат през целия сезон; повикванията дават ЕВРО, Лигата на нациите и СП.",
"Печелиш пари от заплата, бонуси за мачове и спонсори. Харчиш ги за екип, начин на живот, еднократни бустери за енергия и сменящо се оборудване за позицията ти. Артикулите имат седмична издръжка, следи баланса.",
"GK: докосни ЛЯВО, ЦЕНТЪР или ДЯСНО, за да скочиш натам, накъдето отива топката.\nDEF: улучи зелената зона за отнемане или удар с глава (злато = перфектно); докосни страна, за да блокираш удар.\nMID: докосвай свободната лента (зелен кръг) за подавания и дрибъл; ударите и прехващанията изискват точен момент.\nFWD: завършванията и ударите с глава изискват точен момент; избери свободната лента за дрибъл.\nКлавиши: ← ↑ → или интервал.",
"Започваш в резервите (по-малки награди), после си резерва, накрая титуляр. Добрите оценки и тренировките вдигат доверието на треньора, лошата форма го сваля.\nСлед 2+ сезона като титуляр с високи оценки ставаш капитан (©): +15 % към заплатата и речи преди големи мачове.\nКогато договорът изтече, поднови го, остани или премини в друг клуб.",
"Цветове: зелено = промоция, жълто = бараж, червено = изпадане. Зоните на първо ниво дават места в Шампионската лига, Лига Европа и Лигата на конференциите.\nНационалната купа и Купата на лигата са с директни елиминации.\nОт OVR 72 те повикват в националния отбор: Лига на нациите, континентално първенство (ЕВРО), квалификации и СП на всеки 4 сезона.",
"Тренировки: макс. 2 седмично, всяка струва 15 енергия, XP и пари. Под 35 % енергия рискът от контузия расте рязко; мачовете и почивката я възстановяват.\nКонтузените пропускат мачове.\nМагазин: екип (диетолог, физио, агент), коли, жилища и оборудване (слава и настроение, седмична издръжка), бустери и оборудване за позицията."],
it:["Avanti","Indietro","Salta tutorial","Giochiamo!","GUIDA AL GIOCO","CHIUDI","▶ AVVIA TUTORIAL",
"Partita e ruoli","Carriera e capitano","Campionati e coppe","Allenamento e negozio",
"Il tuo giocatore e OVR","Energia, umore e allenamento","Partite e momenti chiave","Ruolo in rosa e contratti","Piramide e coppe","Negozio di lusso e sponsor",
"Qui vedi il tuo ruolo (GK, DEF, MID, FWD), l'età e l'OVR, il voto complessivo delle tue 5 abilità. Crescono lentamente in una carriera di 15–20 stagioni e calano verso i 31 anni.",
"Allenati al massimo 2 volte a settimana; ogni sessione costa 15 di energia, XP e denaro. Poca energia aumenta il rischio infortuni e abbassa i voti: riposa e tieni alto l'umore. Le 5 abilità del ruolo alzano l'OVR.",
"Una partita simula 90 minuti e si ferma nei momenti chiave del tuo ruolo: tocca, temporizza o scegli. Usa ⏸️ (o P / Esc) per la pausa. Voti migliori danno più XP, denaro e fama.",
"Sali da Riserva a Subentrante a Titolare con buoni voti e fiducia dell'allenatore, poi ottieni la fascia di capitano (©). I contratti durano più stagioni; arrivano offerte e puoi rinnovare o chiedere la cessione.",
"Quattro livelli, fino al Livello 4. I colori della classifica indicano promozione, playoff e retrocessione. I club di Serie A puntano a Champions, Europa o Conference League. Le coppe durano tutta la stagione; le convocazioni portano EURO, Nations League e Mondiale.",
"Guadagna con stipendio, premi partita e sponsor. Spendi in staff, stile di vita, booster di energia una tantum e attrezzatura a rotazione per il tuo ruolo. Gli oggetti hanno costi settimanali: controlla il saldo.",
"GK: tocca SINISTRA, CENTRO o DESTRA per tuffarti dove va il pallone.\nDEF: centra la zona verde per contrastare o colpire di testa (oro = perfetto); tocca un lato per bloccare i tiri.\nMID: tocca la corsia libera (anello verde) per passaggi e dribbling; tempismo su tiri e intercetti.\nFWD: tempismo su finalizzazioni e colpi di testa; scegli la corsia libera per dribblare.\nTasti: ← ↑ → o Spazio.",
"Parti dalla Riserva (premi ridotti), poi Subentrante e infine Titolare. Buoni voti e allenamento aumentano la fiducia dell'allenatore, la cattiva forma la riduce.\nDopo 2+ stagioni da titolare con voti alti diventi capitano (©): +15 % di stipendio e discorsi prima delle partite importanti.\nA contratto scaduto rinnova, resta o cambia club.",
"Colori: verde = promozione, giallo = playoff, rosso = retrocessione. Le zone della Serie A danno posti in Champions, Europa e Conference League.\nCoppa nazionale e Coppa di Lega sono a eliminazione diretta.\nDa OVR 72 arrivano le convocazioni: Nations League, campionato continentale (EURO), qualificazioni e Mondiale ogni 4 stagioni.",
"Allenamento: max 2 sessioni a settimana, ognuna costa 15 di energia, XP e denaro. Sotto il 35 % di energia il rischio infortuni sale molto; partite e riposo la ripristinano.\nI giocatori infortunati saltano le partite.\nNegozio: staff (nutrizionista, fisio, agente), auto, case e attrezzatura (fama e umore, costo settimanale), booster e attrezzatura di ruolo."],
vi:["Tiếp","Quay lại","Bỏ qua hướng dẫn","Chơi thôi!","HƯỚNG DẪN","ĐÓNG","▶ BẮT ĐẦU HƯỚNG DẪN",
"Trận đấu & vị trí","Sự nghiệp & đội trưởng","Giải đấu & cúp","Tập luyện & cửa hàng",
"Cầu thủ & OVR","Thể lực, tinh thần & tập luyện","Trận đấu & khoảnh khắc then chốt","Vai trò & hợp đồng","Hệ thống giải & cúp","Cửa hàng xa xỉ & nhà tài trợ",
"Đây là vị trí (GK, DEF, MID, FWD), tuổi và OVR, điểm tổng từ 5 chỉ số. Chỉ số tăng chậm trong sự nghiệp 15–20 mùa và giảm dần sau khoảng 31 tuổi.",
"Tập tối đa 2 lần mỗi tuần; mỗi buổi tốn 15 thể lực, XP và tiền. Thể lực thấp làm tăng nguy cơ chấn thương và giảm điểm trận, nên hãy nghỉ ngơi và giữ tinh thần tốt. 5 chỉ số của vị trí giúp tăng OVR.",
"Mỗi trận mô phỏng 90 phút và dừng ở những khoảnh khắc then chốt dành cho vị trí của bạn: chạm, canh thời điểm hoặc chọn. Dùng ⏸️ (hoặc P / Esc) để tạm dừng. Điểm cao hơn mang lại nhiều XP, tiền và danh tiếng hơn.",
"Nhờ điểm tốt và sự tin tưởng của HLV, bạn đi từ đội dự bị lên cầu thủ dự bị chất lượng rồi đá chính, sau đó nhận băng đội trưởng (©). Hợp đồng kéo dài vài mùa; các CLB gửi lời mời, bạn có thể gia hạn hoặc xin chuyển nhượng.",
"Bốn hạng đấu, xuống tới hạng 4. Vùng màu trên bảng xếp hạng cho biết thăng hạng, play-off và xuống hạng. CLB hạng 1 dự Champions League, Europa League hoặc Conference League. Cúp diễn ra cả mùa; được triệu tập sẽ có EURO, Nations League và World Cup.",
"Kiếm tiền từ lương, thưởng trận và nhà tài trợ. Chi cho đội ngũ hỗ trợ, phong cách sống, vật phẩm hồi năng lượng dùng một lần và trang bị theo vị trí. Vật phẩm có phí duy trì hàng tuần, hãy theo dõi số dư.",
"GK: chạm TRÁI, GIỮA hoặc PHẢI để lao người theo hướng bóng.\nDEF: canh đúng vùng xanh để tắc bóng hoặc đánh đầu (vàng = hoàn hảo); chạm một bên để chặn cú sút.\nMID: chạm vào làn trống (vòng xanh) để chuyền và rê bóng; canh thời điểm khi sút và cắt bóng.\nFWD: canh thời điểm dứt điểm và đánh đầu; chọn làn trống để rê bóng.\nPhím: ← ↑ → hoặc Space.",
"Bạn bắt đầu ở đội dự bị (thưởng thấp), sau đó là cầu thủ dự bị chất lượng, rồi đá chính. Điểm tốt và tập luyện tăng niềm tin của HLV, phong độ kém làm giảm.\nSau hơn 2 mùa đá chính với điểm cao, bạn thành đội trưởng (©): +15% lương và bài nói chuyện trước trận lớn.\nKhi hợp đồng hết hạn, hãy gia hạn, ở lại hoặc chuyển CLB.",
"Màu bảng: xanh lá = thăng hạng, vàng = play-off, đỏ = xuống hạng. Vùng của hạng 1 mang về suất dự Champions League, Europa League và Conference League.\nCúp quốc gia và Cúp liên đoàn là loại trực tiếp.\nTừ OVR 72 bạn được gọi lên tuyển: Nations League, giải vô địch châu lục (EURO), vòng loại và World Cup mỗi 4 mùa.",
"Tập luyện: tối đa 2 buổi mỗi tuần, mỗi buổi tốn 15 thể lực, XP và tiền. Dưới 35% thể lực nguy cơ chấn thương tăng mạnh; thi đấu và nghỉ ngơi sẽ hồi phục.\nCầu thủ chấn thương sẽ vắng mặt.\nCửa hàng: đội ngũ (dinh dưỡng, vật lý trị liệu, người đại diện), xe, nhà và trang bị (danh tiếng và tinh thần, phí hàng tuần), cùng vật phẩm hồi năng lượng và trang bị theo vị trí."],
sv:["Nästa","Tillbaka","Hoppa över handledning","Nu spelar vi!","SPELGUIDE","STÄNG","▶ STARTA HANDLEDNING",
"Match & positioner","Karriär & lagkapten","Ligor & cuper","Träning & butik",
"Din spelare & OVR","Energi, humör & träning","Matcher & nyckelögonblick","Spelarroll & kontrakt","Ligapyramid & cuper","Lyxbutik & sponsorer",
"Här ser du din position (GK, DEF, MID, FWD), ålder och OVR, helhetsbetyget av dina 5 färdigheter. De växer långsamt under en karriär på 15–20 säsonger och sjunker efter ungefär 31.",
"Träna högst 2 gånger i veckan; varje pass kostar 15 energi samt XP och pengar. Låg energi ökar skaderisken och sänker betygen, så vila och håll humöret uppe. Positionens 5 färdigheter höjer OVR.",
"En match simulerar 90 minuter och stannar för nyckelögonblick anpassade till din position: tryck, tajma eller välj. Använd ⏸️ (eller P / Esc) för att pausa. Bättre betyg ger mer XP, pengar och berömmelse.",
"Klättra från reservlaget till inhoppare och ordinarie med bra betyg och tränarens förtroende, och få sedan lagkaptensbindeln (©). Kontrakt gäller flera säsonger; klubbar skickar bud och du kan förlänga eller begära övergång.",
"Fyra nivåer ner till nivå 4. Färgade zoner i tabellen visar uppflyttning, kval och nedflyttning. Klubbar i högsta ligan når Champions League, Europa League eller Conference League. Cuperna pågår hela säsongen; landslagsuttagning ger EM, Nations League och VM.",
"Tjäna pengar på lön, matchbonusar och sponsorer. Lägg dem på stab, livsstil, engångsbooster för energi och roterande utrustning för din position. Saker har veckokostnad, så håll koll på saldot.",
"GK: tryck VÄNSTER, MITT eller HÖGER för att kasta dig dit bollen går.\nDEF: träffa den gröna zonen för tackling eller nick (guld = perfekt); tryck på en sida för att blockera skott.\nMID: tryck på den fria banan (grön ring) för passningar och dribblingar; tajma skott och brytningar.\nFWD: tajma avslut och nickar; välj den fria banan för att dribbla.\nTangenter: ← ↑ → eller mellanslag.",
"Du börjar i reservlaget (lägre belöning), sedan inhoppare och därefter ordinarie. Bra betyg och träning ökar tränarens förtroende, dålig form minskar det.\nEfter 2+ säsonger som ordinarie med höga betyg blir du lagkapten (©): +15 % lön och lagsnack före stora matcher.\nNär kontraktet går ut kan du förlänga, stanna eller byta klubb.",
"Tabellfärger: grönt = uppflyttning, gult = kval, rött = nedflyttning. Zonerna i högsta ligan ger platser i Champions League, Europa League och Conference League.\nNationella cupen och ligacupen är utslagsturneringar.\nFrån OVR 72 blir du uttagen till landslaget: Nations League, kontinentala mästerskapet (EM), VM-kval och VM var 4:e säsong.",
"Träning: max 2 pass i veckan, varje pass kostar 15 energi, XP och pengar. Under 35 % energi ökar skaderisken kraftigt; matcher och vila återställer den.\nSkadade spelare missar matcher.\nLyxbutik: stab (nutritionist, fysio, agent), bilar, bostäder och utrustning (berömmelse och humör, veckokostnad) samt booster och positionsutrustning."],
no:["Neste","Tilbake","Hopp over veiledning","La oss spille!","SPILLGUIDE","LUKK","▶ START VEILEDNING",
"Kamp & posisjoner","Karriere & kaptein","Ligaer & cuper","Trening & butikk",
"Spilleren din & OVR","Energi, humør & trening","Kamper & nøkkeløyeblikk","Rolle i troppen & kontrakter","Ligapyramide & cuper","Luksusbutikk & sponsorer",
"Her ser du posisjonen din (GK, DEF, MID, FWD), alder og OVR, helhetsvurderingen fra de 5 ferdighetene. De vokser sakte gjennom en karriere på 15–20 sesonger og faller etter rundt 31.",
"Tren maks 2 ganger i uka; hver økt koster 15 energi samt XP og penger. Lav energi øker skaderisikoen og senker karakterene, så hvil og hold humøret oppe. Posisjonens 5 ferdigheter øker OVR.",
"En kamp simulerer 90 minutter og stopper for nøkkeløyeblikk tilpasset posisjonen din: trykk, time eller velg. Bruk ⏸️ (eller P / Esc) for å pause. Bedre karakterer gir mer XP, penger og berømmelse.",
"Stig fra reservelaget til innbytter og ordinær med gode karakterer og trenerens tillit, og få så kapteinsbindet (©). Kontrakter varer flere sesonger; klubber sender bud, og du kan forlenge eller be om overgang.",
"Fire nivåer ned til nivå 4. Fargede soner i tabellen viser opprykk, kvalik og nedrykk. Klubber i øverste liga når Champions League, Europa League eller Conference League. Cupene går hele sesongen; landslagsuttak gir EM, Nations League og VM.",
"Tjen penger på lønn, kampbonuser og sponsorer. Bruk dem på støtteapparat, livsstil, engangsboostere for energi og roterende utstyr for posisjonen din. Gjenstander har ukentlige kostnader, så følg med på saldoen.",
"GK: trykk VENSTRE, MIDT eller HØYRE for å kaste deg dit ballen går.\nDEF: treff den grønne sonen for taklinger eller hodestøt (gull = perfekt); trykk på en side for å blokkere skudd.\nMID: trykk på den frie banen (grønn ring) for pasninger og dribling; time skudd og taklinger.\nFWD: time avslutninger og hodestøt; velg den frie banen for å drible.\nTaster: ← ↑ → eller mellomrom.",
"Du starter i reservelaget (lavere belønning), deretter innbytter og så ordinær. Gode karakterer og trening øker trenerens tillit, dårlig form reduserer den.\nEtter 2+ sesonger som ordinær med høye karakterer blir du kaptein (©): +15 % lønn og lagprat før store kamper.\nNår kontrakten utløper, forleng, bli eller bytt klubb.",
"Tabellfarger: grønn = opprykk, gul = kvalik, rød = nedrykk. Sonene i øverste liga gir plasser i Champions League, Europa League og Conference League.\nNasjonal cup og ligacup er utslagsturneringer.\nFra OVR 72 blir du tatt ut på landslaget: Nations League, kontinentalt mesterskap (EM), VM-kvalik og VM hver 4. sesong.",
"Trening: maks 2 økter i uka, hver koster 15 energi, XP og penger. Under 35 % energi øker skaderisikoen kraftig; kamper og hvile fyller på.\nSkadde spillere går glipp av kamper.\nLuksusbutikk: støtteapparat (ernæring, fysio, agent), biler, boliger og utstyr (berømmelse og humør, ukentlig kostnad) samt boostere og posisjonsutstyr."]
};
const T=i=>(TT[LANG]||TT.en)[i];
const KEY='tutorialCompleted',done=()=>{try{return localStorage.getItem(KEY)==='true'}catch(e){return false}};

/* css */
const sty=document.createElement('style');
sty.textContent="#tour{position:fixed;inset:0;z-index:20;touch-action:none}#tour.nf{background:#000b}#tour.nf #tsp{display:none}"
+"#tsp{position:absolute;border:3px solid var(--ac);border-radius:8px;box-shadow:0 0 0 200vmax #000b;pointer-events:none;transition:all .2s}"
+"#tcd{position:fixed;left:12px;right:12px;max-width:456px;margin:0 auto;background:var(--card);border:3px solid var(--ac);border-radius:8px;padding:12px;max-height:50vh;overflow:auto;touch-action:pan-y;box-shadow:0 4px 0 #000}"
+"#tcd h2{margin:0 0 6px}#tcd p{margin:0;font-size:13px;line-height:1.5}#tcd .bar{margin:6px 0 10px}#tsk{margin:8px 0 0;min-height:40px;font-size:9px}"
+"#gm{position:fixed;inset:0;background:#000c;display:flex;align-items:center;justify-content:center;z-index:19;padding:20px}#gm.hidden{display:none}"
+"#gm .card{max-height:88vh;overflow:auto;width:100%;max-width:400px;margin:0}.gtb{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:8px}.gtb button{margin:0;font-size:18px;padding:8px 0;min-height:44px}";
document.head.appendChild(sty);

/* keep the i18n auto-translator away from our (already translated) text */
if(typeof trNode==='function'){const o=trNode;trNode=function(n){const p=n.parentNode;if(p&&p.closest&&p.closest('.nt'))return;o(n)}}

/* header button */
const hp=document.createElement('button');hp.id='hp';hp.setAttribute('aria-label','Help');hp.textContent='❓';hp.style.cssText='width:48px;padding:0;margin:0 6px 0 0';
const st=$('#st');st.parentNode.insertBefore(hp,st);

/* tour overlay */
const O=document.createElement('div');O.id='tour';O.className='hidden nt';
O.innerHTML='<div id="tsp"></div><div id="tcd"><b class="px" id="tpr" style="font-size:10px;color:var(--ac)"></b><div class="bar"><i id="tpb"></i></div><h2 id="tti"></h2><p id="tbd"></p><div class="ctl"><button class="s" id="tbk"></button><button id="tnx"></button></div><button class="s" id="tsk"></button></div>';
document.body.appendChild(O);
let ti=0;
function tgt(i){const h=$('#hub');if(!h||h.classList.contains('hidden'))return null;const c=h.querySelectorAll(':scope>.card'),k=h.querySelectorAll('.ctl');return[c[0],c[1],h.querySelector('.main'),c[2],k[2],k[1]][i]||null}
function place(e){if(O.classList.contains('hidden'))return;const cd=$('#tcd');let below=true;
if(e){const b=e.getBoundingClientRect(),s=$('#tsp').style;s.left=b.left-5+'px';s.top=b.top-5+'px';s.width=b.width+10+'px';s.height=b.height+10+'px';below=innerHeight-b.bottom>=b.top}
cd.style.top=below?'auto':'calc(env(safe-area-inset-top,0px) + 8px)';cd.style.bottom=below?'calc(env(safe-area-inset-bottom,0px) + 8px)':'auto'}
function rend(){const e=tgt(ti),last=ti==5;
$('#tpr').textContent=(ti+1)+'/6';$('#tpb').style.width=(ti+1)/6*100+'%';$('#tti').textContent=T(11+ti);$('#tbd').textContent=T(17+ti);
$('#tbk').textContent='◀ '+T(1);$('#tbk').disabled=!ti;$('#tnx').textContent=last?T(3):T(0)+' ▶';$('#tsk').textContent=T(2);
O.classList.toggle('nf',!e);
if(e){e.scrollIntoView({block:'center'});setTimeout(()=>place(e),80)}else place(null)}
function startTour(){ti=0;O.classList.remove('hidden');rend()}
function endTour(){O.classList.add('hidden');try{localStorage.setItem(KEY,'true')}catch(e){}}
$('#tnx').onclick=()=>{if(ti>=5)endTour();else{ti++;rend()}};
$('#tbk').onclick=()=>{if(ti>0){ti--;rend()}};
$('#tsk').onclick=endTour;
addEventListener('resize',()=>{if(!O.classList.contains('hidden'))rend()});

/* guide modal */
const Gm=document.createElement('div');Gm.id='gm';Gm.className='hidden nt';
Gm.innerHTML='<div class="card"><h2 id="gt"></h2><div class="gtb" id="gtb"></div><div id="gc"></div><button class="s" id="gst"></button><button id="gcl"></button></div>';
document.body.appendChild(Gm);
const IC=['🎮','📈','🏆','🏋'];let gtab=0,pz=0;
function grend(){$('#gt').textContent='❓ '+T(4);
$('#gtb').innerHTML=IC.map((x,i)=>'<button class="'+(i==gtab?'':'s')+'" data-i="'+i+'" aria-label="'+T(7+i)+'">'+x+'</button>').join('');
$('#gc').innerHTML='<h2 style="margin:8px 0 4px">'+T(7+gtab)+'</h2>'+T(23+gtab).split('\n').map(p=>'<p style="margin:6px 0;font-size:13px;line-height:1.5">'+p+'</p>').join('');
$('#gst').textContent=T(6);$('#gcl').textContent=T(5)}
function openG(){gtab=0;grend();Gm.classList.remove('hidden');pz=0;
try{if(G&&!$('#match').classList.contains('hidden')&&!$('#res').innerHTML&&!PZ){togglePause();pz=PZ?1:0}}catch(e){}}
function closeG(){Gm.classList.add('hidden');if(pz&&PZ)togglePause();pz=0}
hp.onclick=openG;
$('#gtb').onclick=e=>{const i=e.target.dataset.i;if(i!=null){gtab=+i;grend()}};
$('#gcl').onclick=closeG;
$('#gst').onclick=()=>{pz=0;Gm.classList.add('hidden');startTour()};

/* block game hotkeys while an overlay is open */
addEventListener('keydown',e=>{const o=!O.classList.contains('hidden'),g=!Gm.classList.contains('hidden');if(!o&&!g)return;
if(e.key==='Escape'&&g)closeG();
if(['ArrowLeft','ArrowUp','ArrowRight',' ','Enter','Escape','p','P'].includes(e.key))e.stopImmediatePropagation()},true);

/* auto-start on the very first career */
const go=$('#go'),go0=go.onclick;
go.onclick=function(){go0.apply(this,arguments);if(!done()&&!$('#hub').classList.contains('hidden'))startTour()};
})();
