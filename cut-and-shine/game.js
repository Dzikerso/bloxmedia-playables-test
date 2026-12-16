/* Cut & Shine - original jeweller's game: start by selling on the computer, buy a pawnshop, then a jeweller's shop.
   Grind the facets of a gemstone by feel, polish it, set it, sell it; tell genuine pieces from fakes; fill the album.
   Plain Canvas 2D + Web Audio, no engine, no assets, no network requests. */
(function () {
  'use strict';

  var TAU = Math.PI * 2;
  var FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";
  var INK = '#2a2238';
  var cv = document.getElementById('c');
  var ctx = cv.getContext('2d', { alpha: false });

  /* ================= YouTube Playables SDK adapter ================= */
  var YT = (typeof window.ytgame === 'object' && window.ytgame) ? window.ytgame : null;
  var IN_YT = !!(YT && YT.IN_PLAYABLES_ENV);
  var LS_KEY = 'cut-and-shine-save-v1';

  function sdkTry(fn) { try { return fn(); } catch (e) { return undefined; } }
  function logWarn() { sdkTry(function () { if (YT && YT.health && YT.health.logWarning) YT.health.logWarning(); }); }
  function logErr() { sdkTry(function () { if (YT && YT.health && YT.health.logError) YT.health.logError(); }); }
  window.addEventListener('error', logErr);
  window.addEventListener('unhandledrejection', logErr);

  /* ================= Save data ================= */
  // season: finished seasons (stars); stage: 0 computer at home, 1 pawnshop bought, 2 jeweller's shop bought;
  // sl / dl: how many stones / designs are unlocked; wt: how many kinds of wheel are owned;
  // tl: tool levels [grinder, grip, loupe, cloth]; alb: best hallmark per stone x design (0 = not made yet, 1..5 = tier + 1);
  // job: what is waiting in each of the three activities (rough stone on the computer, pawnshop customer, jeweller's client);
  // wip: price of the stone that was on the wheel when the game closed; pend: least a piece was worth whose auction was
  // still open when the game closed (both are paid back on load)
  var NS = 7, ND = 6, NM = 4, TOOL_MAXES = [3, 5, 5, 5];
  var save = { v: 2, season: 0, coins: 0, stage: 0, sl: 1, dl: 2, wt: 1, tl: [0, 0, 0, 0], alb: [], job: [null, null, null], wip: 0, pend: 0, made: 0, rep: 0, tut: 0, mus: 1, sfx: 1 };
  (function () { for (var i = 0; i < NS * ND; i++) save.alb.push(0); })();

  function clampInt(v, lo, hi) { v = Math.floor(+v || 0); return v < lo ? lo : (v > hi ? hi : v); }
  function albSum(a) { var s = 0; if (Array.isArray(a)) for (var i = 0; i < NS * ND; i++) s += clampInt(a[i], 0, 5); return s; }
  function albCount() { var n = 0; for (var i = 0; i < NS * ND; i++) if (save.alb[i] > 0) n++; return n; }
  function progressOf(d) {
    var s = clampInt(d.season, 0, 999) * 1000 + albSum(d.alb), k;
    s = s * 100 + clampInt(d.stage, 0, 2) * 20 + clampInt(d.sl, 1, NS) + clampInt(d.dl, 2, ND) + clampInt(d.wt, 1, 3);
    if (Array.isArray(d.tl)) for (k = 0; k < 4; k++) s += clampInt(d.tl[k], 0, TOOL_MAXES[k]);
    return s * 1000 + Math.min(999, clampInt(d.made, 0, 1e9));
  }
  function applySave(str) {
    if (!str || typeof str !== 'string') return;
    var d, i;
    try { d = JSON.parse(str); } catch (e) { logWarn(); return; }
    if (!d || typeof d !== 'object') return;
    // Cloud data can arrive late: adopt it only if it is further than the game being played.
    if (state !== 'boot' && progressOf(d) <= progressOf(save)) return;
    save.season = clampInt(d.season, 0, 999);
    save.coins = clampInt(d.coins, 0, 1e12) + clampInt(d.wip, 0, 1e9) + clampInt(d.pend, 0, 1e9);   // work that was interrupted is paid back
    save.wip = 0; save.pend = 0;
    save.stage = clampInt(d.stage, 0, 2);
    save.sl = clampInt(d.sl, 1, NS); save.dl = clampInt(d.dl, 2, ND); save.wt = clampInt(d.wt, 1, 3);
    for (i = 0; i < 4; i++) save.tl[i] = Array.isArray(d.tl) ? clampInt(d.tl[i], 0, TOOL_MAXES[i]) : 0;
    for (i = 0; i < NS * ND; i++) save.alb[i] = Array.isArray(d.alb) ? clampInt(d.alb[i], 0, 5) : 0;
    save.job = [null, null, null];                // customers are simply drawn again: nothing of the player's is in them
    save.made = clampInt(d.made, 0, 1e9); save.rep = clampInt(d.rep, 0, 1e9);
    save.tut = clampInt(d.tut, 0, 127);
    loc = save.stage;                     // a loaded game starts in the player's newest place
    if (d.mus === 0 || d.mus === 1) save.mus = d.mus;
    if (d.sfx === 0 || d.sfx === 1) save.sfx = d.sfx;
    applyVolumes();
    if (state !== 'boot') { craft = null; pawn = null; clearInput(); panel = ''; enterHub(); }   // also ends whatever was in progress
  }

  function localLoad() {
    if (IN_YT) return '';
    try { return window.localStorage.getItem(LS_KEY) || ''; } catch (e) { return ''; }
  }

  // saveData is only allowed after loadData has completed successfully, so every write waits for it.
  var loadOK = false, loadBusy = false, saveDirty = false;
  function fetchCloudSave(onDone) {
    if (loadBusy) return;
    loadBusy = true;
    function ok(str) { loadBusy = false; applySave(str); loadOK = true; if (saveDirty) persist(); if (onDone) onDone(); }
    function fail() { loadBusy = false; logWarn(); if (onDone) onDone(); }
    try { YT.game.loadData().then(ok, fail); } catch (e) { fail(); }
  }
  function loadSaveData() {
    return new Promise(function (resolve) {
      var done = false;
      function fin() { if (!done) { done = true; resolve(); } }
      if (IN_YT && YT.game && YT.game.loadData) {
        setTimeout(fin, 2500);           // never keep the player waiting on a slow cloud
        fetchCloudSave(fin);
      } else {
        applySave(localLoad()); loadOK = true; fin();
      }
    });
  }
  function persist() {
    if (!loadOK) { saveDirty = true; if (IN_YT && YT.game && YT.game.loadData) fetchCloudSave(); return; }
    saveDirty = false;
    var str = JSON.stringify(save);
    if (IN_YT && YT.game && YT.game.saveData) {
      try { YT.game.saveData(str).then(function () {}, logWarn); } catch (e) { logWarn(); }
    } else {
      try { window.localStorage.setItem(LS_KEY, str); } catch (e) { /* storage unavailable */ }
    }
  }
  function sendScore(v) {
    if (!IN_YT || !YT.engagement || !YT.engagement.sendScore) return;
    try { YT.engagement.sendScore({ value: Math.round(v) }).then(function () {}, logWarn); } catch (e) { logWarn(); }
  }

  // Rewarded ads: strictly opt-in (called only from the player's tap on a button marked with the film icon).
  // Resolves true only when the SDK says the reward was earned. Outside YouTube (local dev build)
  // there are no ads, so the reward is granted directly to keep the feature testable.
  function rewardedAvailable() {
    return !IN_YT || !!(YT.ads && typeof YT.ads.requestRewardedAd === 'function');
  }
  function requestRewarded(rewardId) {
    if (!IN_YT) return new Promise(function (resolve) { setTimeout(function () { resolve(true); }, 350); });
    return new Promise(function (resolve) {
      try {
        YT.ads.requestRewardedAd(rewardId).then(function (earned) { resolve(earned === true); }, function () { logWarn(); resolve(false); });
      } catch (e) { resolve(false); }
    });
  }

  /* ================= Localisation ================= */
  var LANG = 'en';
  var STR = {
    en: { title: 'CUT & SHINE', hold: 'HOLD, THEN RELEASE IN THE GREEN', perfect: 'PERFECT', good: 'GOOD', weak: 'TOO LIGHT', crack: 'SCRATCH!', broken: 'THE STONE CRACKED', rub: 'RUB TO POLISH', tap: 'TAP IN THE MIDDLE', grade: 'FINENESS', sell: 'COLLECT', next: 'CONTINUE', shop: 'WORKSHOP', album: 'ALBUM', fresh: 'NEW!', done: 'ALBUM COMPLETE!', again: 'NEW SEASON', noad: 'NO AD AVAILABLE', poor: 'NOT ENOUGH COINS',
      s0: 'HOME', s1: 'PAWNSHOP', s2: 'JEWELLER', stone: 'STONE', metal: 'METAL', wheel: 'WHEEL', design: 'DESIGN', start: 'START', match: 'MATCH THE WHEEL TO THE STONE', sellb: 'SELL', wait: 'WAIT', buy: 'BUY', refuse: 'REFUSE', real: 'GENUINE', fake: 'FAKE', help: "HOW TO PLAY", g0t: "FROM HOME TO JEWELLER", g0: "Buy a rough stone on the computer, cut it, polish it and set it. Sell the piece at the auction. With the coins buy the pawnshop and later the jeweller's shop.", g1t: "CUTTING", g1: "Hold to raise the marker and let go in the green. Too low: do the facet again. Too high: a scratch. Three scratches and the stone cracks. Then rub to polish and tap in the middle to set.", g2t: "FINENESS", g2: "Every piece gets a fineness mark from 333 to 999. It starts at the best your grinder allows and drops with every mistake. A better grinder in the workshop raises the limit.", g3t: "WHEELS", g3: "The dots show how hard a stone is. Pick a wheel with the same dots. Too soft: slow, never perfect. Too hard: fast and easy to scratch.", g4t: "PAWNSHOP", g4: "Check what the customer brings. Loupe: bubbles mean glass. Scale: the needle falls short on plated metal. Acid: plated metal fizzes. Buy only genuine pieces, and be quick.", g5t: "CLIENTS", g5: "Make exactly what the client shows: the design, the stone, the metal and at least the fineness in the bubble. A happy client pays 160%, the wrong stone or metal only 35%." },
    pl: { title: 'SZLIF I BLASK', hold: 'TRZYMAJ I PUŚĆ W ZIELONYM', perfect: 'IDEALNIE', good: 'DOBRZE', weak: 'ZA SŁABO', crack: 'RYSA!', broken: 'KAMIEŃ PĘKŁ', rub: 'POCIERAJ, ŻEBY WYPOLEROWAĆ', tap: 'STUKNIJ W ŚRODKU', grade: 'PRÓBA', sell: 'ODBIERZ', next: 'DALEJ', shop: 'WARSZTAT', album: 'ALBUM', fresh: 'NOWE!', done: 'ALBUM SKOMPLETOWANY!', again: 'NOWY SEZON', noad: 'BRAK REKLAMY', poor: 'ZA MAŁO MONET',
      s0: 'DOM', s1: 'LOMBARD', s2: 'JUBILER', stone: 'KAMIEŃ', metal: 'METAL', wheel: 'TARCZA', design: 'WZÓR', start: 'START', match: 'DOBIERZ TARCZĘ DO KAMIENIA', sellb: 'SPRZEDAJ', wait: 'CZEKAJ', buy: 'KUP', refuse: 'ODMÓW', real: 'PRAWDZIWE', fake: 'PODRÓBKA', help: "PORADNIK", g0t: "OD DOMU DO JUBILERA", g0: "Kup surowy kamień na komputerze, oszlifuj go, wypoleruj i opraw. Gotową rzecz sprzedaj na aukcji. Za monety kupisz lombard, a potem salon jubilerski.", g1t: "SZLIFOWANIE", g1: "Trzymaj palec, wskaźnik rośnie; puść w zielonym. Za nisko: ściankę trzeba szlifować jeszcze raz. Za wysoko: rysa. Trzy rysy i kamień pęka. Potem pocieraj, żeby wypolerować, i stukaj w środku, żeby oprawić.", g2t: "PRÓBA", g2: "Każda rzecz dostaje próbę od 333 do 999. Zaczyna od najlepszej, na jaką pozwala szlifierka, i spada przy każdym błędzie. Lepsza szlifierka w warsztacie podnosi ten sufit.", g3t: "TARCZE", g3: "Kropki pokazują twardość kamienia. Wybierz tarczę z taką samą liczbą kropek. Za miękka: wolno i nigdy idealnie. Za twarda: szybko i łatwo o rysę.", g4t: "LOMBARD", g4: "Sprawdź, co przyniósł klient. Lupa: bąbelki to szkło. Waga: przy platerowanym metalu wskazówka nie dochodzi do pola. Kwas: platerowany metal musuje. Kupuj tylko prawdziwe i nie zwlekaj.", g5t: "KLIENCI", g5: "Zrób dokładnie to, co klient pokazuje: wzór, kamień, metal i co najmniej próbę z dymka. Zadowolony płaci 160%, za zły kamień albo metal tylko 35%." },
    es: { hold: 'MANTÉN Y SUELTA EN EL VERDE', perfect: 'PERFECTO', good: 'BIEN', weak: 'MUY SUAVE', crack: '¡RAYÓN!', broken: 'LA PIEDRA SE ROMPIÓ', rub: 'FROTA PARA PULIR', tap: 'TOCA EN EL CENTRO', grade: 'LEY', sell: 'RECOGER', next: 'CONTINUAR', shop: 'TALLER', album: 'ÁLBUM', fresh: '¡NUEVO!', done: '¡ÁLBUM COMPLETO!', again: 'NUEVA TEMPORADA', noad: 'SIN ANUNCIO', poor: 'FALTAN MONEDAS',
      s0: 'CASA', s1: 'CASA DE EMPEÑO', s2: 'JOYERÍA', stone: 'PIEDRA', metal: 'METAL', wheel: 'DISCO', design: 'DISEÑO', start: 'EMPEZAR', match: 'ELIGE EL DISCO SEGÚN LA PIEDRA', sellb: 'VENDER', wait: 'ESPERAR', buy: 'COMPRAR', refuse: 'RECHAZAR', real: 'AUTÉNTICO', fake: 'FALSO', help: "CÓMO JUGAR", g0t: "DE CASA A LA JOYERÍA", g0: "Compra una piedra en bruto en el ordenador, tállala, púlela y engástala. Vende la pieza en la subasta. Con las monedas compra la casa de empeño y luego la joyería.", g1t: "TALLADO", g1: "Mantén pulsado para subir el indicador y suelta en el verde. Muy bajo: repite la faceta. Muy alto: un arañazo. Tres arañazos y la piedra se rompe. Luego frota para pulir y toca en el centro para engastar.", g2t: "LEY", g2: "Cada pieza recibe una ley de 333 a 999. Empieza en lo máximo que permite tu pulidora y baja con cada error. Una pulidora mejor en el taller sube el límite.", g3t: "DISCOS", g3: "Los puntos muestran la dureza de la piedra. Elige un disco con los mismos puntos. Muy blando: lento y nunca perfecto. Muy duro: rápido y fácil de arañar.", g4t: "CASA DE EMPEÑO", g4: "Revisa lo que trae el cliente. Lupa: burbujas significan vidrio. Báscula: con metal chapado la aguja se queda corta. Ácido: el metal chapado burbujea. Compra solo piezas auténticas y no tardes.", g5t: "CLIENTES", g5: "Haz exactamente lo que muestra el cliente: diseño, piedra, metal y al menos la ley del bocadillo. Un cliente contento paga el 160 %; con piedra o metal equivocado, solo el 35 %." },
    pt: { hold: 'SEGURE E SOLTE NO VERDE', perfect: 'PERFEITO', good: 'BOM', weak: 'MUITO LEVE', crack: 'RISCO!', broken: 'A PEDRA RACHOU', rub: 'ESFREGUE PARA POLIR', tap: 'TOQUE NO MEIO', grade: 'TEOR', sell: 'COLETAR', next: 'CONTINUAR', shop: 'OFICINA', album: 'ÁLBUM', fresh: 'NOVO!', done: 'ÁLBUM COMPLETO!', again: 'NOVA TEMPORADA', noad: 'SEM ANÚNCIO', poor: 'MOEDAS INSUFICIENTES',
      s0: 'CASA', s1: 'CASA DE PENHORES', s2: 'JOALHERIA', stone: 'PEDRA', metal: 'METAL', wheel: 'DISCO', design: 'MODELO', start: 'COMEÇAR', match: 'ESCOLHA O DISCO CERTO PARA A PEDRA', sellb: 'VENDER', wait: 'ESPERAR', buy: 'COMPRAR', refuse: 'RECUSAR', real: 'AUTÊNTICO', fake: 'FALSO', help: "COMO JOGAR", g0t: "DE CASA À JOALHERIA", g0: "Compre uma pedra bruta no computador, lapide, dê polimento e crave. Venda a peça no leilão. Com as moedas compre a casa de penhores e depois a joalheria.", g1t: "LAPIDAÇÃO", g1: "Segure para subir o marcador e solte no verde. Baixo demais: refaça a faceta. Alto demais: um risco. Três riscos e a pedra racha. Depois esfregue para polir e toque no meio para cravar.", g2t: "TEOR", g2: "Cada peça recebe um teor de 333 a 999. Ele começa no máximo que a sua lixadeira permite e cai a cada erro. Uma lixadeira melhor na oficina sobe o limite.", g3t: "DISCOS", g3: "Os pontos mostram a dureza da pedra. Escolha um disco com os mesmos pontos. Mole demais: lento e nunca perfeito. Duro demais: rápido e fácil de riscar.", g4t: "CASA DE PENHORES", g4: "Confira o que o cliente traz. Lupa: bolhas indicam vidro. Balança: com metal banhado o ponteiro fica curto. Ácido: metal banhado borbulha. Compre só peças verdadeiras e seja rápido.", g5t: "CLIENTES", g5: "Faça exatamente o que o cliente mostra: modelo, pedra, metal e pelo menos o teor do balão. Cliente feliz paga 160%; pedra ou metal errado, só 35%." },
    de: { hold: 'HALTEN, IM GRÜNEN LOSLASSEN', perfect: 'PERFEKT', good: 'GUT', weak: 'ZU SCHWACH', crack: 'KRATZER!', broken: 'DER STEIN IST GESPRUNGEN', rub: 'REIBEN ZUM POLIEREN', tap: 'IN DER MITTE TIPPEN', grade: 'FEINGEHALT', sell: 'EINSAMMELN', next: 'WEITER', shop: 'WERKSTATT', album: 'ALBUM', fresh: 'NEU!', done: 'ALBUM KOMPLETT!', again: 'NEUE SAISON', noad: 'KEINE WERBUNG', poor: 'ZU WENIG MÜNZEN',
      s0: 'ZUHAUSE', s1: 'PFANDHAUS', s2: 'JUWELIER', stone: 'STEIN', metal: 'METALL', wheel: 'SCHEIBE', design: 'MODELL', start: 'START', match: 'WÄHLE DIE SCHEIBE PASSEND ZUM STEIN', sellb: 'VERKAUFEN', wait: 'WARTEN', buy: 'KAUFEN', refuse: 'ABLEHNEN', real: 'ECHT', fake: 'FÄLSCHUNG', help: "SO GEHT'S", g0t: "VON ZUHAUSE ZUM JUWELIER", g0: "Kauf am Computer einen Rohstein, schleif, polier und fass ihn. Verkauf das Stück bei der Auktion. Mit den Münzen kaufst du das Pfandhaus und später den Juwelierladen.", g1t: "SCHLEIFEN", g1: "Halten lässt die Anzeige steigen, im Grünen loslassen. Zu tief: die Facette noch einmal. Zu hoch: ein Kratzer. Drei Kratzer und der Stein bricht. Dann reiben zum Polieren und in der Mitte tippen zum Fassen.", g2t: "FEINGEHALT", g2: "Jedes Stück bekommt einen Feingehalt von 333 bis 999. Er beginnt beim Besten, was deine Schleifmaschine schafft, und sinkt mit jedem Fehler. Eine bessere Maschine in der Werkstatt hebt die Grenze.", g3t: "SCHEIBEN", g3: "Die Punkte zeigen, wie hart ein Stein ist. Nimm eine Scheibe mit gleich vielen Punkten. Zu weich: langsam und nie perfekt. Zu hart: schnell und leicht ein Kratzer.", g4t: "PFANDHAUS", g4: "Prüf, was der Kunde bringt. Lupe: Bläschen heißt Glas. Waage: bei plattiertem Metall bleibt der Zeiger zu tief. Säure: plattiertes Metall schäumt. Kauf nur Echtes und sei schnell.", g5t: "KUNDEN", g5: "Mach genau, was der Kunde zeigt: Form, Stein, Metall und mindestens den Feingehalt aus der Blase. Zufriedene zahlen 160 %, falscher Stein oder falsches Metall nur 35 %." },
    fr: { hold: 'MAINTIENS, RELÂCHE DANS LE VERT', perfect: 'PARFAIT', good: 'BIEN', weak: 'TROP LÉGER', crack: 'RAYURE !', broken: 'LA PIERRE S’EST FENDUE', rub: 'FROTTE POUR POLIR', tap: 'TOUCHE AU MILIEU', grade: 'TITRE', sell: 'RÉCUPÉRER', next: 'CONTINUER', shop: 'ATELIER', album: 'ALBUM', fresh: 'NOUVEAU !', done: 'ALBUM COMPLET !', again: 'NOUVELLE SAISON', noad: 'PAS DE PUB', poor: 'PAS ASSEZ DE PIÈCES',
      s0: 'MAISON', s1: 'PRÊTEUR SUR GAGES', s2: 'BIJOUTERIE', stone: 'PIERRE', metal: 'MÉTAL', wheel: 'MEULE', design: 'MODÈLE', start: 'COMMENCER', match: 'CHOISIS LA MEULE ADAPTÉE À LA PIERRE', sellb: 'VENDRE', wait: 'ATTENDRE', buy: 'ACHETER', refuse: 'REFUSER', real: 'AUTHENTIQUE', fake: 'FAUX', help: "COMMENT JOUER", g0t: "DE LA MAISON À LA BIJOUTERIE", g0: "Achète une pierre brute sur l'ordinateur, taille-la, polis-la et sertis-la. Vends le bijou aux enchères. Avec les pièces, achète le prêteur sur gages puis la bijouterie.", g1t: "TAILLE", g1: "Maintiens pour faire monter l'aiguille et lâche dans le vert. Trop bas : refais la facette. Trop haut : une rayure. Trois rayures et la pierre se fend. Ensuite frotte pour polir et touche au centre pour sertir.", g2t: "TITRE", g2: "Chaque bijou reçoit un titre de 333 à 999. Il part du maximum permis par ta meuleuse et baisse à chaque erreur. Une meilleure meuleuse à l'atelier relève la limite.", g3t: "MEULES", g3: "Les points montrent la dureté de la pierre. Choisis une meule avec autant de points. Trop tendre : lent et jamais parfait. Trop dure : rapide et facile à rayer.", g4t: "PRÊTEUR SUR GAGES", g4: "Vérifie ce que le client apporte. Loupe : des bulles, c'est du verre. Balance : avec du plaqué, l'aiguille reste trop bas. Acide : le plaqué mousse. N'achète que du vrai, et vite.", g5t: "CLIENTS", g5: "Fais exactement ce que montre le client : le modèle, la pierre, le métal et au moins le titre de la bulle. Un client content paie 160 % ; mauvaise pierre ou mauvais métal, seulement 35 %." },
    it: { hold: 'TIENI E RILASCIA NEL VERDE', perfect: 'PERFETTO', good: 'BENE', weak: 'TROPPO LEGGERO', crack: 'GRAFFIO!', broken: 'LA PIETRA SI È ROTTA', rub: 'STROFINA PER LUCIDARE', tap: 'TOCCA AL CENTRO', grade: 'TITOLO', sell: 'RITIRA', next: 'CONTINUA', shop: 'BOTTEGA', album: 'ALBUM', fresh: 'NUOVO!', done: 'ALBUM COMPLETO!', again: 'NUOVA STAGIONE', noad: 'NESSUN ANNUNCIO', poor: 'MONETE INSUFFICIENTI',
      s0: 'CASA', s1: 'BANCO DEI PEGNI', s2: 'GIOIELLERIA', stone: 'PIETRA', metal: 'METALLO', wheel: 'MOLA', design: 'MODELLO', start: 'INIZIA', match: 'SCEGLI LA MOLA ADATTA ALLA PIETRA', sellb: 'VENDI', wait: 'ASPETTA', buy: 'COMPRA', refuse: 'RIFIUTA', real: 'AUTENTICO', fake: 'FALSO', help: "COME SI GIOCA", g0t: "DA CASA ALLA GIOIELLERIA", g0: "Compra una pietra grezza al computer, tagliala, lucidala e incastonala. Vendi il gioiello all'asta. Con le monete compri il banco dei pegni e poi la gioielleria.", g1t: "TAGLIO", g1: "Tieni premuto per far salire l'indicatore e lascia nel verde. Troppo basso: rifai la faccetta. Troppo alto: un graffio. Tre graffi e la pietra si spacca. Poi strofina per lucidare e tocca al centro per incastonare.", g2t: "TITOLO", g2: "Ogni gioiello ha un titolo da 333 a 999. Parte dal massimo che la tua smerigliatrice permette e scende a ogni errore. Una smerigliatrice migliore in bottega alza il limite.", g3t: "MOLE", g3: "I punti mostrano la durezza della pietra. Scegli una mola con gli stessi punti. Troppo morbida: lenta e mai perfetta. Troppo dura: veloce e facile da graffiare.", g4t: "BANCO DEI PEGNI", g4: "Controlla ciò che porta il cliente. Lente: le bollicine sono vetro. Bilancia: col placcato la lancetta resta bassa. Acido: il placcato frizza. Compra solo pezzi veri, e in fretta.", g5t: "CLIENTI", g5: "Fai esattamente ciò che mostra il cliente: modello, pietra, metallo e almeno il titolo del fumetto. Un cliente felice paga il 160%, pietra o metallo sbagliati solo il 35%." },
    tr: { hold: 'BASILI TUT, YEŞİLDE BIRAK', perfect: 'KUSURSUZ', good: 'İYİ', weak: 'ÇOK HAFİF', crack: 'ÇİZİK!', broken: 'TAŞ ÇATLADI', rub: 'PARLATMAK İÇİN OV', tap: 'ORTADA DOKUN', grade: 'AYAR', sell: 'TOPLA', next: 'DEVAM', shop: 'ATÖLYE', album: 'ALBÜM', fresh: 'YENİ!', done: 'ALBÜM TAMAMLANDI!', again: 'YENİ SEZON', noad: 'REKLAM YOK', poor: 'YETERSİZ ALTIN',
      s0: 'EV', s1: 'REHİNCİ', s2: 'KUYUMCU', stone: 'TAŞ', metal: 'METAL', wheel: 'DİSK', design: 'MODEL', start: 'BAŞLA', match: 'TAŞA UYGUN DİSKİ SEÇ', sellb: 'SAT', wait: 'BEKLE', buy: 'SATIN AL', refuse: 'REDDET', real: 'GERÇEK', fake: 'SAHTE', help: "NASIL OYNANIR", g0t: "EVDEN KUYUMCUYA", g0: "Bilgisayardan ham taş al, kes, parlat ve yuvasına tak. Parçayı açık artırmada sat. Paralarla önce rehinciyi, sonra kuyumcuyu satın al.", g1t: "KESİM", g1: "Basılı tut, gösterge yükselir; yeşilde bırak. Çok düşük: yüzeyi yeniden kes. Çok yüksek: çizik. Üç çizikte taş çatlar. Sonra parlatmak için ov, takmak için ortada dokun.", g2t: "AYAR", g2: "Her parça 333 ile 999 arası bir ayar alır. Taşlama makinenin izin verdiği en iyiden başlar ve her hatada düşer. Atölyede daha iyi bir makine sınırı yükseltir.", g3t: "DİSKLER", g3: "Noktalar taşın sertliğini gösterir. Aynı sayıda noktası olan diski seç. Çok yumuşak: yavaş ve asla mükemmel değil. Çok sert: hızlı ve kolayca çizer.", g4t: "REHİNCİ", g4: "Müşterinin getirdiğini kontrol et. Büyüteç: kabarcık camdır. Terazi: kaplama metalde ibre yetişmez. Asit: kaplama metal köpürür. Sadece gerçeği al ve acele et.", g5t: "MÜŞTERİLER", g5: "Müşterinin gösterdiğini aynen yap: model, taş, metal ve en az balondaki ayar. Mutlu müşteri %160 öder, yanlış taş ya da metal sadece %35." },
    id: { hold: 'TAHAN, LEPAS DI AREA HIJAU', perfect: 'SEMPURNA', good: 'BAGUS', weak: 'TERLALU RINGAN', crack: 'TERGORES!', broken: 'BATUNYA RETAK', rub: 'GOSOK UNTUK MEMOLES', tap: 'KETUK DI TENGAH', grade: 'KADAR', sell: 'AMBIL', next: 'LANJUT', shop: 'BENGKEL', album: 'ALBUM', fresh: 'BARU!', done: 'ALBUM LENGKAP!', again: 'MUSIM BARU', noad: 'IKLAN TIDAK ADA', poor: 'KOIN TIDAK CUKUP',
      s0: 'RUMAH', s1: 'PEGADAIAN', s2: 'TOKO PERHIASAN', stone: 'BATU', metal: 'LOGAM', wheel: 'RODA GERINDA', design: 'MODEL', start: 'MULAI', match: 'PILIH RODA YANG COCOK UNTUK BATUNYA', sellb: 'JUAL', wait: 'TUNGGU', buy: 'BELI', refuse: 'TOLAK', real: 'ASLI', fake: 'PALSU', help: "CARA MAIN", g0t: "DARI RUMAH KE TOKO PERHIASAN", g0: "Beli batu mentah di komputer, asah, poles, lalu pasang. Jual perhiasannya di lelang. Dengan koin, beli pegadaian lalu toko perhiasan.", g1t: "MENGASAH", g1: "Tahan untuk menaikkan penunjuk dan lepas di hijau. Terlalu rendah: asah sisi itu lagi. Terlalu tinggi: goresan. Tiga goresan dan batu retak. Lalu gosok untuk memoles dan ketuk di tengah untuk memasang.", g2t: "KADAR", g2: "Setiap perhiasan mendapat kadar 333 sampai 999. Dimulai dari yang terbaik yang bisa dicapai mesin gerindamu dan turun setiap kali salah. Mesin yang lebih baik di bengkel menaikkan batasnya.", g3t: "RODA GERINDA", g3: "Titik menunjukkan kekerasan batu. Pilih roda dengan jumlah titik yang sama. Terlalu lunak: lambat dan tak pernah sempurna. Terlalu keras: cepat dan mudah tergores.", g4t: "PEGADAIAN", g4: "Periksa barang pelanggan. Kaca pembesar: gelembung berarti kaca. Timbangan: logam sepuhan membuat jarum kurang. Asam: logam sepuhan berbuih. Beli yang asli saja, dan cepat.", g5t: "PELANGGAN", g5: "Buat persis yang ditunjukkan pelanggan: model, batu, logam, dan kadar minimal di balon. Pelanggan senang membayar 160%, batu atau logam salah hanya 35%." },
    ru: { hold: 'ДЕРЖИ И ОТПУСТИ В ЗЕЛЁНОМ', perfect: 'ИДЕАЛЬНО', good: 'ХОРОШО', weak: 'СЛАБО', crack: 'ЦАРАПИНА!', broken: 'КАМЕНЬ ТРЕСНУЛ', rub: 'ТРИ, ЧТОБЫ ОТПОЛИРОВАТЬ', tap: 'НАЖМИ В СЕРЕДИНЕ', grade: 'ПРОБА', sell: 'ЗАБРАТЬ', next: 'ДАЛЬШЕ', shop: 'МАСТЕРСКАЯ', album: 'АЛЬБОМ', fresh: 'НОВОЕ!', done: 'АЛЬБОМ СОБРАН!', again: 'НОВЫЙ СЕЗОН', noad: 'НЕТ РЕКЛАМЫ', poor: 'НЕ ХВАТАЕТ МОНЕТ',
      s0: 'ДОМ', s1: 'ЛОМБАРД', s2: 'ЮВЕЛИР', stone: 'КАМЕНЬ', metal: 'МЕТАЛЛ', wheel: 'КРУГ', design: 'МОДЕЛЬ', start: 'НАЧАТЬ', match: 'ПОДБЕРИ КРУГ К КАМНЮ', sellb: 'ПРОДАТЬ', wait: 'ЖДАТЬ', buy: 'КУПИТЬ', refuse: 'ОТКАЗАТЬ', real: 'ПОДЛИННОЕ', fake: 'ПОДДЕЛКА', help: "КАК ИГРАТЬ", g0t: "ИЗ ДОМА В ЮВЕЛИРНЫЙ", g0: "Купи необработанный камень на компьютере, огрань, отполируй и вставь в оправу. Продай изделие на аукционе. На монеты купи ломбард, а потом ювелирный магазин.", g1t: "ОГРАНКА", g1: "Держи палец — стрелка растёт; отпусти в зелёном. Слишком низко: грань надо повторить. Слишком высоко: царапина. Три царапины — и камень треснет. Потом три, чтобы отполировать, и нажимай в центре, чтобы закрепить.", g2t: "ПРОБА", g2: "Каждое изделие получает пробу от 333 до 999. Она начинается с лучшей, что позволяет станок, и падает с каждой ошибкой. Станок получше в мастерской поднимает предел.", g3t: "КРУГИ", g3: "Точки показывают твёрдость камня. Выбери круг с тем же числом точек. Слишком мягкий: медленно и никогда идеально. Слишком твёрдый: быстро и легко поцарапать.", g4t: "ЛОМБАРД", g4: "Проверь, что принёс клиент. Лупа: пузырьки — это стекло. Весы: у позолоты стрелка не дотягивает. Кислота: поддельный металл шипит. Покупай только настоящее и не тяни.", g5t: "КЛИЕНТЫ", g5: "Сделай ровно то, что показывает клиент: изделие, камень, металл и пробу не ниже, чем в облачке. Довольный платит 160%, за чужой камень или металл — только 35%." },
    ja: { hold: '長押しして緑で離そう', perfect: 'パーフェクト', good: 'グッド', weak: '弱すぎ', crack: 'キズ！', broken: '石が割れた', rub: 'こすって磨こう', tap: '真ん中でタップ', grade: '品位', sell: '受け取る', next: '次へ', shop: '工房', album: 'アルバム', fresh: 'NEW！', done: 'アルバム完成！', again: '新シーズン', noad: '広告なし', poor: 'コインが足りない',
      s0: '自宅', s1: '質屋', s2: '宝石店', stone: '石', metal: '金属', wheel: '砥石', design: 'デザイン', start: 'スタート', match: '石に合う砥石を選ぼう', sellb: '売る', wait: '待つ', buy: '買う', refuse: '断る', real: '本物', fake: '偽物', help: "遊び方", g0t: "自宅から宝石店へ", g0: "パソコンで原石を買って、カットし、磨いて、留めよう。できた品はオークションで売る。コインで質屋、そのあと宝石店を買おう。", g1t: "カット", g1: "押し続けるとメーターが上がる。緑で指を離そう。低すぎ：その面はやり直し。高すぎ：キズ。キズ3つで石が割れる。そのあとこすって磨き、真ん中でタップして留める。", g2t: "品位", g2: "品物には333〜999の品位がつく。研磨機で出せる最高から始まり、ミスのたびに下がる。工房で研磨機を良くすると上限が上がる。", g3t: "砥石", g3: "点の数は石の硬さ。同じ点の砥石を選ぼう。柔らかすぎ：遅くて完璧にならない。硬すぎ：速くてキズがつきやすい。", g4t: "質屋", g4: "お客の品を調べよう。ルーペ：泡があればガラス。はかり：メッキだと針が届かない。酸：メッキは泡立つ。本物だけを、すばやく買おう。", g5t: "お客さん", g5: "お客が見せた通りに作ろう：デザイン、石、金属、そして吹き出しの品位以上。満足なら160%、石や金属が違うと35%だけ。" },
    ko: { hold: '길게 누르고 초록에서 떼기', perfect: '퍼펙트', good: '좋아요', weak: '너무 약해요', crack: '흠집!', broken: '보석이 깨졌어요', rub: '문질러서 광내기', tap: '가운데에서 터치', grade: '순도', sell: '받기', next: '계속', shop: '공방', album: '앨범', fresh: 'NEW!', done: '앨범 완성!', again: '새 시즌', noad: '광고 없음', poor: '코인이 부족해요',
      s0: '집', s1: '전당포', s2: '보석상', stone: '보석', metal: '금속', wheel: '숫돌', design: '디자인', start: '시작', match: '보석에 맞는 숫돌을 고르세요', sellb: '팔기', wait: '기다리기', buy: '사기', refuse: '거절', real: '진품', fake: '가짜', help: "게임 방법", g0t: "집에서 보석상까지", g0: "컴퓨터로 원석을 사서 깎고, 광내고, 물리세요. 완성품은 경매에서 팔아요. 코인으로 전당포를, 그다음 보석상을 사세요.", g1t: "연마", g1: "누르고 있으면 바늘이 올라가요. 초록에서 떼세요. 너무 낮음: 그 면을 다시. 너무 높음: 흠집. 흠집 3개면 돌이 깨져요. 그다음 문질러 광내고, 가운데에서 눌러 물리세요.", g2t: "순도", g2: "모든 작품은 333~999 순도를 받아요. 연마기가 허용하는 최고에서 시작해 실수할 때마다 떨어져요. 공방에서 연마기를 좋게 하면 상한이 올라가요.", g3t: "숫돌", g3: "점은 돌의 단단함이에요. 점 수가 같은 숫돌을 고르세요. 너무 무름: 느리고 완벽 불가. 너무 단단함: 빠르고 흠집 나기 쉬움.", g4t: "전당포", g4: "손님 물건을 확인하세요. 돋보기: 기포는 유리. 저울: 도금이면 바늘이 모자라요. 산: 도금은 거품이 나요. 진품만, 빨리 사세요.", g5t: "손님", g5: "손님이 보여준 그대로 만드세요: 디자인, 돌, 금속, 말풍선의 순도 이상. 만족하면 160%, 돌이나 금속이 틀리면 35%만." }
  };
  var L = STR.en;
  function setLang(code) {
    var base = String(code || 'en').toLowerCase().split(/[-_]/)[0];
    var d = STR[base] || STR.en;
    LANG = base; L = {};
    for (var k in STR.en) L[k] = d[k] || STR.en[k];
    try { document.documentElement.lang = base; } catch (e) { /* ignore */ }
  }
  // Language comes only from the Playables SDK (web localisation APIs are not allowed); default is English.
  function loadLang() {
    return new Promise(function (resolve) {
      var done = false;
      function fin(code) { if (done) return; done = true; if (code) setLang(code); resolve(); }
      setTimeout(function () { fin(''); }, 1500);
      if (YT && YT.system && YT.system.getLanguage) {
        try { YT.system.getLanguage().then(fin, function () { fin(''); }); } catch (e) { fin(''); }
      } else {
        fin('');
      }
    });
  }

  /* ================= Stones, metals, designs, prices ================= */
  // rings: facets in the inner ring and (optionally) the outer ring; one table facet is added on top.
  // h: hardness class 0..2 (it decides which wheel suits the stone);
  // speed: how fast the gauge climbs (whole gauge per second); g / y: half-width of the green and of the yellow zone.
  var STONES = [
    { en: 'Quartz', pl: 'Kwarc', c: '#dfe9ff', d: '#8ea3cf', rings: [6], shape: 'round', rot: 0, h: 0, cost: 0, val: 25, speed: 0.62, g: 0.085, y: 0.19 },
    { en: 'Amethyst', pl: 'Ametyst', c: '#b678ff', d: '#6a34b8', rings: [8], shape: 'round', rot: 0.39, h: 0, cost: 10, val: 70, speed: 0.70, g: 0.076, y: 0.172 },
    { en: 'Topaz', pl: 'Topaz', c: '#ffb43c', d: '#b8680e', rings: [6, 6], shape: 'oval', rot: 0, h: 1, cost: 35, val: 190, speed: 0.78, g: 0.069, y: 0.156 },
    { en: 'Emerald', pl: 'Szmaragd', c: '#3cd68a', d: '#128050', rings: [6, 6], shape: 'rect', rot: 0.52, h: 1, cost: 100, val: 520, speed: 0.86, g: 0.058, y: 0.132 },
    { en: 'Sapphire', pl: 'Szafir', c: '#4a7dff', d: '#1c3aa8', rings: [8, 8], shape: 'round', rot: 0.39, h: 2, cost: 300, val: 1400, speed: 0.94, g: 0.052, y: 0.118 },
    { en: 'Ruby', pl: 'Rubin', c: '#ff4a6a', d: '#a8122e', rings: [10, 10], shape: 'pear', rot: 0.31, h: 2, cost: 900, val: 3800, speed: 1.01, g: 0.047, y: 0.105 },
    { en: 'Diamond', pl: 'Diament', c: '#c8f6ff', d: '#5ab0c8', rings: [8, 16], shape: 'round', rot: 0.39, h: 2, cost: 2600, val: 10000, speed: 1.08, g: 0.043, y: 0.095 }
  ];
  // silver, gold, rose gold, platinum
  var METALS = [{ c: '#d8dde8', d: '#8089a0', mul: 1 }, { c: '#f0c040', d: '#a87a14', mul: 1.3 }, { c: '#f2a58e', d: '#b0604a', mul: 1.4 }, { c: '#f1f6ff', d: '#9fb4dc', mul: 1.7 }];
  // steps: how many times the setting gauge has to be hit; mul: price multiplier
  var DESIGNS = [{ steps: 4, mul: 1 }, { steps: 5, mul: 1.3 }, { steps: 6, mul: 1.7 }, { steps: 7, mul: 2.2 }, { steps: 8, mul: 3 }, { steps: 10, mul: 4 }];
  // BALANCE: see the bot in the debug block; the figures it gave are in CHECKLISTA.md.
  var STONE_UNLOCK = [0, 100, 450, 1600, 5000, 16000, 50000];
  var DESIGN_UNLOCK = [0, 0, 300, 1500, 6000, 20000];
  var STAGE_COST = [0, 400, 3000];                   // the pawnshop, then the jeweller's shop
  var WHEEL_KIND_COST = [0, 500, 5000];               // the medium wheel, then the hard one
  // Equipment. The workshop starts poor: a worn grinder cannot give a fine cut however steady the hand is.
  //   grinder: the best fineness that can come off it (640 -> 780 -> 920 -> 999)
  //   grip:    how much the gauge trembles (a loose grip shakes; level 5 is rock steady)
  //   loupe:   how fast the gauge climbs (5% slower per level)
  //   cloth:   sale price (+10% per level)
  var CAPS = [640, 780, 920, 999], GRINDER_COST = [1200, 9000, 32000];
  var TOOL_BASE = [0, 250, 350, 500], TOOL_GROW = 3.2;
  var DRIFT = [0, 0, 0, 0.03, 0.045, 0.06, 0.075];       // from the emerald on, the green zone itself moves
  // The fineness ("proba") is one scale everywhere: it is what the workshop grinds towards and what is stamped
  // on every piece, the player's own and the ones brought to the pawnshop.
  var TIER_MIN = [0, 560, 720, 880, 975], TIER_MARK = ['333', '585', '750', '925', '999'], TIER_MUL = [0.4, 0.7, 1, 1.5, 2.2];
  var TIER_COLOR = ['#b08a6a', '#c9a13c', '#e8c24a', '#ffd86a', '#fff3b0'];
  var SET_SPEED = 1;                    // setting gauge: full sweeps there and back per second
  var BID_TIME = 6, MOOD_MUL = [0.35, 1, 1.6];
  function tierOf(p) { for (var t = 4; t > 0; t--) if (p >= TIER_MIN[t]) return t; return 0; }
  function cap() { return CAPS[save.tl[0]]; }
  function maxTier() { return tierOf(cap()); }
  function toolCost(i) { return i === 0 ? GRINDER_COST[save.tl[0]] : Math.round(TOOL_BASE[i] * Math.pow(TOOL_GROW, save.tl[i])); }
  // The green zone is never shorter than 85 ms of gauge travel, whatever the stone, tools or season.
  // The yellow band above the green is shorter than the one below: grinding too deep is punished sooner than too light.
  // w: the kind of wheel chosen. Too soft for the stone: the gauge crawls and no facet comes out perfect.
  // Too hard: the gauge races and there is almost no margin above the green.
  function zone(s, w) {
    var st = STONES[s], sp = st.speed * (1 - 0.05 * save.tl[2]) * (1 + 0.08 * Math.min(5, save.season));
    var g = Math.max(st.g, 0.0425 * sp), y = Math.max(st.y, g * 2), over = 0.55, diff = (w == null ? st.h : w) - st.h;
    if (diff < 0) sp *= 0.62; else if (diff > 0) { sp *= 1.3; g = Math.max(g, 0.0425 * sp); y = Math.max(y, g * 2); over = 0.15; }
    return { g: g, y: y, yu: g + (y - g) * over, speed: sp, jit: 0.05 * (1 - save.tl[1] / TOOL_MAXES[1]) * (0.7 + 0.1 * s), drift: DRIFT[s], diff: diff };
  }
  function value(s, d, tier, m) {
    return Math.max(1, Math.round(STONES[s].val * DESIGNS[d].mul * TIER_MUL[tier] * METALS[m || 0].mul * (1 + 0.1 * save.tl[3])));
  }
  function stoneName(s) { return ((LANG === 'pl' ? STONES[s].pl : STONES[s].en) || STONES[s].en).toUpperCase(); }
  function scoreNow() { return save.season * 1000 + albSum(save.alb); }
  function fmt(n) {
    n = Math.floor(n);
    if (n < 10000) return String(n);
    var units = ['K', 'M', 'B', 'T'], i = -1;
    while (n >= 1000 && i < units.length - 1) { n /= 1000; i++; }
    return (n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1) : n.toFixed(2)) + units[i];
  }

  /* ================= Facet geometry ================= */
  function shapeXY(shape, x, y) {
    if (shape === 'oval') return [x * 1.18, y * 0.86];
    if (shape === 'rect') return [x * 1.22, y * 0.84];
    if (shape === 'pear') return [x * (1 + 0.3 * y) * 0.98, y * 1.06];       // narrow at the top
    return [x, y];
  }
  // Facets in cutting order: outer ring, inner ring, table last. Coordinates are in units of the gem's radius.
  function buildFacets(s) {
    var st = STONES[s], n0 = st.rings[0], n1 = st.rings[1] || 0, rot = st.rot, out = [], k, pts;
    var rT = n1 ? 0.36 : 0.48, rM = n1 ? 0.7 : 1;
    function pt(r, a) { return shapeXY(st.shape, Math.cos(a) * r, Math.sin(a) * r); }
    function add(p, ring) {
      var cx = 0, cy = 0, i;
      for (i = 0; i < p.length; i++) { cx += p[i][0]; cy += p[i][1]; }
      out.push({ pts: p, ring: ring, cx: cx / p.length, cy: cy / p.length, done: false, rating: '', loss: 0 });
    }
    if (n1) for (k = 0; k < n1; k++) {
      var b0 = rot + k * TAU / n1, b1 = rot + (k + 1) * TAU / n1;
      add([pt(rM, b0), pt(1, b0), pt(1, b1), pt(rM, b1)], 2);
    }
    for (k = 0; k < n0; k++) {
      var a0 = rot + k * TAU / n0, a1 = rot + (k + 1) * TAU / n0;
      pts = [pt(rT, a0), pt(rM, a0)];
      if (n1 === 2 * n0) pts.push(pt(rM, (a0 + a1) / 2));
      pts.push(pt(rM, a1), pt(rT, a1));
      add(pts, 1);
    }
    pts = [];
    for (k = 0; k < n0; k++) pts.push(pt(rT, rot + k * TAU / n0));
    add(pts, 0);
    return out;
  }

  /* ================= Layout ================= */
  var W = 0, H = 0, DPR = 1, u = 1, q = 1, cx0 = 0, land = false;
  function resize() {
    var w = Math.max(1, window.innerWidth || document.documentElement.clientWidth || 1);
    var h = Math.max(1, window.innerHeight || document.documentElement.clientHeight || 1);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w === W && h === H && dpr === DPR) return;
    W = w; H = h; DPR = dpr;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    u = Math.min(W / 400, H / 680);
    q = Math.max(u, Math.min(0.9, H / 420, W / 300));
    cx0 = W / 2; land = W > H * 1.15;
  }

  /* ================= Game state ================= */
  var state = 'boot';            // boot | hub (inside one of the places) | street | pick | cut | polish | set | auction | result | broken | pawn
  var loc = 0;                   // the place the player is in: 0 home, 1 pawnshop, 2 jeweller's shop
  var panel = '';                // '' | shop | album
  var paused = false;
  var tGlobal = 0, lastT = 0, rafId = 0, frameWall = 0, realtime = false;
  var craft = null, pick = null, pawn = null, press = null, activePid = null, keyHeld = false, rubX = 0, rubY = 0;
  var stateT = 0, msg = '', msgT = 0, flash = 0, shake = 0, coinShow = 0;
  var parts = [], btns = [], dirty = false, saveT = 0, craftSeq = 0;
  var adBusy = false, adGuard = 0, adSettle = null;
  var lostRow = 0;               // stones broken in a row (not saved): each one eases the next a little
  var lostS = -1;                // ...but only stones no harder than the one that kept breaking

  function say(text) { msg = text; msgT = 1.6; }
  function saveNow() { dirty = false; saveT = 0; persist(); }
  function spark(x, y, n, color, sp) {
    for (var i = 0; i < n && parts.length < 140; i++) {
      var a = Math.random() * TAU, v = (sp || 160) * (0.3 + Math.random()) * q;
      parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60 * q, r: (1.5 + Math.random() * 2.5) * q, life: 0.3 + Math.random() * 0.4, color: color });
    }
  }

  /* ================= The three activities ================= */
  // 0 computer: a rough stone offered on the web shop  [stone]
  // 1 pawnshop: a customer with a piece to sell        [design, stone, metal, stamped tier, fake stone?, fake metal?, asking price, face]
  // 2 jeweller: a client who orders a piece            [design, stone, metal, wanted tier, face]
  function missingFirst(maxCost) {            // a stone the player can pay for; stones with gaps in the album come first
    var all = [], miss = [], s, d;
    for (s = 0; s < save.sl; s++) {
      if (STONES[s].cost > maxCost) continue;
      all.push(s);
      for (d = 0; d < save.dl; d++) if (!save.alb[s * ND + d]) { miss.push(s); break; }
    }
    var pool = miss.length ? miss : all;
    return pool.length ? pool[Math.floor(Math.random() * pool.length)] : 0;
  }
  function missingDesign(s) {
    var miss = [], d;
    for (d = 0; d < save.dl; d++) if (!save.alb[s * ND + d]) miss.push(d);
    return miss.length ? miss[Math.floor(Math.random() * miss.length)] : Math.floor(Math.random() * save.dl);
  }
  function rndMetal() { var k = Math.random(); return k < 0.4 ? 0 : (k < 0.72 ? 1 : (k < 0.88 ? 2 : 3)); }
  function newJob(kind) {
    var s, d, m, t, face = Math.floor(Math.random() * 100000);
    if (kind === 0) return [missingFirst(save.coins)];
    if (kind === 1) {
      s = Math.floor(Math.random() * save.sl); d = Math.floor(Math.random() * save.dl); m = rndMetal(); t = 1 + Math.floor(Math.random() * 4);
      var fake = Math.random() < 0.45, fs = fake && Math.random() < 0.5 ? 1 : 0, fm = fake && (!fs || Math.random() < 0.3) ? 1 : 0;
      return [d, s, m, t, fs, fm, Math.max(5, Math.round(value(s, d, t, m) * (0.45 + Math.random() * 0.25))), face];
    }
    s = missingFirst(save.coins); d = missingDesign(s);
    return [d, s, rndMetal(), 1 + Math.floor(Math.random() * Math.max(1, maxTier())), face];
  }
  function fixJobs() {                        // every open activity has something waiting, and the computer always offers a stone the player can pay for
    for (var k = 0; k <= save.stage; k++) if (!save.job[k]) save.job[k] = newJob(k);
    if (STONES[save.job[0][0]].cost > save.coins) save.job[0] = newJob(0);
    if (save.stage >= 2 && STONES[save.job[2][1]].cost > save.coins) save.job[2] = newJob(2);
    if (save.stage >= 2 && save.job[2][3] > Math.max(1, maxTier())) save.job[2][3] = Math.max(1, maxTier());
  }
  function enterHub() { craft = null; pick = null; pawn = null; press = null; clearInput(); if (loc > save.stage) loc = save.stage; state = 'hub'; stateT = 0; fixJobs(); }
  function placeForSale() { return save.stage < 2 && save.coins >= STAGE_COST[save.stage + 1]; }
  function openStreet() { if (state !== 'hub' || panel) return false; sfx.click(); state = 'street'; stateT = 0; return true; }
  // On the street: walk into a place that is owned, or buy the next one.
  function enterLoc(k) {
    if (state !== 'street' || panel) return false;
    if (k <= save.stage) { loc = k; sfx.click(); enterHub(); return true; }
    if (k === save.stage + 1) return buyStage();
    sfx.nope(); return false;
  }
  function buyStage() {
    var n = save.stage + 1;
    if (n > 2 || save.coins < STAGE_COST[n]) { say(L.poor); sfx.nope(); return false; }
    save.coins -= STAGE_COST[n]; save.stage = n;
    fixJobs(); sfx.fanfare(4); flash = 0.6; saveNow();
    return true;
  }
  function openJob(kind) {
    if (state !== 'hub' || panel) return false;
    if (kind > save.stage) return kind === save.stage + 1 ? buyStage() : false;
    loc = kind;                           // the work is done where it belongs
    var j = save.job[kind];
    if (!j) return false;
    sfx.click();
    if (kind === 1) { startPawn(j); if (!(save.tut & 16)) { save.tut |= 16; openGuide(4); } return true; }
    // choosing the materials and the tool: on the computer the stone is bought already and the piece is the player's own idea;
    // for a client everything has to match what was asked for
    pick = kind === 0 ? { mode: 0, s: j[0], d: -1, m: 0, w: -1, row: 0, req: null } : { mode: 2, s: -1, d: j[0], m: -1, w: -1, row: 0, req: j.slice() };
    state = 'pick'; stateT = 0;
    if (kind === 2 && !(save.tut & 32)) { save.tut |= 32; openGuide(5); }
    return true;
  }
  function pickReady() { return pick && pick.s >= 0 && pick.d >= 0 && pick.m >= 0 && pick.w >= 0; }
  function startPick() {
    if (state !== 'pick' || !pickReady()) { sfx.nope(); return false; }
    var cost = STONES[pick.s].cost;
    if (save.coins < cost) { say(L.poor); sfx.nope(); return false; }
    save.coins -= cost; save.wip = cost;
    var p = pick;
    startCraft(p.s, p.d, p.m, p.w, p.mode, p.req);
    if (!(save.tut & 8)) save.tut |= 8;
    sfx.click(); saveNow();
    return true;
  }

  /* ================= Cutting ================= */
  function newZone() {
    var z = zone(craft.s, craft.w), ease = craft.s <= lostS ? Math.min(0.6, 0.15 * lostRow) : 0;
    z.g *= 1 + ease; z.y *= 1 + ease; z.yu = z.g + (z.y - z.g) * Math.min(0.9, (z.diff > 0 ? 0.15 : 0.55) + ease * 0.6); z.speed *= 1 - ease * 0.35; z.jit *= 1 - ease;
    var lo = 0.42 + z.drift, hi = Math.min(0.82, 0.93 - z.yu) - z.drift;
    craft.z = { c: lo + Math.random() * Math.max(0, hi - lo), g: z.g, y: z.y, yu: z.yu, speed: z.speed * (0.93 + Math.random() * 0.14),
      jit: z.jit, drift: z.drift, diff: z.diff, ph0: Math.random() * TAU, ph1: Math.random() * TAU, ph2: Math.random() * TAU };
  }
  // Where the green zone is now (it sways on the harder stones) and where the marker is after t seconds of pressing
  // (it trembles until the grip is good). Both are plain functions of time, so a release is judged the same at any frame rate.
  function zoneC(extra) { var z = craft.z; return z.c + z.drift * Math.sin(TAU * 0.45 * (craft.clock + (extra || 0)) + z.ph0); }
  function markerPos(t) { var z = craft.z; return z.speed * t + z.jit * (0.6 * Math.sin(TAU * 7.3 * t + z.ph1) + 0.4 * Math.sin(TAU * 12.1 * t + z.ph2)) * Math.min(1, t * 6); }
  // mode 0: the player's own piece, sold by auction on the computer; mode 2: made to a client's order (req)
  function startCraft(s, d, m, w, mode, req) {
    craft = { id: ++craftSeq, s: s, d: d, m: m || 0, w: w == null ? STONES[s].h : w, mode: mode || 0, req: req || null, facets: buildFacets(s), fi: 0, cracks: 0, n: 0, miss: 0, streak: 0, saved: false,
      shine: 0, setI: 0, setN: DESIGNS[d].steps, setPhase: Math.random(), last: '', lastT: 0, z: null, clock: 0, tier: 0, mood: 1, value: 0, fair: 0, fresh: false, doubled: false,
      cost: STONES[s].cost, bids: null, bi: 0, bidT: 0, sold: false };
    newZone();
    press = null; activePid = null; keyHeld = false;
    state = 'cut'; stateT = 0;
  }
  // The fineness ("proba") starts at the best the grinder can give and only ever falls: every facet that is not
  // perfect takes its share away, and so does every miss while setting. Uncut facets count as still perfect.
  function proba() {
    if (!craft) return cap();
    var sum = 0, i;
    for (i = 0; i < craft.facets.length; i++) sum += craft.facets[i].loss;
    return Math.max(0, Math.round(cap() * (1 - sum / craft.facets.length)) - 15 * craft.miss);
  }
  function judge(p, extra) {
    var z = craft.z, d = p - zoneC(extra);
    if (Math.abs(d) <= z.g) return z.diff < 0 ? 'good' : 'perfect';        // a wheel too soft for the stone never leaves a clean facet
    if (d < 0 ? -d <= z.y : d <= z.yu) return 'good';
    return d < 0 ? 'weak' : 'crack';
  }
  function applyCut(p, extra) {
    var r = judge(p, extra), f = craft.facets[craft.fi], g = gemBox(), z = craft.z, d = p - zoneC(extra);
    craft.n++; craft.last = r; craft.lastT = 1;
    if (r === 'weak') {                        // not ground deep enough: the facet is still rough and has to be done again
      f.loss = Math.min(0.6, f.loss + 0.12); craft.streak = 0;
      sfx.weak(); newZone();
      return r;
    }
    if (r === 'good') { var gb = z.diff < 0 ? 0.1 : 0.07; f.loss += Math.abs(d) <= z.g ? 0.1 : gb + (0.3 - gb) * (Math.abs(d) - z.g) / Math.max(0.001, (d < 0 ? z.y : z.yu) - z.g); }
    else if (r === 'crack') { f.loss = Math.max(f.loss, 0.85); craft.cracks++; }
    f.loss = Math.min(1, f.loss); f.done = true; f.rating = r;
    craft.streak = r === 'perfect' ? craft.streak + 1 : 0;
    var fx = g.x + f.cx * g.r, fy = g.y + f.cy * g.r;
    if (r === 'perfect') { sfx.perfect(craft.streak); spark(fx, fy, 14, '#ffffff', 220); spark(fx, fy, 8, STONES[craft.s].c, 180); }
    else if (r === 'good') { sfx.good(); spark(fx, fy, 6, STONES[craft.s].c, 150); }
    else { sfx.crack(); shake = 10; spark(fx, fy, 10, '#ff8a7a', 200); }
    craft.fi++;
    if (!(save.tut & 1) && r !== 'crack') save.tut |= 1;
    if (craft.cracks >= 3) {
      state = 'broken'; stateT = 0; press = null; sfx.shatter(); shake = 16;
      if (craft.s === lostS) lostRow++; else { lostS = craft.s; lostRow = 1; }
      save.wip = 0; saveNow();
      return r;
    }
    if (craft.fi >= craft.facets.length) { state = 'polish'; stateT = 0; press = null; activePid = null; keyHeld = false; sfx.stage(); }
    else newZone();
    return r;
  }
  function pressDown() { if (state === 'cut' && !press && !panel && !adBusy) press = { t: 0 }; }
  // extra: seconds between the last frame and the release itself, so the mark does not depend on the frame rate
  function pressUp(extra) {
    if (!press || state !== 'cut') { press = null; return null; }
    var t = press.t + (extra || 0);
    press = null;
    if (t < 0.07) return null;                 // a slip of the finger: nothing happens
    return applyCut(markerPos(t), extra);
  }
  function cancelPress() { press = null; }
  function extraNow() { return realtime ? Math.max(0, Math.min(0.05, (performance.now() - frameWall) / 1000)) : 0; }

  /* ================= Polishing, setting, selling ================= */
  function polish(amount) {
    if (state !== 'polish') return;
    craft.shine = Math.min(1, craft.shine + amount);
    if (Math.random() < amount * 14) { var g = gemBox(); spark(g.x + (Math.random() - 0.5) * g.r * 1.4, g.y + (Math.random() - 0.5) * g.r * 1.4, 1, '#ffffff', 60); }
    if (craft.shine >= 1) { state = 'set'; stateT = 0; activePid = null; keyHeld = false; sfx.stage(); if (!(save.tut & 2)) save.tut |= 2; }
  }
  function setPos(phase) { var k = (phase * 2) % 2; return k < 1 ? k : 2 - k; }      // 0..1 and back
  function judgeSet(pos) {
    var d = Math.abs(pos - 0.5), r = d <= 0.09 ? 'perfect' : (d <= 0.2 ? 'good' : 'miss');
    if (r === 'miss') { craft.miss++; sfx.weak(); } else if (r === 'perfect') sfx.perfect(craft.setI); else sfx.good();
    craft.last = r; craft.lastT = 0.8;
    craft.setI++;
    if (!(save.tut & 4)) save.tut |= 4;
    if (craft.setI >= craft.setN) finishCraft();
    return r;
  }
  function setTap(extra) { if (state !== 'set' || panel || adBusy) return null; return judgeSet(setPos(craft.setPhase + (extra || 0) * SET_SPEED)); }
  // The piece is finished. A client pays at once, by how well the order was met. The player's own piece goes to
  // auction: three bids, one after another; the last one cannot be turned down.
  function repBonus() { return 1 + Math.min(0.15, save.rep * 0.003); }      // a liked shop is paid a little better by happy clients
  function finishCraft() {
    var p = proba(), tier = tierOf(p), i = craft.s * ND + craft.d, c = craft;
    lostRow = 0;
    c.tier = tier; c.fresh = !save.alb[i];
    if (tier + 1 > save.alb[i]) save.alb[i] = tier + 1;
    save.wip = 0; save.made++;
    c.fair = value(c.s, c.d, tier, c.m);
    sendScore(scoreNow());
    if (c.mode === 2) {
      var r = c.req, okS = c.s === r[1], okM = c.m === r[2], okT = tier >= r[3];
      c.okS = okS; c.okM = okM; c.okT = okT;
      c.mood = okS && okM ? (okT ? 2 : 1) : 0;
      c.value = Math.max(1, Math.round(c.fair * MOOD_MUL[c.mood] * (c.mood === 2 ? repBonus() : 1)));
      save.coins += c.value; c.sold = true;
      if (c.mood === 2) save.rep++;
      save.job[2] = null;
      state = 'result'; stateT = 0; coinShow = 0;
      sfx.fanfare(c.mood === 2 ? tier : 0); flash = 0.5; saveNow();
      return;
    }
    c.bids = [0.72 + Math.random() * 0.56, 0.72 + Math.random() * 0.56, 0.72 + Math.random() * 0.56];
    c.bi = 0; c.bidT = BID_TIME;
    save.pend = Math.round(c.fair * 0.72);       // if the game closes during the auction, the piece still sells for the lowest a bid can be
    save.job[0] = null;
    state = 'auction'; stateT = 0;
    sfx.fanfare(tier); flash = 0.5; saveNow();
  }
  function bidNow() { return Math.max(1, Math.round(craft.fair * craft.bids[craft.bi])); }
  function acceptBid() {
    if (state !== 'auction' || craft.sold) return false;
    craft.value = bidNow(); craft.sold = true;
    save.coins += craft.value; save.pend = 0;
    state = 'result'; stateT = 0; coinShow = 0;
    sfx.coin(); saveNow();
    return true;
  }
  function nextBid() {
    if (state !== 'auction' || craft.sold) return false;
    if (craft.bi >= 2) return acceptBid();          // the last bid is final
    craft.bi++; craft.bidT = BID_TIME; sfx.click();
    return true;
  }
  function collect() { if (state !== 'result' || stateT < 0.5) return; sfx.coin(); enterHub(); }
  function leaveBroken() {                    // the stone is lost; the offer or the client is still there
    if (state !== 'broken') return;
    save.wip = 0; sfx.click(); enterHub(); saveNow();
  }

  /* ================= Pawnshop: is it genuine? ================= */
  // Three tests, each shows what it finds; nothing is hidden and nothing is random at the moment of testing:
  //   loupe  - the stone: glass has round bubbles in it, a real stone has fine needles
  //   scale  - the metal: a plated piece is too light, the pointer stops short of the marked band
  //   acid   - the metal: the streak of a plated piece fizzes and turns dull, a real one stays bright
  // A fake stone fails the loupe; fake metal fails both the scale and the acid. A genuine piece passes all three.
  function pawnPatience() { return Math.max(14, 30 - save.made * 0.16); }
  function startPawn(j) {
    var real = value(j[1], j[0], j[3], j[2]);
    pawn = { d: j[0], s: j[1], m: j[2], tier: j[3], fs: j[4], fm: j[5], ask: j[6], face: j[7], real: real,
      worth: Math.round(real * (j[4] ? 0.05 : 1) * (j[5] ? 0.15 : 1)), tests: [0, 0, 0], run: -1, runT: 0,
      pat: pawnPatience(), patMax: pawnPatience(), out: '', gain: 0 };
    state = 'pawn'; stateT = 0;
  }
  function pawnTest(i) {
    if (state !== 'pawn' || pawn.out || pawn.run >= 0 || pawn.tests[i]) return false;
    pawn.run = i; pawn.runT = 0.9; sfx.click();
    return true;
  }
  // Buying is one step: the price goes out and what the piece is really worth comes in.
  function pawnBuy() {
    if (state !== 'pawn' || pawn.out) return false;
    if (save.coins < pawn.ask) { say(L.poor); sfx.nope(); return false; }
    var fake = pawn.fs || pawn.fm;
    pawn.gain = pawn.worth - pawn.ask; save.coins += pawn.gain;
    pawn.out = fake ? 'fake' : 'real';
    if (!fake) { save.rep++; sfx.fanfare(2); flash = 0.4; } else { sfx.crack(); shake = 10; }
    save.job[1] = null; stateT = 0; saveNow();
    return true;
  }
  function pawnRefuse() {
    if (state !== 'pawn' || pawn.out) return false;
    var fake = pawn.fs || pawn.fm;
    pawn.gain = 0; pawn.out = fake ? 'fake' : 'real';
    if (fake) { save.rep++; sfx.stage(); } else sfx.weak();
    save.job[1] = null; stateT = 0; saveNow();
    return true;
  }
  function pawnLeave() { if (state === 'pawn' && pawn.out && stateT > 0.6) { sfx.click(); enterHub(); } }

  /* ================= Workshop ================= */
  function buyNext(kind) {                    // 0: the next stone, 1: the next design, 2: the next kind of wheel
    var n = kind === 0 ? save.sl : (kind === 1 ? save.dl : save.wt), max = kind === 0 ? NS : (kind === 1 ? ND : 3);
    var cost = (kind === 0 ? STONE_UNLOCK : (kind === 1 ? DESIGN_UNLOCK : WHEEL_KIND_COST))[n];
    if (n >= max || save.coins < cost) { sfx.nope(); return false; }
    save.coins -= cost;
    if (kind === 0) save.sl++; else if (kind === 1) save.dl++; else save.wt++;
    save.job[0] = null; fixJobs();
    sfx.fanfare(2); flash = 0.3; saveNow();
    return true;
  }
  function buyTool(i) {
    if (save.tl[i] >= TOOL_MAXES[i] || save.coins < toolCost(i)) { sfx.nope(); return false; }
    save.coins -= toolCost(i); save.tl[i]++;
    fixJobs();                            // spending must never leave the player without a stone they can afford
    sfx.fanfare(1); flash = 0.3; saveNow();
    return true;
  }
  function shopAction(i) { return i < 3 ? buyNext(i) : buyTool(i - 3); }
  function newSeason() {
    if (albCount() < NS * ND) return false;
    save.season++; save.coins = 0; save.stage = 0; save.sl = 1; save.dl = 2; save.wt = 1; save.tl = [0, 0, 0, 0]; save.job = [null, null, null]; save.wip = 0; save.pend = 0; save.rep = 0;
    for (var i = 0; i < NS * ND; i++) save.alb[i] = 0;
    panel = ''; loc = 0; enterHub(); flash = 1; sfx.fanfare(4);
    sendScore(scoreNow()); saveNow();
    return true;
  }

  /* ================= Rewarded ads (all opt-in) ================= */
  var adFlowId = 0;
  function adFlow(rewardId, onResult) {
    var id = ++adFlowId, answered = false, gaveUp = false;
    adBusy = true; clearInput();
    // Guard: if no ad shows up, only unlock the game. The request stays alive, so a late reward is still honoured.
    adSettle = function () {
      if (answered || id !== adFlowId || !adBusy) return;
      gaveUp = true; adBusy = false; onResult(false);
    };
    armAdGuard();
    requestRewarded(rewardId).then(function (earned) {
      answered = true;
      if (id === adFlowId) { clearTimeout(adGuard); adBusy = false; }
      if (gaveUp && !earned) return;
      onResult(earned);
    });
  }
  // The guard does not run while the game is paused (the host pauses the game while an ad is on screen).
  function armAdGuard() {
    clearTimeout(adGuard);
    if (adBusy && adSettle) adGuard = setTimeout(function () { adSettle(); }, 8000);
  }
  // Double price: pays what the piece sold for once more. A late reward is paid just the same, once.
  function grantDouble(c) { if (!c || c.doubled || !c.sold) return; c.doubled = true; save.coins += c.value; flash = 0.4; sfx.coin(); saveNow(); }
  function askDouble() {
    if (adBusy || state !== 'result' || !craft || craft.doubled) return;
    if (!rewardedAvailable()) { say(L.noad); sfx.nope(); return; }
    sfx.click();
    var c = craft;
    adFlow('double-price', function (earned) {
      if (!earned) { if (craft === c && state === 'result') { say(L.noad); sfx.nope(); } return; }
      grantDouble(c);
    });
  }
  // Save the stone: one scratch is polished away and the cutting goes on. If the player has already left,
  // the price of the stone is given back instead.
  function grantSaveStone(c) {
    if (!c || c.saved) return;
    c.saved = true;
    if (craft === c && state === 'broken') {
      c.cracks = 2; flash = 0.4; sfx.stage();
      save.wip = c.cost; saveNow();          // the stone is back on the wheel, and so is its price if the game is closed now
      if (c.fi >= c.facets.length) { state = 'polish'; stateT = 0; } else { newZone(); state = 'cut'; stateT = 0; }
      press = null; activePid = null; keyHeld = false;
    } else { save.coins += c.cost; sfx.coin(); saveNow(); }
  }
  function askSaveStone() {
    if (adBusy || state !== 'broken' || !craft || craft.saved) return;
    if (!rewardedAvailable()) { say(L.noad); sfx.nope(); return; }
    sfx.click();
    var c = craft;
    adFlow('save-stone', function (earned) {
      if (!earned) { if (craft === c && state === 'broken') { say(L.noad); sfx.nope(); } return; }
      grantSaveStone(c);
    });
  }

  /* ================= Input ================= */
  function clearInput() { activePid = null; keyHeld = false; press = null; }
  var SETTLE = { set: 0.35, auction: 0.45, broken: 0.7, result: 0.5 };
  function settled() { return panel || !(stateT < (SETTLE[state] || 0)); }
  function onDown(px, py, pid) {
    unlockAudio();
    if (!musicOn) setMusic(true);
    if (paused || adBusy || state === 'boot' || !settled()) return;
    for (var i = btns.length - 1; i >= 0; i--) {
      var b = btns[i];
      if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) { b.fn(); return; }
    }
    if (panel) return;
    if (state === 'set') { setTap(extraNow()); return; }
    if (activePid !== null) return;                             // a second finger never ends or judges the cut
    if (state === 'cut') { activePid = pid; pressDown(); }
    else if (state === 'polish') { activePid = pid; rubX = px; rubY = py; }
  }
  function onMove(px, py, pid) {
    if (pid !== activePid || state !== 'polish') return;
    var d = Math.sqrt((px - rubX) * (px - rubX) + (py - rubY) * (py - rubY));
    rubX = px; rubY = py;
    polish(Math.min(0.08, d / (900 * q)));
  }
  function onUp(px, py, pid, cancelled) {
    if (pid !== activePid) return;
    activePid = null;
    if (state === 'cut') { if (cancelled) cancelPress(); else pressUp(extraNow()); }
  }
  function evPos(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  if (window.PointerEvent) {
    cv.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      var p = evPos(e); onDown(p[0], p[1], e.pointerId);
    }, { passive: false });
    cv.addEventListener('pointermove', function (e) { var p = evPos(e); onMove(p[0], p[1], e.pointerId); });
    cv.addEventListener('pointerup', function (e) { var p = evPos(e); onUp(p[0], p[1], e.pointerId, false); });
    cv.addEventListener('pointercancel', function (e) { var p = evPos(e); onUp(p[0], p[1], e.pointerId, true); });
  } else {
    cv.addEventListener('touchstart', function (e) {
      e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) { var t = e.changedTouches[i], p = evPos(t); onDown(p[0], p[1], t.identifier); }
    }, { passive: false });
    cv.addEventListener('touchmove', function (e) {
      e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) { var p = evPos(e.changedTouches[i]); onMove(p[0], p[1], e.changedTouches[i].identifier); }
    }, { passive: false });
    cv.addEventListener('touchend', function (e) { for (var i = 0; i < e.changedTouches.length; i++) { var p = evPos(e.changedTouches[i]); onUp(p[0], p[1], e.changedTouches[i].identifier, false); } });
    cv.addEventListener('touchcancel', function (e) { for (var i = 0; i < e.changedTouches.length; i++) { var p = evPos(e.changedTouches[i]); onUp(p[0], p[1], e.changedTouches[i].identifier, true); } });
    cv.addEventListener('mousedown', function (e) { if (e.button === 0) { var p = evPos(e); onDown(p[0], p[1], -1); } });
    window.addEventListener('mousemove', function (e) { var p = evPos(e); onMove(p[0], p[1], -1); });
    window.addEventListener('mouseup', function (e) { var p = evPos(e); onUp(p[0], p[1], -1, false); });
  }
  ['gesturestart', 'contextmenu', 'dblclick', 'selectstart', 'dragstart'].forEach(function (n) {
    document.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false });
  });
  window.addEventListener('blur', clearInput);
  function isAction(k) { return k === ' ' || k === 'Spacebar' || k === 'Enter'; }
  // The rows of the choosing screen: what can be chosen in each, and which field of "pick" it fills.
  function pickRows() {
    var rows = [], i, a;
    if (!pick) return rows;
    if (pick.mode === 2) { a = []; for (i = 0; i < save.sl; i++) a.push(i); rows.push({ key: 's', n: a }); rows.push({ key: 'm', n: [0, 1, 2, 3] }); }
    else { a = []; for (i = 0; i < save.dl; i++) a.push(i); rows.push({ key: 'd', n: a }); }
    a = []; for (i = 0; i < save.wt; i++) a.push(i);
    rows.push({ key: 'w', n: a });
    return rows;
  }
  function pickSet(key, v) { if (state === 'pick') { pick[key] = v; sfx.click(); } }
  window.addEventListener('keydown', function (e) {
    if (introOn) return;                    // keys do nothing while the intro covers the game
    var k = e.key || '', used = true, rows, r, cur;
    if (adBusy || paused || state === 'boot') return;
    if (k === 'Escape') { if (panel) closePanel(); else if (state === 'pick' || state === 'street') enterHub(); return; }      // never preventDefault on Esc
    unlockAudio();
    if (!musicOn) setMusic(true);
    if (e.repeat || !settled()) { if (isAction(k)) e.preventDefault(); return; }            // a held key never restarts the cut
    if (panel === 'guide') {
      if (k === 'ArrowRight' || isAction(k)) { if (!guideMove(1)) closePanel(); }
      else if (k === 'ArrowLeft') guideMove(-1);
      else if (k === 'h' || k === 'H') closePanel();
      else used = false;
    } else if (k === 'h' || k === 'H') { if (!askGuide()) used = false; }
    else if (panel === 'shop') {
      if (k >= '1' && k <= '7') shopAction(+k - 1);
      else if (k === 's' || k === 'S') closePanel();
      else used = false;
    } else if (panel === 'album') {
      if (k === 'a' || k === 'A') closePanel();
      else if ((k === 'n' || k === 'N') && albCount() >= NS * ND) newSeason();
      else used = false;
    } else if (state === 'pick') {
      rows = pickRows(); r = rows[Math.min(pick.row, rows.length - 1)]; cur = r.n.indexOf(pick[r.key]);
      if (k === 'ArrowDown') pick.row = Math.min(rows.length - 1, pick.row + 1);
      else if (k === 'ArrowUp') pick.row = Math.max(0, pick.row - 1);
      else if (k === 'ArrowRight') pickSet(r.key, r.n[Math.min(r.n.length - 1, cur + 1)]);
      else if (k === 'ArrowLeft') pickSet(r.key, r.n[Math.max(0, cur - 1)]);
      else if (isAction(k)) startPick();
      else used = false;
    } else if (state === 'pawn') {
      if (k >= '1' && k <= '3') pawnTest(+k - 1);
      else if (k === 'b' || k === 'B') pawnBuy();
      else if (k === 'r' || k === 'R') pawnRefuse();
      else if (isAction(k)) pawnLeave();
      else used = false;
    } else if (state === 'auction') {
      if (isAction(k)) acceptBid();
      else if (k === 'ArrowRight' || k === 'w' || k === 'W') nextBid();
      else used = false;
    } else if (isAction(k)) {
      if (state === 'cut') { if (activePid === null) { activePid = 'key'; keyHeld = true; pressDown(); } }
      else if (state === 'polish') keyHeld = true;
      else if (state === 'set') setTap(extraNow());
      else if (state === 'result') collect();
      else if (state === 'broken') leaveBroken();
      else if (state === 'hub') openJob(loc);
      else if (state === 'street') enterHub();
    } else if (state === 'street' && k >= '1' && k <= '3') enterLoc(+k - 1);
    else if (state === 'hub' && k >= '1' && k <= '3') { if (+k - 1 <= save.stage) { loc = +k - 1; fixJobs(); sfx.click(); } else openJob(+k - 1); }
    else if (state === 'hub' && (k === 'm' || k === 'M')) openStreet();
    else if ((state === 'hub' || state === 'street') && (k === 's' || k === 'S')) openPanel('shop');
    else if ((state === 'hub' || state === 'street') && (k === 'a' || k === 'A')) openPanel('album');
    else used = false;
    if (used && !e.ctrlKey && !e.metaKey && !e.altKey) e.preventDefault();
  });
  window.addEventListener('keyup', function (e) {
    if (!isAction(e.key || '')) return;
    keyHeld = false;
    if (activePid === 'key') { activePid = null; if (state === 'cut' && !paused && !adBusy) pressUp(extraNow()); else cancelPress(); }
  });
  function openPanel(p) { if (state !== 'hub' && state !== 'street') return; sfx.click(); panel = p; clearInput(); }
  function closePanel() { sfx.click(); panel = ''; }
  // The guide: six pages. It opens by itself the first time (the overview at the very start, the pawnshop page
  // with the first customer, the clients page with the first order) and from the "?" button any time after.
  var GUIDE_N = 6, guidePage = 0;
  function openGuide(p) { sfx.click(); panel = 'guide'; guidePage = Math.max(0, Math.min(GUIDE_N - 1, p | 0)); clearInput(); return true; }
  function guideMove(dir) { var n = guidePage + dir; if (n < 0 || n >= GUIDE_N) return false; guidePage = n; sfx.click(); return true; }
  function guideFor() {                      // the page that fits where the player is
    if (state === 'pawn') return 4;
    if (state === 'pick') return pick && pick.mode === 2 ? 5 : 3;
    if (state === 'hub') return [1, 4, 5][loc];
    return 0;
  }
  function askGuide() { if (panel || adBusy || !(state === 'hub' || state === 'street' || state === 'pawn' || state === 'pick')) return false; return openGuide(guideFor()); }
  function toggleMusic() { save.mus = save.mus ? 0 : 1; applyVolumes(); sfx.click(); saveNow(); }
  function toggleSfx() { save.sfx = save.sfx ? 0 : 1; applyVolumes(); sfx.click(); saveNow(); }

  /* ================= Pause / resume (driven only by the Playables SDK) ================= */
  function setPaused(p) {
    if (p === paused) return;
    paused = p;
    if (paused) {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      clearTimeout(adGuard);
      clearInput();                         // a hold that was interrupted is never judged
      syncAudioState();
      if (state !== 'boot') saveNow();
    } else {
      lastT = 0;
      clearInput();
      syncAudioState();
      armAdGuard();
      if (!rafId) rafId = requestAnimationFrame(frame);
    }
  }

  /* ================= Update ================= */
  function update(dt) {
    tGlobal += dt; frameWall = realtime ? performance.now() : 0;
    if (shake > 0) shake = Math.max(0, shake - dt * 40);
    if (flash > 0) flash = Math.max(0, flash - dt * 2.2);
    if (msgT > 0) msgT -= dt;
    var i, p;
    if (!adBusy) {                         // everything stands still while an ad request is open (and while the SDK has paused the game)
      stateT += dt;
      if (craft && craft.lastT > 0) craft.lastT -= dt;
      if (state === 'cut') {
        craft.clock += dt;
        if (press) {
          press.t += dt;
          if (craft.z.speed * press.t >= 1.02) { press = null; activePid = null; keyHeld = false; applyCut(1.3); }    // never released: ground too deep
        }
      } else if (state === 'polish') {
        if (keyHeld) polish(dt * 0.55);
      } else if (state === 'set') {
        craft.setPhase += dt * SET_SPEED;
      } else if (state === 'auction') {
        craft.bidT -= dt;
        if (craft.bidT <= 0) nextBid();                         // the bidder gives up: the next one bids, or the last bid is taken
      } else if (state === 'result') {
        coinShow = Math.min(1, coinShow + dt * 1.4);
      } else if (state === 'pawn' && !panel) {             // the customer waits while the guide is open
        if (pawn.run >= 0) { pawn.runT -= dt; if (pawn.runT <= 0) { pawn.tests[pawn.run] = 1; pawn.run = -1; sfx.stage(); } }
        if (!pawn.out) { pawn.pat -= dt; if (pawn.pat <= 0) { pawn.out = 'gone'; pawn.gain = 0; save.job[1] = null; stateT = 0; sfx.weak(); } }
        else if (stateT > 4) enterHub();
      } else if (state === 'hub' || state === 'street') {
        saveT += dt;
        if ((dirty && saveT > 15) || saveT > 60) saveNow();
      }
    }
    for (i = parts.length - 1; i >= 0; i--) {
      p = parts[i]; p.vy += 420 * q * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
      if (p.life <= 0) parts.splice(i, 1);
    }
    grindSound(state === 'cut' && !!press && !adBusy, press && craft ? markerPos(press.t) : 0);
    musicTick();
  }

  /* ================= Drawing helpers ================= */
  function rr(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }
  function circ(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); }
  function txt(s, x, y, size, fill, align, stroke, maxW) {
    s = String(s);
    ctx.font = '900 ' + Math.max(6, Math.round(size)) + 'px ' + FONT;
    if (maxW) {
      var m = ctx.measureText(s).width;
      if (m > maxW) { size = size * maxW / m; ctx.font = '900 ' + Math.max(6, Math.round(size)) + 'px ' + FONT; }
    }
    ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle';
    if (stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(2, size * 0.2); ctx.strokeStyle = stroke; ctx.strokeText(s, x, y); }
    ctx.fillStyle = fill; ctx.fillText(s, x, y);
  }
  function addBtn(x, y, w, h, fn) { btns.push({ x: x, y: y, w: w, h: h, fn: fn }); }
  function rnd(seed, n) { var x = Math.sin(seed * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); }
  function shade(hex, k) {          // k < 0 darker, k > 0 lighter
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, t = k < 0 ? 0 : 255, a = Math.abs(k);
    r = Math.round(r + (t - r) * a); g = Math.round(g + (t - g) * a); b = Math.round(b + (t - b) * a);
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  function pill(x, y, w, h, fill, edge) {
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; rr(x, y + 4 * q, w, h, Math.min(h / 2, 20 * q)); ctx.fill();
    ctx.fillStyle = fill; rr(x, y, w, h, Math.min(h / 2, 20 * q)); ctx.fill();
    ctx.strokeStyle = edge || INK; ctx.lineWidth = 3 * q; ctx.stroke();
  }
  function drawAdBadge(x, y, s) {                 // marks everything that starts a rewarded ad
    ctx.fillStyle = '#ffffff'; rr(x, y, 38 * s, 28 * s, 7 * s); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * s; ctx.stroke();
    ctx.fillStyle = '#e2483c';
    ctx.beginPath(); ctx.moveTo(x + 14 * s, y + 7 * s); ctx.lineTo(x + 27 * s, y + 14 * s); ctx.lineTo(x + 14 * s, y + 21 * s); ctx.closePath(); ctx.fill();
  }

  function drawToggle(x, y, s, kind, on, fn) {
    pill(x, y, s, s, on ? '#ffffff' : '#b9b3c4', INK);
    ctx.save(); ctx.translate(x + s / 2, y + s / 2); ctx.scale(s / 50, s / 50);
    ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    if (kind === 0) {
      ctx.beginPath(); ctx.ellipse(-6, 9, 6.5, 5, -0.3, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(9, 6, 6.5, 5, -0.3, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-0.5, 9); ctx.lineTo(-0.5, -11); ctx.lineTo(14.5, -14); ctx.lineTo(14.5, 6); ctx.stroke();
    } else {
      for (var k = 0; k < 8; k++) { var a = k * TAU / 8; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 7, Math.sin(a) * 7); ctx.lineTo(Math.cos(a) * 14, Math.sin(a) * 14); ctx.stroke(); }
      circ(0, 0, 3.6); ctx.fill();
    }
    if (!on) { ctx.strokeStyle = '#e2483c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-15, 15); ctx.lineTo(15, -15); ctx.stroke(); }
    ctx.restore();
    addBtn(x - 3 * q, y - 3 * q, s + 6 * q, s + 6 * q, fn);
  }
  function mix(a, b, k) {                  // blend two #rrggbb colours; the result is hex again, so blends can be nested
    var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
    var r = Math.round((x >> 16) + ((y >> 16) - (x >> 16)) * k), g = Math.round(((x >> 8) & 255) + (((y >> 8) & 255) - ((x >> 8) & 255)) * k), bl = Math.round((x & 255) + ((y & 255) - (x & 255)) * k);
    return '#' + (16777216 + (r << 16) + (g << 8) + bl).toString(16).slice(1);
  }
  function drawCoin(x, y, r) {
    ctx.fillStyle = '#a87a14'; circ(x, y + r * 0.1, r); ctx.fill();
    ctx.fillStyle = '#ffd23c'; circ(x, y, r); ctx.fill();
    ctx.fillStyle = '#fff0a0'; circ(x - r * 0.25, y - r * 0.28, r * 0.4); ctx.fill();
  }
  function coinText(n, x, y, size, color, maxW) {     // coin + number, centred on x
    var s = typeof n === 'string' ? n : fmt(n);
    ctx.font = '900 ' + Math.round(size) + 'px ' + FONT;
    var w = Math.min(maxW || 1e9, ctx.measureText(s).width), left = x - (w + size * 1.1) / 2;
    drawCoin(left + size * 0.45, y, size * 0.45);
    txt(s, left + size * 1.1 + w / 2, y + 1, size, color, 'center', color === INK ? null : INK, maxW);
  }
  function star4(x, y, r, a) {             // a four-pointed glint
    ctx.beginPath();
    for (var i = 0; i < 8; i++) { var rr2 = i % 2 ? r * 0.28 : r, an = a + i * TAU / 8; ctx.lineTo(x + Math.cos(an) * rr2, y + Math.sin(an) * rr2); }
    ctx.closePath(); ctx.fill();
  }
  function pips(x, y, n, s, on) {          // hardness: one, two or three dots (the same on stones and on wheels)
    for (var i = 0; i < 3; i++) {
      ctx.fillStyle = i < n ? (on || '#ff8a3c') : 'rgba(0,0,0,0.25)'; circ(x + (i - 1) * s * 2.6, y, s); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1, s * 0.35); ctx.stroke();
    }
  }

  /* ================= Gems ================= */
  /* ================= 3D: a small WebGL renderer for the town and the stone ================= */
  // Everything 3D is drawn on an off-screen WebGL canvas and copied into the game's 2D canvas, under the 2D text and
  // buttons, so input, layout and the rest of the game stay as they were. Without WebGL (or after a lost context)
  // the flat drawings are used instead.
  var G3 = { gl: null, cv: null, tried: false, loc: null, dyn: null, town: null, townKey: '' };
  var G3_VS = 'attribute vec3 aP;attribute vec3 aN;attribute vec3 aC;attribute vec2 aM;uniform mat4 uMVP;uniform mat4 uM;' +
    'varying vec3 vN;varying vec3 vW;varying vec3 vC;varying vec2 vM;' +
    'void main(){vec4 w=uM*vec4(aP,1.);vW=w.xyz;vN=(uM*vec4(aN,0.)).xyz;vC=aC;vM=aM;gl_Position=uMVP*vec4(aP,1.);}';
  var G3_FS = 'precision mediump float;uniform vec3 uEye;uniform vec3 uL1;uniform vec3 uL2;uniform vec3 uAmb;uniform vec3 uK;' +
    'varying vec3 vN;varying vec3 vW;varying vec3 vC;varying vec2 vM;' +
    'void main(){vec3 n=normalize(vN);vec3 v=normalize(uEye-vW);if(dot(n,v)<0.)n=-n;' +
    'float d1=max(dot(n,uL1),0.),d2=max(dot(n,uL2),0.);vec3 c=vC*(uAmb+d1*uK.x+d2*uK.y);' +
    'vec3 h=normalize(uL1+v);float s=pow(max(dot(n,h),0.),70.)*vM.x*1.7*uK.z;' +
    'vec3 r=reflect(-v,n);float e=pow(max(r.y,0.),9.)*0.22*vM.x*uK.z;float rim=pow(1.-max(dot(n,v),0.),3.)*0.25*vM.x*uK.z;' +
    'c+=vec3(s+e+rim)+vC*vM.y;gl_FragColor=vec4(min(c,vec3(1.)),1.);}';
  function g3init() {
    if (G3.tried) return !!G3.gl;
    G3.tried = true;
    try {
      var cv = document.createElement('canvas'); cv.width = 4; cv.height = 4;
      var gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
      if (!gl) return false;
      function sh(t, src) { var o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error('shader'); return o; }
      var p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, G3_VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, G3_FS));
      gl.bindAttribLocation(p, 0, 'aP'); gl.bindAttribLocation(p, 1, 'aN'); gl.bindAttribLocation(p, 2, 'aC'); gl.bindAttribLocation(p, 3, 'aM');
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link');
      gl.useProgram(p);
      G3.loc = {}; ['uMVP', 'uM', 'uEye', 'uL1', 'uL2', 'uAmb', 'uK'].forEach(function (k) { G3.loc[k] = gl.getUniformLocation(p, k); });
      G3.dyn = gl.createBuffer(); G3.town = gl.createBuffer();
      for (var a = 0; a < 4; a++) gl.enableVertexAttribArray(a);
      gl.enable(gl.DEPTH_TEST);
      cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); G3.gl = null; });    // from then on: the flat drawings
      G3.gl = gl; G3.cv = cv;
    } catch (e) { G3.gl = null; }
    return !!G3.gl;
  }
  // column-major 4x4 matrices
  function m4mul(a, b) { var o = new Float32Array(16), i, j, k; for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) { var s = 0; for (k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
  function m4persp(fy, asp, n, f) { var t = 1 / Math.tan(fy / 2), o = new Float32Array(16); o[0] = t / asp; o[5] = t; o[10] = (f + n) / (n - f); o[11] = -1; o[14] = 2 * f * n / (n - f); return o; }
  function m4look(e, c, u) {
    var z = v3n([e[0] - c[0], e[1] - c[1], e[2] - c[2]]), x = v3n(v3x(u, z)), y = v3x(z, x);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -v3d(x, e), -v3d(y, e), -v3d(z, e), 1]);
  }
  function m4rotY(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); }
  function m4rotX(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); }
  var M4I = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  function m4pt(m, p) { var x = p[0], y = p[1], z = p[2], w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w, (m[1] * x + m[5] * y + m[9] * z + m[13]) / w, w]; }
  function v3n(a) { var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function v3x(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function v3d(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function hx3(c) { return [parseInt(c.substr(1, 2), 16) / 255, parseInt(c.substr(3, 2), 16) / 255, parseInt(c.substr(5, 2), 16) / 255]; }
  // a growing list of triangles: position, normal, colour, shine (specular) and glow (emissive) per corner
  function Mesh3() { this.a = []; }
  Mesh3.prototype.tri = function (p0, p1, p2, c, s, e) {
    var n = v3n(v3x([p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], [p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]])), a = this.a;
    [p0, p1, p2].forEach(function (p) { a.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], s || 0, e || 0); });
  };
  Mesh3.prototype.quad = function (p0, p1, p2, p3, c, s, e) { this.tri(p0, p1, p2, c, s, e); this.tri(p0, p2, p3, c, s, e); };
  Mesh3.prototype.box = function (x0, y0, z0, x1, y1, z1, c, s, e) {
    var q = this, cs = [c, c, c, c, c, c];
    if (c.length === 6) cs = c;                        // [front, back, left, right, top, bottom]
    q.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], cs[0], s, e);
    q.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], cs[1], s, e);
    q.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], cs[2], s, e);
    q.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], cs[3], s, e);
    q.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], cs[4], s, e);
    q.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], cs[5], s, e);
  };
  Mesh3.prototype.cone = function (x, y, z, r, h, n, c, s, e) {
    for (var i = 0; i < n; i++) {
      var a0 = i * TAU / n, a1 = (i + 1) * TAU / n;
      this.tri([x + Math.cos(a0) * r, y, z + Math.sin(a0) * r], [x + Math.cos(a1) * r, y, z + Math.sin(a1) * r], [x, y + h, z], c, s, e);
    }
  };
  Mesh3.prototype.octa = function (x, y, z, rx, ry, c, s, e) {
    var P = [[x + rx, y, z], [x, y, z + rx], [x - rx, y, z], [x, y, z - rx]], T = [x, y + ry, z], B = [x, y - ry, z];
    for (var i = 0; i < 4; i++) { this.tri(P[i], P[(i + 1) % 4], T, c, s, e); this.tri(P[(i + 1) % 4], P[i], B, c, s, e); }
  };
  // draws a mesh into the off-screen canvas (size cw x ch) and returns that canvas
  function g3render(data, buf, upload, cw, ch, mvp, model, eye, l1, amb, k, keep) {    // keep: draw over the last pass (same size)
    var gl = G3.gl, L = G3.loc;
    if (!keep) {
      if (G3.cv.width !== cw || G3.cv.height !== ch) { G3.cv.width = cw; G3.cv.height = ch; }
      gl.viewport(0, 0, cw, ch); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    if (upload) { gl.bufferData(gl.ARRAY_BUFFER, data, buf === G3.dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); buf.__n = data.length / 11; }
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 44, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 44, 12);
    gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 44, 24); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 44, 36);
    gl.uniformMatrix4fv(L.uMVP, false, mvp); gl.uniformMatrix4fv(L.uM, false, model);
    gl.uniform3fv(L.uEye, eye); gl.uniform3fv(L.uL1, l1); gl.uniform3fv(L.uL2, v3n([-l1[0], 0.35, -l1[2] * 0.5 + 0.6]));
    gl.uniform3fv(L.uAmb, amb); gl.uniform3fv(L.uK, k);
    gl.drawArrays(gl.TRIANGLES, 0, buf.__n || 0);
    return G3.cv;
  }

  /* ---------- the stone in 3D: the same facets the game cuts, lifted into a crown over a pavilion ---------- */
  // Uncut facets are dull, bumpy chunks (a raised point in the middle); a cut facet sinks flat and shines.
  function gemMesh3(cr, cur, shine) {
    var st = STONES[cr.s], F = cr.facets, m = new Mesh3(), i, k, done = 0;
    var n0 = st.rings[0], n1 = st.rings[1] || 0, rT = n1 ? 0.36 : 0.48, rM = n1 ? 0.7 : 1;
    for (i = 0; i < F.length; i++) if (F[i].done) done++;
    var prog = done / F.length, cc = hx3(st.c), dd = hx3(st.d), rough = hx3(mix(st.d, '#8f7d68', 0.72)), rough2 = hx3(mix(st.d, '#75654f', 0.72));
    function un(x, y) { var sp = st.shape; if (sp === 'oval') return [x / 1.18, y / 0.86]; if (sp === 'rect') return [x / 1.22, y / 0.84]; if (sp === 'pear') { var yy = y / 1.06; return [x / ((1 + 0.3 * yy) * 0.98), yy]; } return [x, y]; }
    function hg(l) { if (l <= rT + 1e-4) return 0.6; if (n1) { if (l <= rM + 1e-4) return 0.6 - (l - rT) / (rM - rT) * 0.3; return 0.3 - (l - rM) / (1 - rM) * 0.27; } return 0.6 - (l - rT) / (1 - rT) * 0.57; }
    function jit(x, z) { var h = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return (h - Math.floor(h)) - 0.5; }
    function V(p) { var u = un(p[0], p[1]), l = Math.sqrt(u[0] * u[0] + u[1] * u[1]), j = jit(p[0], p[1]) * 0.07 * (1 - prog); return [p[0] * (1 + j), hg(l) + j * 0.6, p[1] * (1 + j)]; }
    function lerp3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
    for (i = 0; i < F.length; i++) {
      var f = F[i];
      f._a = f.done ? Math.min(1, (f._a || 0) + 0.12) : 0;
      var P = f.pts.map(V), c3 = [0, 0, 0];
      P.forEach(function (p) { c3[0] += p[0] / P.length; c3[1] += p[1] / P.length; c3[2] += p[2] / P.length; });
      var nn = v3n(v3x([P[1][0] - P[0][0], P[1][1] - P[0][1], P[1][2] - P[0][2]], [P[2][0] - P[0][0], P[2][1] - P[0][1], P[2][2] - P[0][2]]));
      if (v3d(nn, [c3[0], c3[1] + 0.3, c3[2]]) < 0) nn = [-nn[0], -nn[1], -nn[2]];
      var bump = (1 - f._a) * (0.13 + 0.05 * jit(i, 3)), apex = [c3[0] + nn[0] * bump, c3[1] + nn[1] * bump, c3[2] + nn[2] * bump];
      f._c3 = apex; f._n3 = nn;
      var cut = f.rating === 'crack' ? lerp3(cc, [0.3, 0.2, 0.22], 0.55) : (f.loss > 0.02 ? lerp3(cc, [0.45, 0.43, 0.42], Math.min(0.6, f.loss * 0.9)) : lerp3(cc, [1, 1, 1], 0.12));
      var col = lerp3(i % 2 ? rough : rough2, cut, f._a), sp = f._a * (f.rating === 'perfect' ? 0.9 : f.rating === 'good' ? 0.55 : 0.3) + shine * 0.3 * f._a, em = 0;
      if (i === cur) { var pu = 0.5 + 0.5 * Math.sin(tGlobal * 7); col = lerp3(col, [1, 1, 0.9], 0.25 + 0.15 * pu); em = 0.18 + 0.15 * pu; }
      for (k = 0; k < P.length; k++) m.tri(apex, P[k], P[(k + 1) % P.length], col, sp, em);
    }
    // the girdle and the pavilion underneath, rough until the whole stone is cut, then polished by the cloth
    var gN = Math.max(n0, n1) * 2, rot = st.rot, G = [], Gb = [], Mi = [], pc = lerp3(rough2, lerp3(cc, dd, 0.45), prog), psp = prog * 0.45 + shine * 0.35;
    for (k = 0; k < gN; k++) {
      var a = rot + k * TAU / gN, sx = shapeXY(st.shape, Math.cos(a), Math.sin(a)), j2 = jit(sx[0] * 3, sx[1] * 3) * 0.08 * (1 - prog);
      G.push([sx[0] * (1 + j2), 0.03, sx[1] * (1 + j2)]); Gb.push([sx[0] * (1 + j2), -0.06, sx[1] * (1 + j2)]);
      Mi.push([sx[0] * 0.52, -0.5 + j2, sx[1] * 0.52]);
    }
    var cul = [0, -1.0, 0];
    for (k = 0; k < gN; k++) {
      var k1 = (k + 1) % gN;
      m.quad(G[k], G[k1], Gb[k1], Gb[k], lerp3(pc, [1, 1, 1], 0.1), psp, 0);
      m.quad(Gb[k], Gb[k1], Mi[k1], Mi[k], pc, psp, 0);
      m.tri(Mi[k], Mi[k1], cul, lerp3(pc, dd, 0.3), psp, 0);
    }
    return m;
  }
  // Draws the stone at (x, y) with radius r (the size of the flat drawing). Returns false when 3D is not available.
  function gem3d(cr, x, y, r, o) {
    if (!g3init()) return false;
    o = o || {};
    var st = STONES[cr.s], shine = o.shine || 0, dpr = Math.min(2, window.devicePixelRatio || 1), size = Math.min(1024, Math.ceil(2.8 * r * dpr));
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(x + r * 0.06, y + r * 1.12, r * 0.95, r * 0.17, 0, 0, TAU); ctx.fill();
    var halo = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 1.7);
    halo.addColorStop(0, st.c); halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.18 + 0.14 * shine; ctx.fillStyle = halo; circ(x, y, r * 1.7); ctx.fill(); ctx.globalAlpha = 1;
    var mesh = gemMesh3(cr, o.cur, shine), data = new Float32Array(mesh.a);
    var spin = tGlobal * 0.45, model = m4mul(m4rotX(0.1 * Math.sin(tGlobal * 0.7)), m4rotY(spin));
    var eye = [0, 2.3, 6.0], proj = m4persp(0.5, 1, 0.5, 30), view = m4look(eye, [0, -0.12, 0], [0, 1, 0]), vp = m4mul(proj, view), mvp = m4mul(vp, model);
    var img = g3render(data, G3.dyn, true, size, size, mvp, model, eye, v3n([-0.5, 0.9, 0.6]), [0.3, 0.3, 0.34], [0.62, 0.28, 1]);
    ctx.drawImage(img, x - 1.4 * r, y - 1.4 * r, 2.8 * r, 2.8 * r);
    // a clean facet catches the light now and then: a glint at its centre, where it is on screen now
    var F = cr.facets;
    for (var i = 0; i < F.length; i++) {
      var f = F[i]; if (!f.done || f.rating !== 'perfect') continue;
      var tw = Math.sin(tGlobal * 2.4 + i * 1.9), lim = 0.86 - shine * 0.12;
      if (tw < lim || !f._c3) continue;
      var wn = m4pt(model, f._n3); if (v3d([wn[0], wn[1], wn[2]], v3n([0, 2.3, 6])) < 0.2) continue;       // only facets turned towards the viewer
      var pp = m4pt(mvp, f._c3);
      ctx.fillStyle = 'rgba(255,255,255,' + Math.min(0.95, (tw - lim) / (1 - lim) * 1.2).toFixed(3) + ')';
      star4(x + pp[0] * 1.4 * r, y - pp[1] * 1.4 * r, r * 0.09, tGlobal + i);
    }
    return true;
  }

  /* ---------- the town in 3D: home, pawnshop and jeweller's shop as a small night-time model ---------- */
  var T3 = { fly: null, fitKey: '', D: 20, ty: 2.4, layout: null };
  function townLayout() {
    var asp = W / Math.max(1, H), a = Math.max(0, Math.min(1, (asp - 0.62) / 0.9));
    var sx = 3.25 + a * 4.6, fz = 3.4 * (1 - a), bz = -3.6 * (1 - a);
    return [{ k: 0, x: -sx, z: fz, w: 4.4, d: 3.8, h: 3.3 }, { k: 1, x: 0, z: bz, w: 4.8, d: 3.8, h: 5.4 }, { k: 2, x: sx, z: fz, w: 5, d: 3.8, h: 4.4 }];
  }
  function townMesh(lay) {
    var m = new Mesh3(), i, j, own, b;
    var dark = function (c, k) { return hx3(mix(c, '#1a1830', k)); };
    m.quad([-60, 0, -40], [60, 0, -40], [60, 0, 40], [-60, 0, 40], hx3('#22304a'), 0, 0);                  // the ground
    var front = Math.max(lay[0].z, lay[2].z) + 2.6;
    m.box(-60, 0, front - 0.6, 60, 0.12, front + 1.4, hx3('#56607a'));                                         // pavement
    m.box(-60, 0, front + 1.4, 60, 0.04, front + 7, hx3('#343c4e'));                                          // road
    for (i = -12; i <= 12; i++) m.box(i * 4.4 - 1, 0.05, front + 4.1, i * 4.4 + 1, 0.07, front + 4.35, hx3('#c8ccd6'), 0, 0.2);
    for (i = 0; i < 22; i++) { var hh = 2.5 + rnd(i, 1) * 4.5, xx = -55 + i * 5.2, zz = -26 - rnd(i, 2) * 8; m.box(xx, 0, zz - 3, xx + 4.4, hh, zz, dark('#2b2650', 0.35), 0, 0); if (rnd(i, 4) > 0.45) m.box(xx + 1, hh * 0.55, zz + 0.02, xx + 1.8, hh * 0.55 + 0.7, zz + 0.08, hx3('#ffe39a'), 0, 0.35); }   // the town far behind
    for (i = 0; i < 3; i++) {
      b = lay[i]; own = b.k <= save.stage;
      var x0 = b.x - b.w / 2, x1 = b.x + b.w / 2, z0 = b.z - b.d / 2, z1 = b.z + b.d / 2, fz2 = z1 + 0.03;
      var wall = ['#c9a27a', '#b0604a', '#eef3f0'][b.k], trim = ['#8a5e3e', '#7a3a2c', '#1f8a6a'][b.k], lit = own ? hx3('#ffd77a') : hx3('#2a3142'), le = own ? 0.5 : 0;
      var wc = own ? hx3(wall) : dark(wall, 0.55), tc = own ? hx3(trim) : dark(trim, 0.55);
      m.quad([x0 - 0.3, 0.01, z0 - 0.3], [x1 + 0.6, 0.01, z0 - 0.3], [x1 + 0.6, 0.01, z1 + 0.5], [x0 - 0.3, 0.01, z1 + 0.5], hx3('#151a2c'), 0, 0);   // shadow
      m.box(x0, 0, z0, x1, b.h, z1, wc);
      if (b.k === 0) {                                // home: a gable roof and a chimney
        var ry = b.h + 1.7;
        m.quad([x0 - 0.35, b.h, z1 + 0.35], [x1 + 0.35, b.h, z1 + 0.35], [x1 + 0.35, ry, b.z], [x0 - 0.35, ry, b.z], tc);
        m.quad([x1 + 0.35, b.h, z0 - 0.35], [x0 - 0.35, b.h, z0 - 0.35], [x0 - 0.35, ry, b.z], [x1 + 0.35, ry, b.z], tc);
        m.tri([x0, b.h, z1], [x0, b.h, z0], [x0, ry - 0.1, b.z], wc); m.tri([x1, b.h, z0], [x1, b.h, z1], [x1, ry - 0.1, b.z], wc);
        m.box(x1 - 1.3, b.h + 0.5, b.z - 0.9, x1 - 0.7, ry + 0.4, b.z - 0.3, tc);
        m.box(b.x - 0.55, 0, fz2, b.x + 0.55, 1.9, fz2 + 0.06, hx3('#7a3a2c'));
        m.box(b.x + 0.25, 0.9, fz2 + 0.06, b.x + 0.4, 1.05, fz2 + 0.12, hx3('#e8c24a'), 1, 0.3);
        for (j = -1; j <= 1; j += 2) m.box(b.x + j * 1.35 - 0.55, 1.9, fz2, b.x + j * 1.35 + 0.55, 2.9, fz2 + 0.05, lit, 0.3, le);
      } else {                                         // shops: a cornice, upper windows, a lit shop window, an awning, a sign
        m.box(x0 - 0.25, b.h, z0 - 0.25, x1 + 0.25, b.h + 0.45, z1 + 0.25, tc);
        for (j = -1; j <= 1; j += 2) m.box(b.x + j * 1.2 - 0.6, b.h - 1.8, fz2, b.x + j * 1.2 + 0.6, b.h - 0.6, fz2 + 0.05, lit, 0.3, le);
        m.box(x0 + 0.4, 0, fz2, x0 + 1.5, 2.1, fz2 + 0.06, tc);                                                   // door
        m.box(x0 + 1.9, 0.5, fz2, x1 - 0.4, 2.0, fz2 + 0.05, own ? hx3(b.k === 2 ? '#bfe9ff' : '#ffd99a') : hx3('#2a3142'), 0.5, own ? 0.7 : 0);
        var aw = own ? hx3(b.k === 1 ? '#e2483c' : '#1f8a6a') : dark(b.k === 1 ? '#e2483c' : '#1f8a6a', 0.55);
        m.quad([x0 - 0.1, 2.5, fz2], [x1 + 0.1, 2.5, fz2], [x1 + 0.2, 2.05, fz2 + 1.1], [x0 - 0.2, 2.05, fz2 + 1.1], aw);
        m.box(b.x - 1.4, 2.75, fz2, b.x + 1.4, 3.5, fz2 + 0.12, hx3('#2a2238'));
        if (b.k === 1) for (j = -1; j <= 1; j++) m.octa(b.x + j * 0.55, 3.12 + (j ? 0 : -0.1), fz2 + 0.22, 0.2, 0.22, hx3('#e8c24a'), 1, own ? 0.35 : 0);
        else m.octa(b.x, 3.12, fz2 + 0.25, 0.32, 0.3, hx3('#9fe6ff'), 1, own ? 0.6 : 0);
      }
    }
    var trees = [[-14, -3], [-11.5, 2.5], [12, -2.5], [14.5, 2], [-5.6, -7], [6, -7.5], [0, -9.5], [-17, 6], [17.5, 6.5]];
    for (i = 0; i < trees.length; i++) {
      var tx = trees[i][0] * (0.55 + 0.45 * Math.min(1, W / H)), tz = trees[i][1];
      m.box(tx - 0.18, 0, tz - 0.18, tx + 0.18, 1.1, tz + 0.18, hx3('#5a3a26'));
      m.cone(tx, 0.9, tz, 1.2, 2.2, 7, hx3('#2f6a4a')); m.cone(tx, 2.1, tz, 0.9, 1.7, 7, hx3('#3f8a5a'));
    }
    var lamps = [-9.5, 9.5, -3.4 * Math.min(1, W / H) - 1.6, 3.4 * Math.min(1, W / H) + 1.6];
    for (i = 0; i < lamps.length; i++) {
      m.box(lamps[i] - 0.08, 0, front + 0.6, lamps[i] + 0.08, 3.4, front + 0.76, hx3('#2a2238'));
      m.box(lamps[i] - 0.25, 3.4, front + 0.43, lamps[i] + 0.25, 3.8, front + 0.93, hx3('#ffe9a0'), 0.4, 1);
    }
    return m;
  }
  function townCam(lay) {
    var fly = T3.fly, asp = W / Math.max(1, H), pitch = asp < 1 ? 0.5 : 0.36, yaw = 0.12;          // a still camera: the town is drawn once and kept
    var key = W + 'x' + H;
    if (T3.fitKey !== key) {                          // pull the camera back until the three buildings fit on screen
      T3.fitKey = key; T3.D = 18;
      for (var it = 0; it < 10; it++) {
        var c = townView(lay, 0, pitch, T3.D, null), mx = 0, my0 = 9, my1 = -9;
        lay.forEach(function (b) { [[b.x - b.w / 2, 0, b.z + b.d / 2], [b.x + b.w / 2, 0, b.z + b.d / 2], [b.x - b.w / 2, b.h + 1.8, b.z - b.d / 2], [b.x + b.w / 2, b.h + 1.8, b.z - b.d / 2], [b.x, b.h + 1.8, b.z]].forEach(function (p) { var s = m4pt(c.vp, p); mx = Math.max(mx, Math.abs(s[0])); my0 = Math.min(my0, s[1]); my1 = Math.max(my1, s[1]); }); });
        T3.D *= Math.max(mx / 0.84, (my1 - my0) / (asp < 1 ? 0.9 : 1.15));
      }
    }
    return townView(lay, yaw, pitch, T3.D, fly);
  }
  function townView(lay, yaw, pitch, D, fly) {
    var cz = (lay[0].z + lay[1].z) / 2, tgt = [0, 2.6, cz], eye = [Math.sin(yaw) * D * Math.cos(pitch), 2.6 + D * Math.sin(pitch), cz + Math.cos(yaw) * D * Math.cos(pitch)];
    if (fly) {                                        // flying in to a building's door
      var b = lay[fly.i], k = Math.min(1, (tGlobal - fly.t0) / 0.6), e = k * k * (3 - 2 * k);
      var te = [b.x, 2.1, b.z + b.d / 2 + 5.2], tt = [b.x, 1.6, b.z + b.d / 2];
      for (var j = 0; j < 3; j++) { eye[j] += (te[j] - eye[j]) * e; tgt[j] += (tt[j] - tgt[j]) * e; }
    }
    var asp = W / Math.max(1, H), proj = m4persp(asp < 1 ? 0.62 : 0.5, asp, 0.5, 200), view = m4look(eye, tgt, [0, 1, 0]);
    return { vp: m4mul(proj, view), eye: eye };
  }
  function scr(vp, p) { var s = m4pt(vp, p); return [(s[0] * 0.5 + 0.5) * W, (0.5 - s[1] * 0.5) * H, s[2]]; }
  // The street screen in 3D. Returns false when 3D is not available (the flat street is drawn instead).
  function town3d() {
    if (!g3init()) return false;
    var i, lay = townLayout(), names = [L.s0, L.s1, L.s2];
    var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141a3a'); g.addColorStop(0.55, '#3a2a5e'); g.addColorStop(1, '#8a4a5a');   // the sky
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,0.8)'; for (i = 0; i < 50; i++) ctx.fillRect(rnd(i, 1) * W, rnd(i, 2) * H * 0.45, 2 * q, 2 * q);
    ctx.fillStyle = '#fff3b0'; circ(W * 0.82, H * 0.12, 20 * q); ctx.fill();
    var key = lay.map(function (b) { return b.x.toFixed(2) + ',' + b.z.toFixed(2); }).join(';') + '|' + save.stage + '|' + (W / H).toFixed(2);
    var upload = G3.townKey !== key, data = null;
    if (upload) { data = new Float32Array(townMesh(lay).a); G3.townN = data.length; G3.townKey = key; }
    var cam = townCam(lay), dpr = Math.min(1.25, window.devicePixelRatio || 1);       // a soft scene: no need for full pixel density
    var tw = Math.max(4, Math.round(W * dpr)), th = Math.max(4, Math.round(H * dpr)), ikey = key + '|' + tw + 'x' + th;
    if (T3.fly || upload || T3.imgKey !== ikey || !T3.img) {               // drawn again only while flying in or when something changed
      g3render(data, G3.town, upload, tw, th, cam.vp, M4I, cam.eye, v3n([-0.45, 0.8, 0.55]), [0.36, 0.38, 0.55], [0.7, 0.18, 0.4]);
      if (!T3.fly) { var tc = T3.img || document.createElement('canvas'); tc.width = tw; tc.height = th; tc.getContext('2d').drawImage(G3.cv, 0, 0); T3.img = tc; T3.imgKey = ikey; }
      ctx.drawImage(G3.cv, 0, 0, W, H);
    } else ctx.drawImage(T3.img, 0, 0, W, H);
    if (T3.fly) {                                      // the fly-in is over: walk in
      if (tGlobal - T3.fly.t0 >= 0.6) { var fk = T3.fly.i; T3.fly = null; enterLoc(fk); return true; }
      ctx.fillStyle = 'rgba(8,6,18,' + (0.85 * Math.max(0, (tGlobal - T3.fly.t0 - 0.28) / 0.32)).toFixed(3) + ')'; ctx.fillRect(0, 0, W, H);
      return true;
    }
    // names, price tags, the "someone waits" badge and the tap areas, back to front so the front ones win a tap
    var order = [0, 1, 2].sort(function (a, b) { return lay[a].z - lay[b].z; });
    for (var oi = 0; oi < 3; oi++) {
      i = order[oi];
      var b = lay[i], own = i <= save.stage, next = i === save.stage + 1, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      [[b.x - b.w / 2, 0, b.z + b.d / 2], [b.x + b.w / 2, 0, b.z + b.d / 2], [b.x - b.w / 2, b.h + 1.6, b.z], [b.x + b.w / 2, b.h + 1.6, b.z], [b.x - b.w / 2, b.h, b.z + b.d / 2], [b.x + b.w / 2, b.h, b.z + b.d / 2]].forEach(function (p) {
        var s = scr(cam.vp, p); x0 = Math.min(x0, s[0]); y0 = Math.min(y0, s[1]); x1 = Math.max(x1, s[0]); y1 = Math.max(y1, s[1]);
      });
      var lab = scr(cam.vp, [b.x, b.h + (b.k === 0 ? 2.5 : 1.1), b.z]);
      txt(names[i], lab[0], lab[1] - 10 * q, 14 * q, own ? '#ffffff' : '#c9c4d6', 'center', INK, (x1 - x0) + 30 * q);
      if (!own) {
        var tag = scr(cam.vp, [b.x, b.h * 0.55, b.z + b.d / 2 + 0.3]), can = next && save.coins >= STAGE_COST[i], pw = Math.min(110 * q, (x1 - x0) * 1.1), ph = 56 * q;
        ctx.fillStyle = can ? '#fff3b0' : '#d9d4e4'; rr(tag[0] - pw / 2, tag[1] - ph / 2, pw, ph, 8 * q); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; ctx.stroke();
        lockIcon(tag[0], tag[1] - 8 * q, 13 * q);
        coinText(STAGE_COST[i], tag[0], tag[1] + 14 * q, 14 * q, INK, pw - 16 * q);
      } else if (save.job[i] && !panel) {
        var bd = scr(cam.vp, [b.x + b.w * 0.42, b.h + (b.k === 0 ? 1.2 : 0.4), b.z + b.d / 2]);
        ctx.fillStyle = '#e2483c'; circ(bd[0], bd[1] - Math.abs(Math.sin(tGlobal * 4)) * 5 * q, 12 * q); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; ctx.stroke();
        txt('!', bd[0], bd[1] + 1 - Math.abs(Math.sin(tGlobal * 4)) * 5 * q, 16 * q, '#ffffff', 'center');
      }
      T3.rects = T3.rects || []; T3.rects[i] = [x0, y0, x1 - x0, y1 - y0];
      (function (k, own2) { addBtn(x0, y0, x1 - x0, y1 - y0 + 30 * q, function () {
        if (state !== 'street' || panel || T3.fly) return;
        if (own2) { sfx.click(); T3.fly = { i: k, t0: tGlobal }; } else enterLoc(k);
      }); })(i, own);
    }
    vignette();
    return true;
  }
  /* ---------- more shapes: rings of metal, small cut stones, beads; meshes copied in with a transform ---------- */
  function v3add(a, b, k) { return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; }
  Mesh3.prototype.torus = function (c, u, v, R, r, nu, nv, col, s, e, a0, a1) {    // a ring in the plane of u and v (unit vectors), from angle a0 to a1
    var w = v3n(v3x(u, v)), i, j, P = [];
    a0 = a0 || 0; a1 = a1 == null ? TAU : a1;
    for (i = 0; i <= nu; i++) {
      var a = a0 + (a1 - a0) * i / nu, ca = Math.cos(a), sa = Math.sin(a), row = [];
      for (j = 0; j <= nv; j++) {
        var b = j * TAU / nv, k = R + r * Math.cos(b);
        row.push(v3add(v3add(v3add(c, u, ca * k), v, sa * k), w, r * Math.sin(b)));
      }
      P.push(row);
    }
    for (i = 0; i < nu; i++) for (j = 0; j < nv; j++) this.quad(P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1], col, s, e);
  };
  Mesh3.prototype.gemS = function (c, w, r, s, e) {        // a small brilliant: girdle across w, the table pointing along w
    var st = STONES[s], cc = hx3(st.c), dd = hx3(st.d), u = v3n(Math.abs(w[1]) > 0.9 ? v3x(w, [1, 0, 0]) : v3x(w, [0, 1, 0])), v = v3x(w, u), n = 8, i, G = [], T = [];
    for (i = 0; i < n; i++) {
      var a = i * TAU / n + 0.2, ca = Math.cos(a), sa = Math.sin(a);
      G.push(v3add(v3add(c, u, ca * r), v, sa * r));
      T.push(v3add(v3add(v3add(c, u, ca * r * 0.55), v, sa * r * 0.55), w, r * 0.38));
    }
    var top = v3add(c, w, r * 0.38), cul = v3add(c, w, -r * 0.75), hi = [cc[0] * 0.75 + 0.25, cc[1] * 0.75 + 0.25, cc[2] * 0.75 + 0.25];
    for (i = 0; i < n; i++) {
      var i1 = (i + 1) % n;
      this.tri(top, T[i], T[i1], hi, 1, e || 0.08);
      this.quad(T[i], G[i], G[i1], T[i1], cc, 1, e || 0.05);
      this.tri(G[i], cul, G[i1], [dd[0] * 0.6 + cc[0] * 0.4, dd[1] * 0.6 + cc[1] * 0.4, dd[2] * 0.6 + cc[2] * 0.4], 0.9, e || 0);
    }
  };
  Mesh3.prototype.ball = function (c, r, col, s, e) {
    var i, j, n = 6, m = 4;
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) {
      var a0 = i * TAU / n, a1 = (i + 1) * TAU / n, b0 = -Math.PI / 2 + j * Math.PI / m, b1 = b0 + Math.PI / m;
      var p = function (a, b) { return [c[0] + Math.cos(b) * Math.cos(a) * r, c[1] + Math.sin(b) * r, c[2] + Math.cos(b) * Math.sin(a) * r]; };
      this.quad(p(a0, b0), p(a1, b0), p(a1, b1), p(a0, b1), col, s, e);
    }
  };
  Mesh3.prototype.append = function (o, xf) {             // copies another mesh in, every point moved by xf(p)
    var a = o.a, i;
    for (i = 0; i < a.length; i += 33) {
      this.tri(xf([a[i], a[i + 1], a[i + 2]]), xf([a[i + 11], a[i + 12], a[i + 13]]), xf([a[i + 22], a[i + 23], a[i + 24]]), [a[i + 6], a[i + 7], a[i + 8]], a[i + 9], a[i + 10]);
    }
  };
  function xform(tx, ty, tz, sc, ry) { var c = Math.cos(ry || 0), s2 = Math.sin(ry || 0); return function (p) { return [tx + (p[0] * c + p[2] * s2) * sc, ty + p[1] * sc, tz + (-p[0] * s2 + p[2] * c) * sc]; }; }

  /* ---------- jewellery in 3D: the six designs, in units of the flat drawing's size z ---------- */
  var pieceCache = {};
  function pieceMesh(d, s, m) {
    var key = d + ',' + s + ',' + m;
    if (pieceCache[key]) return pieceCache[key];
    var o = new Mesh3(), mt = METALS[m || 0], mc = hx3(mt.c), md = hx3(mt.d), X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], i, k;
    function chain(x0, y0, x1, y1, sag, n) {
      for (var j = 0; j <= n; j++) { var t = j / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * sag; o.ball([x, y, 0], 0.055, j % 2 ? mc : md, 0.9); }
    }
    if (d === 0) {                                   // ring: a band standing up, a setting and the stone on top
      o.torus([0, -0.25, 0], X, Y, 0.52, 0.11, 22, 8, mc, 0.9);
      o.torus([0, 0.33, 0], X, Z, 0.2, 0.06, 10, 5, md, 0.8);
      for (k = 0; k < 4; k++) { var pa = k * TAU / 4 + 0.6; o.box(Math.cos(pa) * 0.2 - 0.025, 0.3, Math.sin(pa) * 0.2 - 0.025, Math.cos(pa) * 0.2 + 0.025, 0.58, Math.sin(pa) * 0.2 + 0.025, mc, 0.8); }
      o.gemS([0, 0.5, 0], Y, 0.3, s);
    } else if (d === 1) {                            // pendant: two chains, a bail, a frame and the stone facing out
      chain(-0.85, 0.95, -0.06, 0.32, 0.1, 8); chain(0.85, 0.95, 0.06, 0.32, 0.1, 8);
      o.torus([0, 0.22, 0], Y, Z, 0.1, 0.035, 8, 4, mc, 0.9);
      o.torus([0, -0.28, 0], X, Y, 0.44, 0.07, 18, 6, mc, 0.9);
      o.gemS([0, -0.28, 0.02], Z, 0.38, s);
    } else if (d === 2) {                            // earrings: hooks and two hanging stones
      for (k = -1; k <= 1; k += 2) {
        o.torus([k * 0.45, 0.55, 0], X, Y, 0.18, 0.03, 10, 4, mc, 0.9, Math.PI * 0.95, Math.PI * 2.1);
        o.box(k * 0.45 - 0.02, 0.1, -0.02, k * 0.45 + 0.02, 0.55, 0.02, mc, 0.8);
        o.torus([k * 0.48, -0.1, 0], X, Y, 0.34, 0.06, 14, 5, mc, 0.9);
        o.gemS([k * 0.48, -0.1, 0.02], Z, 0.3, s);
      }
    } else if (d === 3) {                            // bracelet: a band lying tilted, small stones around it, a big one in front
      var bu = X, bv = v3n([0, 0.55, 1]);
      o.torus([0, 0, 0], bu, bv, 0.72, 0.08, 26, 6, mc, 0.9);
      for (i = 0; i < 8; i++) { var ba = i * TAU / 8 + 0.4; o.gemS(v3add(v3add([0, 0, 0], bu, Math.cos(ba) * 0.72), bv, Math.sin(ba) * 0.72 + 0), v3n(v3x(bu, bv)), 0.1, s); }
      o.gemS(v3add([0, 0.04, 0], bv, 0.72), v3n([0, 0.6, 0.8]), 0.24, s);
    } else if (d === 4) {                            // necklace: a chain hanging in a U and three stones at the bottom
      chain(-0.95, 0.85, 0.95, 0.85, 1.05, 20);
      for (k = -1; k <= 1; k++) {
        var gx = k * 0.48, gy = -0.12 - (1 - Math.abs(k)) * 0.06 + Math.abs(k) * 0.12, gr = k ? 0.17 : 0.28;
        o.torus([gx, gy, 0], X, Y, gr * 1.15, 0.045, 14, 4, mc, 0.9);
        o.gemS([gx, gy, 0.02], Z, gr, s);
      }
    } else {                                         // tiara: a curved band with spikes, stones on the tips and a big one in the middle
      o.torus([0, -0.35, -0.55], X, Z, 0.95, 0.07, 18, 6, mc, 0.9, Math.PI * 0.12, Math.PI * 0.88);
      for (k = 0; k < 5; k++) {
        var ta = Math.PI * (0.2 + k * 0.15), sx = Math.cos(ta) * 0.95, sz = Math.sin(ta) * 0.95 - 0.55, sh = k === 2 ? 0.75 : (k % 2 ? 0.55 : 0.35);
        o.cone(sx, -0.35, sz, 0.12, sh, 5, mc, 0.9);
        o.gemS([sx, -0.35 + sh + (k === 2 ? 0.12 : 0.06), sz], Z, k === 2 ? 0.26 : 0.1, s);
      }
    }
    return (pieceCache[key] = o);
  }
  var pieceBufs = {};
  function m4trs(tx, ty, tz, sc, ry) { var c = Math.cos(ry) * sc, s2 = Math.sin(ry) * sc; return new Float32Array([c, 0, -s2, 0, 0, sc, 0, 0, s2, 0, c, 0, tx, ty, tz, 1]); }
  // draws one piece (uploaded once, then only moved) as a further pass over what is on the 3D canvas
  function pieceDraw(d, s, m, vp, eye, light, amb, tx, ty, tz, sc, ry, cw, ch) {
    var key = d + ',' + s + ',' + m, pb = pieceBufs[key], up = false;
    if (!pb) { pb = pieceBufs[key] = G3.gl.createBuffer(); up = true; }
    var model = m4trs(tx, ty, tz, sc, ry);
    g3render(up ? new Float32Array(pieceMesh(d, s, m).a) : null, pb, up, cw, ch, m4mul(vp, model), model, eye, light, amb, [0.7, 0.3, 1], true);
  }
  // Draws a piece in 3D where the flat drawPiece would go (centre x, y; size z). Returns false without 3D.
  function piece3d(d, s, x, y, z, m, o) {
    if (!g3init()) return false;
    o = o || {};
    var dpr = Math.min(2, window.devicePixelRatio || 1), size = Math.min(1024, Math.ceil(2.6 * z * dpr)), spin = o.still ? Math.sin(tGlobal * 0.8) * 0.45 : tGlobal * 0.7 + (o.phase || 0);
    var eye = [0, 0.7, 5.2], vp = m4mul(m4persp(0.5, 1, 0.5, 30), m4look(eye, [0, 0, 0], [0, 1, 0])), gl = G3.gl;
    if (G3.cv.width !== size || G3.cv.height !== size) { G3.cv.width = size; G3.cv.height = size; }
    gl.viewport(0, 0, size, size); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    pieceDraw(d, s, m, vp, eye, v3n([-0.4, 0.8, 0.7]), [0.42, 0.42, 0.45], 0, 0, 0, 1, spin, size, size);
    ctx.drawImage(G3.cv, x - 1.3 * z, y - 1.3 * z, 2.6 * z, 2.6 * z);
    return true;
  }
  // A rough stone in 3D (as bought): all facets still uncut.
  var roughCraft = {};
  function rough3d(s, x, y, r) {
    if (!roughCraft[s]) roughCraft[s] = { s: s, facets: buildFacets(s) };
    return gem3d(roughCraft[s], x, y, r, {});
  }
  /* ---------- the three places in 3D: a room with its furniture; people, bubbles and the computer screen stay flat on top ---------- */
  var R3 = { key: [], buf: [] };
  function roomDims() {
    var asp = W / Math.max(1, H), portrait = asp < 1;
    return { asp: asp, p: portrait, Wr: portrait ? 8.2 : Math.max(15, 7 * asp), Hw: portrait ? 10 : 7.5, fy: portrait ? 0.95 : 0.72 };
  }
  function roomCam(rd) {
    var t = Math.tan(rd.fy / 2), D = Math.max((rd.Wr / 2) / (t * rd.asp), rd.p ? 0 : 3.4 / t), ty = rd.p ? 2.2 : 2.5;
    var eye = [0, ty + D * 0.1, D], tgt = [0, ty, 0];           // a still camera: the room behind is drawn once and kept
    var proj = m4persp(rd.fy, rd.asp, 0.3, 120);
    return { vp: m4mul(proj, m4look(eye, tgt, [0, 1, 0])), eye: eye, D: D };
  }
  function legs(m, x0, x1, z0, z1, h, c) { m.box(x0, 0, z0, x0 + 0.12, h, z0 + 0.12, c); m.box(x1 - 0.12, 0, z0, x1, h, z0 + 0.12, c); m.box(x0, 0, z1 - 0.12, x0 + 0.12, h, z1, c); m.box(x1 - 0.12, 0, z1 - 0.12, x1, h, z1, c); }
  function roomShell(m, rd, wall, floor, D) {
    var hw = rd.Wr * 1.1, i;
    m.quad([-hw, 0, 0], [hw, 0, 0], [hw, rd.Hw, 0], [-hw, rd.Hw, 0], hx3(wall), 0, 0);
    m.box(-hw, 0, 0, hw, 0.3, 0.08, hx3(mix(wall, '#000000', 0.35)));
    m.quad([-hw, 0, 0], [-hw, 0, D + 4], [hw, 0, D + 4], [hw, 0, 0], hx3(floor), 0.15, 0);
    for (i = -14; i <= 14; i++) m.box(i * 0.9, 0.001, 0, i * 0.9 + 0.03, 0.004, D + 4, hx3(mix(floor, '#000000', 0.25)));          // floor boards
  }
  function homeMesh(rd, D) {
    var m = new Mesh3(), W2 = rd.Wr, X = function (f) { return f * W2; }, i, wy = rd.p ? 5.6 : 3.9;
    roomShell(m, rd, '#3a2f5c', '#8a5e3e', D);
    // window on the night with curtains
    var wx = X(-0.26);
    m.box(wx - 1.15, wy - 1.2, 0.02, wx + 1.15, wy + 1.2, 0.12, hx3('#c9a27a'));
    m.box(wx - 1.0, wy - 1.05, 0.12, wx + 1.0, wy + 1.05, 0.14, hx3('#16223f'), 0, 0.4);
    m.box(wx + 0.3, wy + 0.4, 0.15, wx + 0.6, wy + 0.7, 0.17, hx3('#fff3b0'), 0, 1);
    m.box(wx - 0.04, wy - 1.05, 0.14, wx + 0.04, wy + 1.05, 0.18, hx3('#c9a27a')); m.box(wx - 1, wy - 0.04, 0.14, wx + 1, wy + 0.04, 0.18, hx3('#c9a27a'));
    m.box(wx - 1.45, wy - 1.5, 0.2, wx - 0.95, wy + 1.35, 0.35, hx3('#b0604a')); m.box(wx + 0.95, wy - 1.5, 0.2, wx + 1.45, wy + 1.35, 0.35, hx3('#b0604a'));
    m.box(wx - 1.6, wy + 1.35, 0.15, wx + 1.6, wy + 1.5, 0.4, hx3('#6a4630'));
    // shelf with books and a plant
    var sy = wy - 2.0;
    m.box(wx - 1.3, sy, 0, wx + 1.3, sy + 0.1, 0.6, hx3('#6a4630'));
    var bk = ['#b8a8ff', '#ff8a3c', '#4fc8e8', '#3fbf6a', '#e2483c'];
    for (i = 0; i < 5; i++) m.box(wx - 1.2 + i * 0.26, sy + 0.1, 0.1, wx - 1.0 + i * 0.26, sy + 0.62 + (i % 2) * 0.1, 0.5, hx3(bk[i]));
    m.box(wx + 0.6, sy + 0.1, 0.15, wx + 0.95, sy + 0.4, 0.5, hx3('#c2702c')); m.cone(wx + 0.78, sy + 0.4, 0.33, 0.3, 0.7, 6, hx3('#3fbf6a'));
    // picture frame (the stone in it is drawn in the moving layer)
    m.box(X(0.3) - 0.6, wy - 0.5, 0.02, X(0.3) + 0.6, wy + 0.5, 0.1, hx3('#f6efe2'));
    // workbench with the grinder
    var bx = X(-0.27);
    m.box(bx - 1.6, 1.4, 0.4, bx + 1.6, 1.56, 1.9, hx3('#a47548')); legs(m, bx - 1.5, bx + 1.5, 0.5, 1.8, 1.4, hx3('#5a3a26'));
    m.box(bx - 1.4, 1.56, 0.7, bx - 0.6, 2.1, 1.4, hx3('#3f4658')); m.box(bx - 1.3, 1.85, 1.41, bx - 1.2, 1.95, 1.43, hx3('#8aff9a'), 0, 1);
    m.torus([bx - 0.05, 2.15, 1.05], [1, 0, 0], [0, 1, 0], 0.45, 0.09, 18, 6, hx3('#c9b28a'), 0.4);
    m.box(bx - 0.1, 2.1, 0.95, bx + 0.0, 2.2, 1.15, hx3('#56607a'));
    m.box(bx + 0.7, 1.56, 0.8, bx + 1.3, 1.8, 1.3, hx3('#c8ccd6'));
    // desk, computer, lamp, mug
    var dx = X(0.2);
    m.box(dx - 1.9, 1.45, 0.3, dx + 1.9, 1.6, 1.9, hx3('#a47548')); legs(m, dx - 1.8, dx + 1.8, 0.4, 1.8, 1.45, hx3('#5a3a26'));
    m.box(dx + 0.7, 0.3, 0.4, dx + 1.75, 1.45, 1.7, hx3('#7a5236'));
    m.box(dx - 0.25, 1.6, 0.6, dx + 0.25, 1.68, 1.0, hx3('#56607a')); m.box(dx - 0.08, 1.68, 0.7, dx + 0.08, 2.15, 0.8, hx3('#56607a'));
    m.box(dx - 1.25, 2.1, 0.62, dx + 1.25, 3.7, 0.8, hx3('#2a2238'));
    m.box(dx - 1.12, 2.22, 0.8, dx + 1.12, 3.58, 0.82, hx3('#eef3fb'), 0, 0.7);
    m.box(dx - 0.8, 1.6, 1.2, dx + 0.6, 1.66, 1.6, hx3('#c8ccd6'));
    m.box(dx + 0.85, 1.6, 1.25, dx + 1.1, 1.9, 1.5, hx3('#ff8a3c'));
    m.box(dx + 1.55, 1.6, 0.6, dx + 1.65, 2.9, 0.7, hx3('#2a2238')); m.cone(dx + 1.45, 2.65, 0.75, 0.35, 0.5, 6, hx3('#ffd86a'), 0.2, 0.6);
    // chair seen from behind, and a rug
    m.box(dx - 0.75, 1.0, 2.6, dx + 0.75, 1.15, 3.6, hx3('#2f6fae')); m.box(dx - 0.7, 1.15, 3.45, dx + 0.7, 2.4, 3.6, hx3('#3f8fd6'));
    m.box(dx - 0.06, 0, 3.0, dx + 0.06, 1.0, 3.12, hx3('#2a2238'));
    for (i = 0; i < 14; i++) { var a0 = i * TAU / 14, a1 = (i + 1) * TAU / 14; m.tri([0, 0.01, 3.2], [Math.cos(a0) * W2 * 0.32, 0.01, 3.2 + Math.sin(a0) * 1.2], [Math.cos(a1) * W2 * 0.32, 0.01, 3.2 + Math.sin(a1) * 1.2], hx3('#5a4a8a'), 0, 0); }
    return [m, null];
  }
  function pawnMesh(rd, D) {
    var m = new Mesh3(), W2 = rd.Wr, X = function (f) { return f * W2; }, i, k, wy = rd.p ? 5.2 : 3.6;
    roomShell(m, rd, '#5a3028', '#4a2f1e', D);
    for (i = 1; i < 14; i++) m.box(-W2, i * 0.45, 0.01, W2, i * 0.45 + 0.04, 0.03, hx3('#4a2620'));            // brick courses
    var dx = X(-0.36);
    m.box(dx - 0.9, 0, 0.02, dx + 0.9, 3.4, 0.14, hx3('#5a3a26')); m.box(dx - 0.65, 1.4, 0.14, dx + 0.65, 3.1, 0.16, hx3('#1d2c4c'), 0, 0.3);
    m.box(dx - 0.4, 0.9, 0.16, dx + 0.4, 1.2, 0.2, hx3('#3fbf6a'), 0, 0.8);
    var wx = X(0.33);
    m.box(wx - 1.2, wy - 0.9, 0.02, wx + 1.2, wy + 0.9, 0.12, hx3('#8a5a38')); m.box(wx - 1.05, wy - 0.75, 0.12, wx + 1.05, wy + 0.75, 0.14, hx3('#1d2c4c'), 0, 0.3);
    for (k = -1; k <= 1; k++) m.ball([wx + k * 0.35, wy + 0.2 - (k ? 0 : 0.25), 0.2], 0.17, hx3('#e8c24a'), 0.9, 0.3);
    for (k = 0; k < 2; k++) {                          // shelves with pledges
      var sy = (rd.p ? 3.0 : 2.0) + k * 1.1, sx = X(0.02);
      m.box(sx - 1.7, sy, 0, sx + 1.7, sy + 0.08, 0.6, hx3('#7a5236'));
      for (i = 0; i < 5; i++) {
        var px = sx - 1.4 + i * 0.7, kind = (i + k * 2) % 4, col = hx3(['#8a94a8', '#c9a13c', '#a8608a', '#4a7d8a', '#b0604a'][(i + k) % 5]);
        if (kind === 0) m.torus([px, sy + 0.35, 0.3], [1, 0, 0], [0, 1, 0], 0.22, 0.06, 12, 5, col, 0.5);
        else if (kind === 1) m.cone(px, sy + 0.08, 0.3, 0.2, 0.6, 7, col, 0.4);
        else if (kind === 2) m.box(px - 0.25, sy + 0.08, 0.15, px + 0.25, sy + 0.42, 0.45, col, 0.2);
        else { m.cone(px, sy + 0.08, 0.3, 0.15, 0.3, 6, col, 0.6); m.box(px - 0.12, sy + 0.3, 0.2, px + 0.12, sy + 0.55, 0.4, col, 0.6); }
      }
    }
    // the counter, close to the viewer
    var cz = D * (rd.p ? 0.55 : 0.32), ct = 1.3, f = new Mesh3();
    f.box(-W2, 0, cz, W2, ct, cz + 1.6, hx3('#8a5a38')); f.box(-W2, ct, cz - 0.1, W2, ct + 0.12, cz + 1.7, hx3('#b07a4c'), 0.2);
    f.box(-1.0, ct + 0.12, cz + 0.15, 1.0, ct + 0.17, cz + 1.15, hx3('#2f6a4a'));
    var rx = X(-0.36);
    f.box(rx - 0.6, ct + 0.12, cz + 0.2, rx + 0.6, ct + 0.7, cz + 1.1, hx3('#3f4658')); f.box(rx - 0.45, ct + 0.7, cz + 0.3, rx + 0.45, ct + 0.95, cz + 0.6, hx3('#27313f'));
    return [m, f];
  }
  function jewelMesh(rd, D) {
    var m = new Mesh3(), W2 = rd.Wr, X = function (f) { return f * W2; }, i, ny = rd.p ? 4.4 : 2.6;
    roomShell(m, rd, '#1f4a52', '#e9e2d2', D);
    for (i = -2; i <= 2; i++) {                       // gold panels on the wall
      var px = X(i * 0.16); m.box(px - 0.7, 0.5, 0.01, px + 0.7, 0.56, 0.05, hx3('#e8c24a'), 0.6); m.box(px - 0.7, 1.8, 0.01, px + 0.7, 1.86, 0.05, hx3('#e8c24a'), 0.6);
    }
    for (i = -1; i <= 1; i += 2) {                    // two niches with stands
      var nx = X(i * 0.3);
      m.box(nx - 1.0, ny - 0.3, 0.01, nx + 1.0, ny + 2.6, 0.05, hx3('#0f2a30'));
      m.box(nx - 1.1, ny - 0.4, 0.05, nx - 1.0, ny + 2.7, 0.15, hx3('#e8c24a'), 0.7); m.box(nx + 1.0, ny - 0.4, 0.05, nx + 1.1, ny + 2.7, 0.15, hx3('#e8c24a'), 0.7);
      m.box(nx - 1.1, ny + 2.6, 0.05, nx + 1.1, ny + 2.7, 0.15, hx3('#e8c24a'), 0.7);
      m.box(nx - 0.35, ny - 0.3, 0.1, nx + 0.35, ny + 0.6, 0.6, hx3('#2a2238'));
    }
    var chy = rd.p ? 8.4 : 5.6;                       // chandelier
    m.box(-0.03, chy, 1.5, 0.03, rd.Hw + 1, 1.56, hx3('#e8c24a'));
    m.torus([0, chy, 1.53], [1, 0, 0], [0, 0, 1], 0.7, 0.05, 16, 4, hx3('#e8c24a'), 0.8);
    for (i = 0; i < 6; i++) { var ca = i * TAU / 6; m.ball([Math.cos(ca) * 0.7, chy + 0.15, 1.53 + Math.sin(ca) * 0.7], 0.11, hx3('#fff3b0'), 0.3, 1); }
    // the glass counter: dark base, velvet tray, a thin gold frame
    var cz = D * (rd.p ? 0.55 : 0.32), ct = 1.0, f = new Mesh3();
    f.box(-W2, 0, cz, W2, ct, cz + 1.6, hx3('#2a2238')); f.box(-W2, ct, cz + 0.05, W2, ct + 0.06, cz + 1.55, hx3('#3a1e4a'));
    f.box(-W2, ct + 0.7, cz, W2, ct + 0.76, cz + 0.06, hx3('#e8c24a'), 0.8); f.box(-W2, ct + 0.7, cz + 1.54, W2, ct + 0.76, cz + 1.6, hx3('#e8c24a'), 0.8);
    f.box(-W2, ct, cz, -W2 + 0.06, ct + 0.76, cz + 1.6, hx3('#e8c24a'), 0.8); f.box(W2 - 0.06, ct, cz, W2, ct + 0.76, cz + 1.6, hx3('#e8c24a'), 0.8);
    return [m, f];
  }
  function roomStatic(loc, rd, D) {                 // the room behind the person [0] and the counter in front [1], built once per shape of screen
    var key = loc + '|' + (W / Math.max(1, H)).toFixed(2), gl = G3.gl;
    if (!R3.buf[loc]) R3.buf[loc] = [gl.createBuffer(), gl.createBuffer()];
    if (R3.key[loc] !== key) {
      var parts = loc === 1 ? pawnMesh(rd, D) : loc === 2 ? jewelMesh(rd, D) : homeMesh(rd, D);
      R3.key[loc] = key; R3.has = R3.has || []; R3.has[loc] = !!parts[1];
      return { bufs: R3.buf[loc], data: [new Float32Array(parts[0].a), parts[1] ? new Float32Array(parts[1].a) : null], upload: true, front: !!parts[1] };
    }
    return { bufs: R3.buf[loc], data: [null, null], upload: false, front: R3.has[loc] };
  }
  function proj2(vp, p) { var s = m4pt(vp, p); return [(s[0] * 0.5 + 0.5) * W, (0.5 - s[1] * 0.5) * H]; }
  function unitPx(vp, p) { var a = proj2(vp, p), b = proj2(vp, [p[0], p[1] + 1, p[2]]); return Math.abs(b[1] - a[1]); }
  // the shop page on the computer, drawn into the screen's rectangle
  function monitorUI(mx, my, mw, mh, j) {
    var s = mw / 138;
    ctx.fillStyle = '#eef3fb'; ctx.fillRect(mx, my, mw, mh);
    ctx.fillStyle = '#ff7aa8'; ctx.fillRect(mx, my, mw, 16 * s);
    ctx.fillStyle = '#ffffff'; star4(mx + 9 * s, my + 8 * s, 5 * s, 0.4);
    txt('Błyskotka.shop', mx + 18 * s, my + 9 * s, 8.5 * s, '#ffffff', 'left', null, mw - 24 * s);
    if (j) {
      var st = STONES[j[0]], afford = save.coins >= st.cost;
      drawRough(j[0], mx + 32 * s, my + 54 * s, 22 * s);
      txt(stoneName(j[0]), mx + 62 * s, my + 34 * s, 10 * s, INK, 'left', null, mw - 66 * s);
      pips(mx + 78 * s, my + 52 * s, st.h + 1, 3.4 * s);
      if (st.cost) { drawCoin(mx + 68 * s, my + 72 * s, 6 * s); txt(fmt(st.cost), mx + 78 * s, my + 73 * s, 12 * s, afford ? '#2f6a2a' : '#c2382c', 'left', null, mw - 82 * s); }
      else { ctx.fillStyle = '#3fbf6a'; rr(mx + 62 * s, my + 64 * s, 60 * s, 16 * s, 5 * s); ctx.fill(); txt('0', mx + 92 * s, my + 73 * s, 11 * s, '#ffffff', 'center'); }
    }
  }
  // One of the three places in 3D. Returns false without 3D (the flat room is drawn instead).
  function room3d(loc) {
    if (!g3init()) return false;
    var rd = roomDims(), cam = roomCam(rd), D = cam.D, W2 = rd.Wr, dpr = Math.min(1.25, window.devicePixelRatio || 1), cw = Math.max(4, Math.round(W * dpr)), ch = Math.max(4, Math.round(H * dpr)), j = save.job[loc];
    var stc = roomStatic(loc, rd, D), light = v3n([-0.35, 0.85, 0.6]), amb = loc === 2 ? [0.5, 0.5, 0.52] : [0.46, 0.42, 0.44];
    // the room behind the person: drawn in 3D once (and again only when the screen or the stones on show change), then kept
    var t = tGlobal, wy = rd.p ? 5.6 : 3.9, cz = D * (rd.p ? 0.55 : 0.32), ny = rd.p ? 4.4 : 2.6, bkey = loc + '|' + cw + 'x' + ch + '|' + save.sl;
    R3.img = R3.img || []; R3.imgKey = R3.imgKey || [];
    if (stc.upload || R3.imgKey[loc] !== bkey || !R3.img[loc]) {
      g3render(stc.data[0], stc.bufs[0], stc.upload, cw, ch, cam.vp, M4I, cam.eye, light, amb, [0.62, 0.22, 0.6]);
      if (loc === 0) { var gm = new Mesh3(); gm.gemS([0.3 * W2, wy, 0.25], v3n([0.5, 0.3, 0.8]), 0.32, Math.min(NS - 1, save.sl - 1)); g3render(new Float32Array(gm.a), G3.dyn, true, cw, ch, cam.vp, M4I, cam.eye, light, amb, [0.62, 0.3, 1], true); }
      else if (loc === 2) {
        pieceDraw(4, Math.max(0, save.sl - 1), 1, cam.vp, cam.eye, light, amb, -0.3 * W2, ny + 1.25, 0.4, 0.55, 0.3, cw, ch);
        pieceDraw(1, Math.max(0, save.sl - 2), 3, cam.vp, cam.eye, light, amb, 0.3 * W2, ny + 1.25, 0.4, 0.55, -0.3, cw, ch);
      }
      var keepC = R3.img[loc] || document.createElement('canvas');
      keepC.width = cw; keepC.height = ch; keepC.getContext('2d').drawImage(G3.cv, 0, 0);
      R3.img[loc] = keepC; R3.imgKey[loc] = bkey;
    }
    ctx.drawImage(R3.img[loc], 0, 0, W, H);
    function front() {                               // the counter and what lies on it, over the person behind it (kept like the room)
      if (!stc.front) return;
      R3.fimg = R3.fimg || []; R3.fKey = R3.fKey || [];
      if (stc.upload || R3.fKey[loc] !== bkey || !R3.fimg[loc]) {
        g3render(stc.data[1], stc.bufs[1], stc.upload, cw, ch, cam.vp, M4I, cam.eye, light, amb, [0.62, 0.22, 0.6]);
        if (loc === 2) for (var pi = -2; pi <= 2; pi++) pieceDraw((pi + 9) % ND, (pi + 10) % Math.max(1, save.sl), (pi + 8) % NM, cam.vp, cam.eye, light, amb, pi * W2 * 0.17, 1.3, cz + 0.8, 0.28, 0.5 + pi * 0.7, cw, ch);
        var fc = R3.fimg[loc] || document.createElement('canvas');
        fc.width = cw; fc.height = ch; fc.getContext('2d').drawImage(G3.cv, 0, 0);
        R3.fimg[loc] = fc; R3.fKey[loc] = bkey;
      }
      ctx.drawImage(R3.fimg[loc], 0, 0, W, H);
      if (loc === 1 && j) {                          // the customer's piece on the felt, turning
        var ip = proj2(cam.vp, [0, 1.3 + 0.17 + 0.45, cz + 0.65]);
        piece3d(j[0], j[1], ip[0], ip[1], unitPx(cam.vp, [0, 1.9, cz + 0.65]) * 0.42, j[2]);
      }
    }
    // flat things on top, where the 3D scene puts them
    var p, u, b;
    if (loc === 0) {
      var dx = 0.2 * W2, a = proj2(cam.vp, [dx - 1.12, 3.58, 0.83]), c = proj2(cam.vp, [dx + 1.12, 2.22, 0.83]);
      monitorUI(a[0], a[1], c[0] - a[0], c[1] - a[1], j);
      ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + (c[0] - a[0]) * 0.4, a[1]); ctx.lineTo(a[0] + (c[0] - a[0]) * 0.15, c[1]); ctx.lineTo(a[0], c[1]); ctx.closePath(); ctx.fill();
      vignette();
      if (j && !panel) bounceArrow((a[0] + c[0]) / 2, a[1] - 26 * q);
      addBtn(a[0] - 14 * q, a[1] - 14 * q, c[0] - a[0] + 28 * q, (c[1] - a[1]) * 1.9 + 28 * q, function () { openJob(0); });
    } else {
      var fz = loc === 1 ? cz - 1.6 : cz - 1.5, fy = loc === 1 ? 2.5 : 2.3;
      p = proj2(cam.vp, [0, fy, fz]); u = unitPx(cam.vp, [0, fy, fz]);
      if (j) drawFace(loc === 1 ? j[7] : j[4], p[0], p[1], u * 0.62, 1);
      front();
      vignette();
      if (j) {
        var bw2 = Math.max(96 * q, u * 2.1), bh2 = loc === 1 ? 46 * q : 66 * q, bxx = Math.min(W - bw2 - 8 * q, p[0] + u * 0.55), byy = p[1] - u * 1.55 - bh2 * 0.4;
        bubble(bxx, byy, bw2, bh2, Math.max(bxx + 14 * q, Math.min(bxx + bw2 - 14 * q, p[0] + u * 0.7)));
        if (loc === 1) {
          coinText(j[6], bxx + bw2 / 2, byy + bh2 / 2, 17 * q, INK, bw2 - 16 * q);
          b = proj2(cam.vp, [0.62, 1.47, cz + 0.65]); drawMark(b[0], b[1], 11 * q, j[3]);
          var rg = proj2(cam.vp, [-0.36 * W2, 2.08, cz + 0.61]); txt(fmt(save.coins), rg[0], rg[1], 10 * q, '#8aff9a', 'center', null, u * 0.9);
        } else {
          drawPiece(j[0], j[1], bxx + bw2 * 0.3, byy + bh2 / 2 + 2 * q, Math.min(24 * q, bh2 * 0.36), j[2]);
          txt('≥', bxx + bw2 * 0.58, byy + bh2 / 2, 13 * q, INK, 'left'); drawMark(bxx + bw2 * 0.8, byy + bh2 / 2, 11 * q, j[3]);
        }
        if (!panel) bounceArrow(p[0], p[1] - u * 0.95);
      }
      addBtn(p[0] - u * 1.5, p[1] - u * 1.2, u * 3, u * 3.2, function () { openJob(loc); });
    }
    return true;
  }
  /* ---------- the pick screen in 3D: what can be chosen stands on little stands; tap one to take it ---------- */
  Mesh3.prototype.cyl = function (c, r, h, n, col, s, e, capCol) {          // a cylinder standing on c (axis y)
    for (var i = 0; i < n; i++) {
      var a0 = i * TAU / n, a1 = (i + 1) * TAU / n, x0 = Math.cos(a0) * r, z0 = Math.sin(a0) * r, x1 = Math.cos(a1) * r, z1 = Math.sin(a1) * r;
      this.quad([c[0] + x0, c[1], c[2] + z0], [c[0] + x1, c[1], c[2] + z1], [c[0] + x1, c[1] + h, c[2] + z1], [c[0] + x0, c[1] + h, c[2] + z0], col, s, e);
      this.tri([c[0], c[1] + h, c[2]], [c[0] + x0, c[1] + h, c[2] + z0], [c[0] + x1, c[1] + h, c[2] + z1], capCol || col, s, e);
    }
  };
  function m4ortho(l, r, b, t, n, f) { return new Float32Array([2 / (r - l), 0, 0, 0, 0, 2 / (t - b), 0, 0, 0, 0, -2 / (f - n), 0, -(r + l) / (r - l), -(t + b) / (t - b), -(f + n) / (f - n), 1]); }
  function m4st(x, y, z, s) { return new Float32Array([s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, x, y, z, 1]); }
  var objBufs = {};
  function objMesh(kind, v, ex) {                     // one thing to choose, about 2 units across, standing on y = 0
    var m = new Mesh3(), i;
    if (kind === 's') m.gemS([0, 0.6, 0], v3n([0, 1, 0.5]), 0.7, v);
    else if (kind === 'm') {                          // an ingot: wide at the bottom, narrower on top
      var c = hx3(METALS[v].c), d = hx3(METALS[v].d), B = [[-0.8, 0, -0.42], [0.8, 0, -0.42], [0.8, 0, 0.42], [-0.8, 0, 0.42]], T = [[-0.55, 0.42, -0.26], [0.55, 0.42, -0.26], [0.55, 0.42, 0.26], [-0.55, 0.42, 0.26]];
      m.quad(T[0], T[1], T[2], T[3], c, 0.9);
      for (i = 0; i < 4; i++) m.quad(B[i], B[(i + 1) % 4], T[(i + 1) % 4], T[i], i % 2 ? d : c, 0.8);
    } else if (kind === 'd') m.append(pieceMesh(v, ex[0], ex[1]), function (p) { return [p[0] * 0.8, p[1] * 0.8 + 0.85, p[2] * 0.8]; });
    else if (kind === 'w') {                          // a grinding wheel standing up, facing the viewer
      var wc = hx3(WHEEL_COL[v][0]), wd = hx3(WHEEL_COL[v][1]), R = 0.72, n = 18;
      for (i = 0; i < n; i++) {
        var a0 = i * TAU / n, a1 = (i + 1) * TAU / n, P = function (a, z) { return [Math.cos(a) * R, 0.82 + Math.sin(a) * R, z]; };
        m.quad(P(a0, -0.14), P(a1, -0.14), P(a1, 0.14), P(a0, 0.14), wd, 0.3);
        m.tri([0, 0.82, 0.14], P(a0, 0.14), P(a1, 0.14), wc, v === 2 ? 0.8 : 0.25, 0); m.tri([0, 0.82, -0.14], P(a1, -0.14), P(a0, -0.14), wc, 0.25);
      }
      for (i = 0; i < 8; i++) { var sa = i * TAU / 8; m.box(Math.cos(sa) * 0.42 - 0.04, 0.82 + Math.sin(sa) * 0.42 - 0.04, 0.15, Math.cos(sa) * 0.42 + 0.04, 0.82 + Math.sin(sa) * 0.42 + 0.04, 0.17, wd); }
      m.box(-0.16, 0.66, -0.2, 0.16, 0.98, 0.2, hx3('#56607a'), 0.4);
    } else if (kind === 'ped') { m.cyl([0, -0.14, 0], 0.85, 0.14, 20, hx3('#3a2a52'), 0.3, 0, hx3('#4a3a66')); }
    else if (kind === 'glow') { m.torus([0, 0.02, 0], [1, 0, 0], [0, 0, 1], 0.9, 0.07, 26, 4, hx3('#ffd86a'), 0.5, 1); }
    return m;
  }
  function objDraw(key, build, vp, model, eye, light, cw, ch) {
    var b = objBufs[key], up = false;
    if (!b) { b = objBufs[key] = G3.gl.createBuffer(); up = true; }
    g3render(up ? new Float32Array(build().a) : null, b, up, cw, ch, m4mul(vp, model), model, eye, light, [0.42, 0.42, 0.46], [0.66, 0.3, 1], true);
  }
  // objs: [{k, v, x, y, s, sel, hint}] in screen px (centre of the slot, slot size). go: the start button {x, y, w, h, ready}.
  function pick3d(objs, go) {
    var gl = G3.gl, dpr = Math.min(1.5, window.devicePixelRatio || 1), cw = Math.max(4, Math.round(W * dpr)), ch = Math.max(4, Math.round(H * dpr));
    if (G3.cv.width !== cw || G3.cv.height !== ch) { G3.cv.width = cw; G3.cv.height = ch; }
    gl.viewport(0, 0, cw, ch); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    var vp = m4ortho(0, W, 0, H, -3000, 3000), eye = [W / 2, H / 2, 3000], light = v3n([-0.45, 0.75, 0.6]), tilt = m4rotX(0.42), ps = pick.s >= 0 ? pick.s : (pick.req ? pick.req[1] : 0), pm = pick.m >= 0 ? pick.m : 0;
    objs.forEach(function (o, i) {
      var sz = o.s * 0.5, lift = o.sel ? sz * (0.35 + 0.1 * Math.sin(tGlobal * 4)) : 0, base = H - (o.y + o.s * 0.36);
      var spin = o.sel ? tGlobal * 1.6 : Math.sin(tGlobal * 0.9 + i) * 0.45;
      var place = m4mul(m4st(o.x, base, 0, sz), tilt);
      objDraw('ped', function () { return objMesh('ped'); }, vp, place, eye, light, cw, ch);
      if (o.sel || o.hint) {
        var gs = o.hint && !o.sel ? 1 + 0.08 * Math.sin(tGlobal * 7) : 1;
        objDraw('glow', function () { return objMesh('glow'); }, vp, m4mul(m4st(o.x, base + 1, 0, sz * gs), tilt), eye, light, cw, ch);
      }
      var key = o.k + o.v + (o.k === 'd' ? ',' + ps + ',' + pm : '');
      objDraw(key, function () { return objMesh(o.k, o.v, [ps, pm]); }, vp, m4mul(m4mul(m4st(o.x, base + lift, 0, sz), tilt), m4rotY(spin)), eye, light, cw, ch);
    });
    if (go) {                                         // the start button: a thick slab that lights up when everything is chosen
      var gm = new Mesh3(), x0 = go.x, x1 = go.x + go.w, y0 = H - go.y - go.h, y1 = H - go.y, dz = go.h * 0.35;
      gm.box(x0, y0 - go.h * 0.12, -dz, x1, y1 - go.h * 0.12, dz, hx3(go.ready ? '#1f6a3a' : '#4a5060'), 0.2);
      gm.box(x0 + 2, y0, -dz * 0.6, x1 - 2, y1, dz * 1.2, hx3(go.ready ? '#3fbf6a' : '#8a94a8'), 0.6, go.ready ? 0.15 + 0.1 * Math.sin(tGlobal * 5) : 0);
      g3render(new Float32Array(gm.a), G3.dyn, true, cw, ch, vp, M4I, eye, light, [0.5, 0.5, 0.52], [0.6, 0.25, 0.8], true);
    }
    ctx.drawImage(G3.cv, 0, 0, W, H);
  }
  function gemBox() {
    if (land) return { x: W * 0.4, y: H * 0.52, r: Math.min(H * 0.27, W * 0.17) };
    return { x: W * 0.43, y: H * 0.43, r: Math.min(W * 0.29, H * 0.19) };
  }
  function facetPath(f, x, y, r, grow, seed) {
    ctx.beginPath();
    for (var i = 0; i < f.pts.length; i++) {
      var px = f.pts[i][0], py = f.pts[i][1], k = 1;
      if (grow) { var l = Math.sqrt(px * px + py * py); k = l > 0.85 ? 1.06 + 0.16 * rnd(seed, i) : 1 + 0.05 * rnd(seed, i + 7); }
      if (i) ctx.lineTo(x + px * k * r, y + py * k * r); else ctx.moveTo(x + px * k * r, y + py * k * r);
    }
    ctx.closePath();
  }
  function facetFill(st, f, x, y, r) {      // a cut facet: lit from the top left, duller if it took several tries
    var l = Math.sqrt(f.cx * f.cx + f.cy * f.cy) || 1, b = f.ring === 0 ? 0.85 : 0.5 + 0.5 * ((f.cx / l) * -0.55 + (f.cy / l) * -0.83);
    var hi = mix(st.c, '#ffffff', 0.25 + b * 0.45), lo = mix(st.d, st.c, 0.15 + b * 0.55);
    if (f.loss > 0.02) { var k = Math.min(0.6, f.loss * 0.9); hi = mix(hi, '#6f6a66', k); lo = mix(lo, '#5a5551', k); }
    var gr = ctx.createLinearGradient(x + (f.cx - 0.25) * r, y + (f.cy - 0.3) * r, x + (f.cx + 0.25) * r, y + (f.cy + 0.3) * r);
    gr.addColorStop(0, hi); gr.addColorStop(1, lo);
    return gr;
  }
  // The stone on the wheel: rough where it is not cut yet, clean facets where it is. o: { outline, cur, shine }
  function drawGem(s, facets, x, y, r, o) {
    var st = STONES[s], i, f, k, rough = mix(st.d, '#8f7d68', 0.78), rough2 = mix(st.d, '#75654f', 0.78);
    o = o || {};
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(x + r * 0.08, y + r * 1.16, r * 0.95, r * 0.17, 0, 0, TAU); ctx.fill();
    var halo = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 1.7);         // the stone lights up what is around it
    halo.addColorStop(0, st.c); halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.16 + 0.1 * (o.shine || 0); ctx.fillStyle = halo; circ(x, y, r * 1.7); ctx.fill(); ctx.globalAlpha = 1;
    ctx.lineJoin = 'round';
    for (i = facets.length - 1; i >= 0; i--) {              // rough chunks, inner ones first so the outer ones overlap them
      f = facets[i];
      if (f.done) continue;
      facetPath(f, x, y, r, true, i * 3 + s);
      ctx.fillStyle = i % 2 ? rough : rough2; ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, r * 0.025); ctx.stroke();
      ctx.fillStyle = 'rgba(0,0,0,0.18)';                                     // grit
      for (k = 0; k < 3; k++) { circ(x + (f.cx + (rnd(i, k) - 0.5) * 0.2) * r * 1.04, y + (f.cy + (rnd(i, k + 5) - 0.5) * 0.2) * r * 1.04, r * 0.018); ctx.fill(); }
    }
    for (i = 0; i < facets.length; i++) {
      f = facets[i];
      if (!f.done) continue;
      facetPath(f, x, y, r, false, 0);
      ctx.fillStyle = facetFill(st, f, x, y, r); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = Math.max(1, r * 0.014); ctx.stroke();
      if (f.rating === 'crack') {                             // a scratch across the facet
        ctx.strokeStyle = 'rgba(40,20,30,0.75)'; ctx.lineWidth = Math.max(1.5, r * 0.022);
        ctx.beginPath(); ctx.moveTo(x + (f.cx - 0.09) * r, y + (f.cy - 0.07) * r); ctx.lineTo(x + f.cx * r, y + (f.cy + 0.02) * r); ctx.lineTo(x + (f.cx + 0.08) * r, y + (f.cy - 0.03) * r); ctx.lineTo(x + (f.cx + 0.12) * r, y + (f.cy + 0.08) * r); ctx.stroke();
      } else if (f.rating === 'perfect') {                    // a clean facet catches the light now and then
        var tw = Math.sin(tGlobal * 2.2 + i * 1.9);
        if (tw > 0.75 || o.shine) { ctx.fillStyle = 'rgba(255,255,255,' + (0.85 * Math.max(o.shine || 0, (tw - 0.75) * 4)).toFixed(3) + ')'; star4(x + f.cx * r, y + f.cy * r, r * 0.09, tGlobal + i); }
      }
    }
    if (o.outline) {                                          // the plan of the cut, drawn over the rough stone
      ctx.strokeStyle = 'rgba(255,236,170,0.8)'; ctx.lineWidth = Math.max(1, r * 0.014); ctx.setLineDash([r * 0.06, r * 0.05]);
      for (i = 0; i < facets.length; i++) { if (facets[i].done) continue; facetPath(facets[i], x, y, r, false, 0); ctx.stroke(); }
      ctx.setLineDash([]);
    }
    if (o.cur != null && facets[o.cur]) {                     // the facet on the wheel now
      facetPath(facets[o.cur], x, y, r, false, 0);
      ctx.fillStyle = 'rgba(255,255,255,' + (0.16 + 0.12 * Math.sin(tGlobal * 7)).toFixed(3) + ')'; ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, r * 0.03); ctx.stroke();
    }
    if (o.shine) {
      ctx.fillStyle = 'rgba(255,255,255,' + (0.14 * o.shine).toFixed(3) + ')';
      ctx.beginPath(); ctx.ellipse(x - r * 0.25, y - r * 0.3, r * 0.5, r * 0.22, -0.6, 0, TAU); ctx.fill();
    }
  }
  var miniCache = {};
  function miniFacets(s) { if (!miniCache[s]) { miniCache[s] = buildFacets(s); miniCache[s].forEach(function (f) { f.done = true; f.rating = 'good'; }); } return miniCache[s]; }
  function drawGemMini(s, x, y, r, dull) {    // a finished stone, small; dull = glass (for a fake)
    var st = STONES[s], fs = miniFacets(s), i, f;
    ctx.lineJoin = 'round';
    for (i = 0; i < fs.length; i++) {
      f = fs[i];
      var l = Math.sqrt(f.cx * f.cx + f.cy * f.cy) || 1, b = f.ring === 0 ? 0.8 : 0.5 + 0.5 * ((f.cx / l) * -0.55 + (f.cy / l) * -0.83);
      facetPath(f, x, y, r, false, 0);
      ctx.fillStyle = f.ring === 0 ? mix(st.c, '#ffffff', 0.4) : mix(st.d, mix(st.c, '#ffffff', 0.25), b); ctx.fill();
    }
    ctx.beginPath();
    for (i = 0; i < fs.length; i++) if (fs[i].ring === (st.rings[1] ? 2 : 1)) { ctx.moveTo(x + fs[i].pts[1][0] * r, y + fs[i].pts[1][1] * r); ctx.lineTo(x + fs[i].pts[2][0] * r, y + fs[i].pts[2][1] * r); }
    ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.4, r * 0.09); ctx.lineCap = 'round'; ctx.stroke(); ctx.lineCap = 'butt';
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; circ(x - r * 0.28, y - r * 0.3, r * 0.12); ctx.fill();
  }
  function drawRough(s, x, y, r) {            // an uncut stone, as it is sold
    var st = STONES[s], i;
    ctx.lineJoin = 'round'; ctx.beginPath();
    for (i = 0; i < 9; i++) { var a = i * TAU / 9, k = r * (0.78 + 0.3 * rnd(s + 3, i)); ctx.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k * 0.9); }
    ctx.closePath(); ctx.fillStyle = mix(st.d, '#8f7d68', 0.6); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, r * 0.09); ctx.stroke();
    ctx.fillStyle = st.c; ctx.beginPath(); ctx.moveTo(x - r * 0.3, y - r * 0.1); ctx.lineTo(x + r * 0.05, y - r * 0.4); ctx.lineTo(x + r * 0.35, y - r * 0.05); ctx.lineTo(x, y + r * 0.25); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.7)'; circ(x - r * 0.02, y - r * 0.18, r * 0.07); ctx.fill();
  }

  /* ================= Jewellery ================= */
  function chain(x0, y0, x1, y1, sag, n, s, mt) {     // links along a hanging curve
    for (var i = 0; i <= n; i++) {
      var k = i / n, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * sag;
      ctx.fillStyle = i % 2 ? mt.c : mix(mt.c, '#ffffff', 0.45); circ(x, y, s); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1, s * 0.45); ctx.stroke();
    }
  }
  // d: 0 ring, 1 pendant, 2 earrings, 3 bracelet, 4 necklace, 5 tiara. z = half the size of the drawing. m: metal.
  function drawPiece(d, s, x, y, z, m) {
    var mt = METALS[m || 0], MC = mt.c, MD = mt.d, ML = mix(mt.c, '#ffffff', 0.55);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (d === 0) {
      ctx.strokeStyle = INK; ctx.lineWidth = z * 0.3; ctx.beginPath(); ctx.ellipse(x, y + z * 0.3, z * 0.5, z * 0.52, 0, 0, TAU); ctx.stroke();
      ctx.strokeStyle = MC; ctx.lineWidth = z * 0.2; ctx.stroke();
      ctx.strokeStyle = ML; ctx.lineWidth = z * 0.05; ctx.beginPath(); ctx.ellipse(x, y + z * 0.3, z * 0.5, z * 0.52, 0, 3.6, 4.6); ctx.stroke();
      ctx.fillStyle = MD; ctx.strokeStyle = INK; ctx.lineWidth = z * 0.05; rr(x - z * 0.3, y - z * 0.36, z * 0.6, z * 0.2, z * 0.06); ctx.fill(); ctx.stroke();
      drawGemMini(s, x, y - z * 0.5, z * 0.38);
    } else if (d === 1) {
      chain(x - z * 0.85, y - z * 0.95, x, y - z * 0.3, z * 0.1, 7, z * 0.055, mt); chain(x + z * 0.85, y - z * 0.95, x, y - z * 0.3, z * 0.1, 7, z * 0.055, mt);
      ctx.fillStyle = MC; ctx.strokeStyle = INK; ctx.lineWidth = z * 0.05; circ(x, y - z * 0.22, z * 0.11); ctx.fill(); ctx.stroke();
      circ(x, y + z * 0.3, z * 0.52); ctx.fillStyle = MC; ctx.fill(); ctx.stroke();
      ctx.strokeStyle = ML; ctx.lineWidth = z * 0.05; ctx.beginPath(); ctx.arc(x, y + z * 0.3, z * 0.44, 3.5, 4.6); ctx.stroke();
      drawGemMini(s, x, y + z * 0.3, z * 0.4);
    } else if (d === 2) {
      for (var k = -1; k <= 1; k += 2) {
        var ex = x + k * z * 0.45;
        ctx.strokeStyle = INK; ctx.lineWidth = z * 0.12; ctx.beginPath(); ctx.arc(ex, y - z * 0.55, z * 0.2, Math.PI, 0.3); ctx.stroke();
        ctx.strokeStyle = MC; ctx.lineWidth = z * 0.06; ctx.stroke();
        ctx.strokeStyle = INK; ctx.lineWidth = z * 0.05; ctx.beginPath(); ctx.moveTo(ex + z * 0.19, y - z * 0.5); ctx.lineTo(ex, y - z * 0.1); ctx.stroke();
        circ(ex, y + z * 0.22, z * 0.36); ctx.fillStyle = MC; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = z * 0.05; ctx.stroke();
        drawGemMini(s, ex, y + z * 0.22, z * 0.27);
      }
    } else if (d === 3) {
      for (var i = 0; i < 16; i++) {
        var a = i * TAU / 16 + 0.2, bx = x + Math.cos(a) * z * 0.72, by = y + Math.sin(a) * z * 0.5;
        ctx.fillStyle = i % 2 ? MC : ML; circ(bx, by, z * 0.085); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = z * 0.04; ctx.stroke();
      }
      circ(x, y + z * 0.5, z * 0.36); ctx.fillStyle = MC; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = z * 0.05; ctx.stroke();
      drawGemMini(s, x, y + z * 0.5, z * 0.27);
    } else if (d === 4) {
      chain(x - z * 0.9, y - z * 0.8, x + z * 0.9, y - z * 0.8, z * 1.1, 18, z * 0.06, mt);
      for (var n = -1; n <= 1; n++) {
        var gx = x + n * z * 0.5, gy = y + z * 0.3 - Math.abs(n) * z * 0.27, gr = n ? z * 0.2 : z * 0.34;
        circ(gx, gy, gr * 1.3); ctx.fillStyle = MC; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = z * 0.05; ctx.stroke();
        drawGemMini(s, gx, gy, gr);
      }
    } else {
      ctx.fillStyle = MC; ctx.strokeStyle = INK; ctx.lineWidth = z * 0.06;
      ctx.beginPath(); ctx.moveTo(x - z * 0.95, y + z * 0.55);
      ctx.lineTo(x - z * 0.8, y - z * 0.1); ctx.lineTo(x - z * 0.5, y + z * 0.15); ctx.lineTo(x - z * 0.3, y - z * 0.35); ctx.lineTo(x, y - z * 0.05);
      ctx.lineTo(x + z * 0.3, y - z * 0.35); ctx.lineTo(x + z * 0.5, y + z * 0.15); ctx.lineTo(x + z * 0.8, y - z * 0.1); ctx.lineTo(x + z * 0.95, y + z * 0.55);
      ctx.quadraticCurveTo(x, y + z * 0.3, x - z * 0.95, y + z * 0.55); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = ML; ctx.lineWidth = z * 0.05; ctx.beginPath(); ctx.moveTo(x - z * 0.78, y + z * 0.38); ctx.quadraticCurveTo(x, y + z * 0.14, x + z * 0.78, y + z * 0.38); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = z * 0.05; ctx.fillStyle = '#ffffff';
      circ(x - z * 0.8, y - z * 0.16, z * 0.09); ctx.fill(); ctx.stroke(); circ(x + z * 0.8, y - z * 0.16, z * 0.09); ctx.fill(); ctx.stroke();
      circ(x - z * 0.3, y - z * 0.41, z * 0.09); ctx.fill(); ctx.stroke(); circ(x + z * 0.3, y - z * 0.41, z * 0.09); ctx.fill(); ctx.stroke();
      drawGemMini(s, x, y - z * 0.36, z * 0.32);
    }
    ctx.lineCap = 'butt';
  }
  function drawMark(x, y, s, tier) {          // the hallmark: the same stamp in the workshop, on orders and in the pawnshop
    var w = s * 2.6, h = s * 1.3;
    ctx.fillStyle = TIER_COLOR[tier]; rr(x - w / 2, y - h / 2, w, h, h * 0.3); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, s * 0.12); ctx.stroke();
    txt(TIER_MARK[tier], x, y + 1, s * 0.9, INK, 'center');
  }
  function drawIngot(m, x, y, s) {
    var mt = METALS[m];
    ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, s * 0.1);
    ctx.fillStyle = mt.d; ctx.beginPath(); ctx.moveTo(x - s, y + s * 0.45); ctx.lineTo(x - s * 0.7, y - s * 0.3); ctx.lineTo(x + s * 0.7, y - s * 0.3); ctx.lineTo(x + s, y + s * 0.45); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mt.c; ctx.beginPath(); ctx.moveTo(x - s * 0.7, y - s * 0.3); ctx.lineTo(x - s * 0.5, y - s * 0.62); ctx.lineTo(x + s * 0.5, y - s * 0.62); ctx.lineTo(x + s * 0.7, y - s * 0.3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(x - s * 0.4, y - s * 0.55, s * 0.35, s * 0.1);
    if (m === 3) { ctx.fillStyle = '#ffffff'; star4(x + s * 0.45, y - s * 0.1, s * 0.3, 0.3); }          // platinum: marked with a glint, not only by its colour
    if (m === 2) { ctx.fillStyle = INK; circ(x, y + s * 0.12, s * 0.09); ctx.fill(); }                     // rose gold: one dot
    if (m === 1) { ctx.fillStyle = INK; circ(x - s * 0.18, y + s * 0.12, s * 0.09); ctx.fill(); circ(x + s * 0.18, y + s * 0.12, s * 0.09); ctx.fill(); }   // gold: two dots
  }
  var WHEEL_COL = [['#e3cfa3', '#a88a55'], ['#c3c8d2', '#7a8292'], ['#9fdcf2', '#3f8fb0']];
  function drawWheelIcon(k, x, y, s, spin) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(spin || 0);
    ctx.fillStyle = WHEEL_COL[k][0]; circ(0, 0, s); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, s * 0.09); ctx.stroke();
    ctx.strokeStyle = WHEEL_COL[k][1]; ctx.lineWidth = Math.max(1, s * 0.07);
    for (var i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(Math.cos(i * TAU / 8) * s * 0.38, Math.sin(i * TAU / 8) * s * 0.38); ctx.lineTo(Math.cos(i * TAU / 8) * s * 0.86, Math.sin(i * TAU / 8) * s * 0.86); ctx.stroke(); }
    if (k === 2) { ctx.fillStyle = '#ffffff'; for (i = 0; i < 5; i++) star4(Math.cos(i * 1.3) * s * 0.62, Math.sin(i * 1.3) * s * 0.62, s * 0.13, i); }
    ctx.fillStyle = '#56607a'; circ(0, 0, s * 0.24); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, s * 0.09); ctx.stroke();
    ctx.restore();
  }

  /* ================= People ================= */
  var SKIN = ['#ffd9b8', '#f2c097', '#d9a06e', '#b07848', '#8a5a36'], HAIR = ['#2a2238', '#5a3a22', '#a8642a', '#e8c24a', '#c2382c', '#b9b3c4'];
  var SHIRT = ['#4fc8e8', '#ff8a3c', '#6fdc5a', '#b678ff', '#ff7aa8', '#ffd23c', '#56607a'];
  // A customer, drawn from a number. mood: 0 cross, 1 neutral, 2 pleased.
  function drawFace(seed, x, y, r, mood) {
    var skin = SKIN[Math.floor(rnd(seed, 1) * 5)], hair = HAIR[Math.floor(rnd(seed, 2) * 6)], shirt = SHIRT[Math.floor(rnd(seed, 3) * 7)], style = Math.floor(rnd(seed, 4) * 5), glasses = rnd(seed, 5) < 0.25;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2, r * 0.07);
    ctx.fillStyle = shirt; ctx.beginPath(); ctx.moveTo(x - r * 1.15, y + r * 1.75); ctx.quadraticCurveTo(x - r * 1.1, y + r * 0.85, x, y + r * 0.8); ctx.quadraticCurveTo(x + r * 1.1, y + r * 0.85, x + r * 1.15, y + r * 1.75); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (style === 1) { ctx.fillStyle = hair; rr(x - r * 1.02, y - r * 0.6, r * 2.04, r * 1.75, r * 0.5); ctx.fill(); ctx.stroke(); }             // long hair behind
    ctx.fillStyle = skin; circ(x, y, r); ctx.fill(); ctx.stroke();
    ctx.fillStyle = hair;
    if (style === 0 || style === 1) { ctx.beginPath(); ctx.arc(x, y - r * 0.1, r * 1.02, Math.PI * 1.05, Math.PI * 1.95); ctx.quadraticCurveTo(x, y - r * 0.55, x - r * 0.97, y - r * 0.25); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else if (style === 2) { ctx.beginPath(); ctx.arc(x, y - r * 0.1, r * 1.02, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath(); ctx.fill(); ctx.stroke(); circ(x, y - r * 1.15, r * 0.36); ctx.fill(); ctx.stroke(); }
    else if (style === 3) { ctx.beginPath(); ctx.arc(x, y + r * 0.25, r * 0.86, 0.15, Math.PI - 0.15); ctx.quadraticCurveTo(x, y + r * 0.35, x + r * 0.85, y + r * 0.38); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else { ctx.fillStyle = shirt; ctx.beginPath(); ctx.arc(x, y - r * 0.2, r * 1.04, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); rr(x - r * 0.2, y - r * 0.32, r * 1.5, r * 0.2, r * 0.1); ctx.fill(); ctx.stroke(); }
    ctx.fillStyle = INK; circ(x - r * 0.36, y + r * 0.02, r * 0.1); ctx.fill(); circ(x + r * 0.36, y + r * 0.02, r * 0.1); ctx.fill();
    if (glasses) { ctx.lineWidth = Math.max(1.5, r * 0.06); circ(x - r * 0.36, y + r * 0.02, r * 0.25); ctx.stroke(); circ(x + r * 0.36, y + r * 0.02, r * 0.25); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - r * 0.11, y); ctx.lineTo(x + r * 0.11, y); ctx.stroke(); }
    ctx.lineWidth = Math.max(2, r * 0.08); ctx.beginPath();
    if (mood === 2) ctx.arc(x, y + r * 0.28, r * 0.34, 0.2, Math.PI - 0.2);
    else if (mood === 0) ctx.arc(x, y + r * 0.72, r * 0.32, Math.PI + 0.35, TAU - 0.35);
    else { ctx.moveTo(x - r * 0.24, y + r * 0.48); ctx.lineTo(x + r * 0.24, y + r * 0.48); }
    ctx.stroke();
    if (mood === 0) { ctx.beginPath(); ctx.moveTo(x - r * 0.56, y - r * 0.32); ctx.lineTo(x - r * 0.2, y - r * 0.2); ctx.moveTo(x + r * 0.56, y - r * 0.32); ctx.lineTo(x + r * 0.2, y - r * 0.2); ctx.stroke(); }
    ctx.lineCap = 'butt';
  }
  function bubble(x, y, w, h, tipX) {         // speech bubble; the tip points down at tipX
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; rr(x, y + 4 * q, w, h, 16 * q); ctx.fill();
    ctx.fillStyle = '#ffffff'; rr(x, y, w, h, 16 * q); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tipX - 10 * q, y + h - 2 * q); ctx.lineTo(tipX, y + h + 14 * q); ctx.lineTo(tipX + 10 * q, y + h - 2 * q); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(tipX - 10 * q, y + h); ctx.lineTo(tipX, y + h + 14 * q); ctx.lineTo(tipX + 10 * q, y + h); ctx.stroke();
  }

  /* ================= Rooms ================= */
  // kind: 0 a room at home with the computer, 1 the pawnshop, 2 the jeweller's shop, 3 the workbench
  var ROOM = [
    { top: '#3a2f5c', bot: '#221a3a', pat: 'rgba(255,255,255,0.05)', bench: '#7a5236', edge: '#a47548', lamp: 'rgba(255,214,140,0.26)' },
    { top: '#4a2f2a', bot: '#2a1a18', pat: 'rgba(255,220,160,0.06)', bench: '#5e3a26', edge: '#8a5a38', lamp: 'rgba(255,190,110,0.28)' },
    { top: '#1f4a52', bot: '#0f2a30', pat: 'rgba(255,240,200,0.07)', bench: '#2a2238', edge: '#e8c24a', lamp: 'rgba(255,244,210,0.34)' },
    { top: '#1d3b46', bot: '#0c1519', pat: 'rgba(255,255,255,0.04)', bench: '#6a4630', edge: '#8a5e40', lamp: 'rgba(255,214,140,0.30)' }
  ];
  function benchY() { return H * (land ? 0.8 : 0.69); }
  function drawRoom(kind) {
    var rm = ROOM[kind], by = benchY(), i, j, g = ctx.createLinearGradient(0, 0, 0, by);
    g.addColorStop(0, rm.top); g.addColorStop(1, rm.bot);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, by);
    ctx.fillStyle = rm.pat;                                   // wallpaper: rows of small diamonds
    var step = 46 * q;
    for (j = 0; j * step < by; j++) for (i = -1; i * step < W + step; i++) {
      var px = i * step + (j % 2) * step / 2, py = j * step + 14 * q;
      ctx.beginPath(); ctx.moveTo(px, py - 7 * q); ctx.lineTo(px + 6 * q, py); ctx.lineTo(px, py + 7 * q); ctx.lineTo(px - 6 * q, py); ctx.closePath(); ctx.fill();
    }
    ctx.lineJoin = 'round';
    if (kind === 0) {                                         // a window on the night and a pin-board
      var wx = W * 0.08, wy = by * 0.14, ww = Math.min(W * 0.3, 150 * q), wh = by * 0.34;
      ctx.fillStyle = '#16223f'; rr(wx, wy, ww, wh, 8 * q); ctx.fill();
      ctx.fillStyle = '#fff3b0'; circ(wx + ww * 0.7, wy + wh * 0.3, ww * 0.11); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; for (i = 0; i < 8; i++) ctx.fillRect(wx + rnd(i, 1) * ww * 0.9, wy + rnd(i, 2) * wh * 0.8, 2 * q, 2 * q);
      ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 5 * q; rr(wx, wy, ww, wh, 8 * q); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
    } else if (kind === 1) {                                  // shelves of pledges and the three balls
      for (j = 0; j < 2; j++) {
        var sy = by * (0.3 + j * 0.24);
        ctx.fillStyle = '#6a4630'; ctx.fillRect(W * 0.04, sy, W * 0.92, 7 * q);
        for (i = 0; i < 7; i++) {
          var bx = W * (0.08 + i * 0.13), bh = (20 + rnd(i + j * 9, 1) * 26) * q, bw = (18 + rnd(i + j * 9, 2) * 16) * q;
          ctx.fillStyle = ['#8a94a8', '#c9a13c', '#a8608a', '#4a7d8a', '#b0604a'][Math.floor(rnd(i + j * 9, 3) * 5)];
          ctx.globalAlpha = 0.55; rr(bx, sy - bh, bw, bh, 4 * q); ctx.fill(); ctx.globalAlpha = 1;
        }
      }
      ctx.fillStyle = '#e8c24a'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q;
      for (i = -1; i <= 1; i++) { circ(W * 0.5 + i * 18 * q, by * 0.1 + (i ? 0 : 16 * q), 9 * q); ctx.fill(); ctx.stroke(); }
    } else if (kind === 2) {                                  // arches and a chandelier
      ctx.strokeStyle = 'rgba(232,194,74,0.35)'; ctx.lineWidth = 5 * q;
      for (i = 0; i < 3; i++) { var ax = W * (0.2 + i * 0.3), aw = W * 0.12; ctx.beginPath(); ctx.moveTo(ax - aw, by); ctx.lineTo(ax - aw, by * 0.4); ctx.arc(ax, by * 0.4, aw, Math.PI, 0); ctx.lineTo(ax + aw, by); ctx.stroke(); }
      ctx.strokeStyle = '#e8c24a'; ctx.lineWidth = 3 * q; ctx.beginPath(); ctx.moveTo(W * 0.5, 0); ctx.lineTo(W * 0.5, by * 0.12); ctx.stroke();
      ctx.fillStyle = '#fff3b0';
      for (i = -2; i <= 2; i++) { ctx.globalAlpha = 0.7 + 0.3 * Math.sin(tGlobal * 3 + i); star4(W * 0.5 + i * 16 * q, by * 0.14 + Math.abs(i) * 5 * q, 7 * q, 0.4); }
      ctx.globalAlpha = 1;
    } else {                                                  // the workshop: a shelf of jars along the top of the wall
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, by * 0.035, W, 5 * q);
    }
    var lx = W * (kind === 3 ? 0.43 : 0.5), lamp = ctx.createRadialGradient(lx, by * 0.45, 10, lx, by * 0.45, Math.max(W, H) * 0.62);
    lamp.addColorStop(0, rm.lamp); lamp.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = lamp; ctx.fillRect(0, 0, W, H);
    var bg = ctx.createLinearGradient(0, by, 0, H);            // the bench or the counter
    bg.addColorStop(0, rm.bench); bg.addColorStop(1, mix(rm.bench, '#000000', 0.35));
    ctx.fillStyle = bg; ctx.fillRect(0, by, W, H - by);
    ctx.fillStyle = rm.edge; ctx.fillRect(0, by, W, 7 * q);
    ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(0, by, W, 2 * q);
    ctx.fillStyle = 'rgba(0,0,0,0.13)';
    for (i = 0; i < 9; i++) ctx.fillRect(rnd(i, 1) * W, by + 14 * q + rnd(i, 2) * (H - by), (40 + rnd(i, 3) * 90) * q, 2 * q);
    var vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.45, W / 2, H / 2, Math.max(W, H) * 0.75);   // darker corners
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.38)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  }
  function drawWheel(g, on) {                 // the grinder: motor, guard and the wheel of the chosen kind
    var wr = g.r * 0.66, wx = g.x - g.r * 1.4, wy = g.y + g.r * 0.72;
    ctx.fillStyle = '#3f4658'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2, wr * 0.07); ctx.lineJoin = 'round';
    rr(wx - wr * 1.5, wy - wr * 0.3, wr * 1.5, wr * 1.5, wr * 0.2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#56607a'; rr(wx - wr * 1.3, wy - wr * 0.1, wr * 0.5, wr * 0.35, wr * 0.08); ctx.fill(); ctx.stroke();
    ctx.fillStyle = on ? '#8aff9a' : '#2f8a4a'; circ(wx - wr * 0.55, wy + wr * 0.08, wr * 0.1); ctx.fill(); ctx.stroke();
    drawWheelIcon(craft ? craft.w : 0, wx, wy, wr, tGlobal * (on ? 22 : 2));
    ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2, wr * 0.09); ctx.beginPath(); ctx.arc(wx, wy, wr * 1.1, Math.PI * 0.75, Math.PI * 1.7); ctx.stroke();
    ctx.strokeStyle = '#8a94a8'; ctx.lineWidth = Math.max(1.5, wr * 0.05); ctx.stroke();
    if (on) { spark(wx + wr * 0.78, wy - wr * 0.5, 1, '#ffd86a', 260); if (Math.random() < 0.5) spark(wx + wr * 0.78, wy - wr * 0.5, 1, '#ffffff', 200); }
  }
  function gaugeBox() {
    if (land) return { x: W * 0.72, y: H * 0.14, w: 38 * q, h: H * 0.68 };
    return { x: W - 66 * q, y: H * 0.19, w: 38 * q, h: H * 0.47 };
  }
  // The cutting gauge. The marker climbs while the finger is down; the bands show where to let go.
  function drawGauge() {
    var b = gaugeBox(), z = craft.z, p = press ? Math.max(0, Math.min(1, markerPos(press.t))) : 0, zc = zoneC(), i;
    function yy(v) { return b.y + b.h * (1 - Math.max(0, Math.min(1, v))); }
    var fr = ctx.createLinearGradient(b.x - 8 * q, 0, b.x + b.w + 8 * q, 0);                  // brass frame
    fr.addColorStop(0, '#a87a24'); fr.addColorStop(0.5, '#f6dc8a'); fr.addColorStop(1, '#8a601a');
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(b.x - 9 * q, b.y - 7 * q, b.w + 18 * q, b.h + 18 * q, 18 * q); ctx.fill();
    ctx.fillStyle = fr; rr(b.x - 8 * q, b.y - 8 * q, b.w + 16 * q, b.h + 16 * q, 18 * q); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; ctx.stroke();
    ctx.save(); rr(b.x, b.y, b.w, b.h, 11 * q); ctx.clip();
    ctx.fillStyle = '#27313f'; ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = '#c2382c'; ctx.fillRect(b.x, b.y, b.w, yy(zc + z.yu) - b.y);
    ctx.fillStyle = 'rgba(0,0,0,0.16)'; for (i = 0; i < 12; i++) ctx.fillRect(b.x, b.y + i * 14 * q, b.w, 5 * q);   // hatching in the red: not only colour says "too deep"
    ctx.fillStyle = '#27313f'; ctx.fillRect(b.x, yy(zc + z.yu), b.w, b.h);
    ctx.fillStyle = '#f0b429'; ctx.fillRect(b.x, yy(zc + z.yu), b.w, yy(zc - z.y) - yy(zc + z.yu));
    ctx.fillStyle = '#3ddc84'; ctx.fillRect(b.x, yy(zc + z.g), b.w, yy(zc - z.g) - yy(zc + z.g));
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(b.x, yy(zc) - 1.5 * q, b.w, 3 * q);
    if (p > 0) { ctx.fillStyle = 'rgba(255,255,255,0.26)'; ctx.fillRect(b.x, yy(p), b.w, b.y + b.h - yy(p)); }
    ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fillRect(b.x + 3 * q, b.y, 7 * q, b.h);               // glass
    ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; rr(b.x, b.y, b.w, b.h, 11 * q); ctx.stroke();
    ctx.strokeStyle = 'rgba(42,34,56,0.6)'; ctx.lineWidth = 1.5 * q;                                    // ticks on the frame
    for (i = 1; i < 10; i++) { ctx.beginPath(); ctx.moveTo(b.x + b.w + 1 * q, b.y + b.h * i / 10); ctx.lineTo(b.x + b.w + (i % 5 ? 4 : 7) * q, b.y + b.h * i / 10); ctx.stroke(); }
    var my = yy(p);                                          // the marker: a brass pointer and a line across
    ctx.fillStyle = '#ffffff'; ctx.fillRect(b.x, my - 1.5 * q, b.w, 3 * q);
    ctx.fillStyle = '#f6dc8a'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(b.x - 9 * q, my); ctx.lineTo(b.x - 27 * q, my - 11 * q); ctx.lineTo(b.x - 27 * q, my + 11 * q); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  function ratingColor(r) { return r === 'perfect' ? '#8affb0' : (r === 'good' ? '#ffe27a' : (r === 'crack' ? '#ff7a6a' : '#b9c4d6')); }
  function ratingText(r) { return r === 'miss' ? L.weak : L[r]; }
  function drawGrade(x, y, size) {            // the live fineness of the piece being made, and the most the grinder can give
    var p = proba(), t = tierOf(p);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(x - size * 1.55, y - size * 1.1, size * 3.1, size * 2.9, 14 * q); ctx.fill();
    txt(L.grade, x, y - size * 0.72, size * 0.4, '#cfe3ea', 'center', INK, size * 2.8);
    txt(p, x, y, size, TIER_COLOR[t], 'center', INK);
    txt('/ ' + cap(), x, y + size * 0.62, size * 0.36, '#cfe3ea', 'center', INK);
    drawMark(x, y + size * 1.25, size * 0.4, t);
  }
  function drawCraftHead() {                  // what is being made, and what the client wanted
    var pad = 10 * q, s = 26 * q, w = Math.min(190 * q, W * 0.5);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(pad, pad, w, 62 * q, 14 * q); ctx.fill();
    drawPiece(craft.d, craft.s, pad + 32 * q, pad + 33 * q, s, craft.m);
    txt(stoneName(craft.s), pad + 66 * q, pad + 20 * q, 15 * q, '#ffffff', 'left', INK, w - 74 * q);
    if (craft.req) { txt('≥', pad + 66 * q, pad + 44 * q, 15 * q, '#ffffff', 'left', INK); drawMark(pad + 104 * q, pad + 44 * q, 13 * q, craft.req[3]); }
    else pips(pad + 86 * q, pad + 44 * q, STONES[craft.s].h + 1, 4.5 * q);
  }
  function gradePos() { return land ? [W * 0.9, H * 0.28] : [W - 72 * q, 50 * q]; }
  function drawCut() {
    var g = gemBox(), on = !!press, jx = on ? (Math.random() - 0.5) * 3 * q : 0, jy = on ? (Math.random() - 0.5) * 3 * q : 0, gp = gradePos();
    drawWheel(g, on);
    var gx = g.x + jx - (on ? g.r * 0.05 : 0), gy = g.y + jy + (on ? g.r * 0.03 : 0);
    if (!gem3d(craft, gx, gy, g.r, { cur: craft.fi })) drawGem(craft.s, craft.facets, gx, gy, g.r, { outline: true, cur: craft.fi });
    drawGauge();
    drawCraftHead();
    drawGrade(gp[0], gp[1], 28 * q);
    // facets done, and the three scratches the stone can take
    var by = land ? H - 30 * q : H * 0.76, bx = land ? W * 0.4 - 50 * q : cx0;
    txt(craft.fi + ' / ' + craft.facets.length, bx, by, 24 * q, '#ffffff', 'center', INK);
    for (var i = 0; i < 3; i++) {
      var hx = land ? bx + 80 * q + i * 30 * q : bx + (i - 1) * 30 * q, hy = land ? by : by + 34 * q;
      ctx.fillStyle = i < craft.cracks ? '#c2382c' : '#3ddc84'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(hx, hy - 11 * q); ctx.lineTo(hx + 10 * q, hy); ctx.lineTo(hx, hy + 11 * q); ctx.lineTo(hx - 10 * q, hy); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (i < craft.cracks) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2 * q; ctx.beginPath(); ctx.moveTo(hx - 4 * q, hy - 4 * q); ctx.lineTo(hx + 1 * q, hy); ctx.lineTo(hx - 2 * q, hy + 5 * q); ctx.stroke(); }
    }
    if (craft.z.diff) {                        // the wrong wheel for this stone: say so the whole time
      var wy2 = land ? H * 0.1 : H * 0.83 + 34 * q, wx2 = land ? W * 0.4 : cx0;
      drawWheelIcon(craft.w, wx2 - 34 * q, wy2, 13 * q, 0); pips(wx2 - 34 * q, wy2 + 20 * q, craft.w + 1, 3.2 * q);
      txt('≠', wx2, wy2, 22 * q, '#ff7a6a', 'center', INK);
      drawGemMini(craft.s, wx2 + 34 * q, wy2, 13 * q); pips(wx2 + 34 * q, wy2 + 20 * q, STONES[craft.s].h + 1, 3.2 * q);
    }
    if (craft.lastT > 0 && craft.last) {
      var k = 1 - craft.lastT;
      ctx.globalAlpha = Math.min(1, craft.lastT * 3);
      txt(ratingText(craft.last) + (craft.last === 'perfect' && craft.streak > 1 ? ' x' + craft.streak : ''), g.x, g.y - g.r * 1.32 - k * 18 * q, 26 * q, ratingColor(craft.last), 'center', INK, W * 0.62);
      ctx.globalAlpha = 1;
    }
    if (!(save.tut & 1)) {                    // first stone: how the gauge works
      txt(L.hold, land ? W * 0.4 : cx0, land ? H * 0.1 : H * 0.9, 17 * q, '#ffffff', 'center', INK, W - 30 * q);
      var b = gaugeBox(), hy2 = b.y + b.h * (1 - zoneC());
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; ctx.lineJoin = 'round';
      var ax = b.x - 46 * q - Math.abs(Math.sin(tGlobal * 5)) * 10 * q;
      ctx.beginPath(); ctx.moveTo(ax + 14 * q, hy2); ctx.lineTo(ax - 2 * q, hy2 - 13 * q); ctx.lineTo(ax - 2 * q, hy2 - 5 * q); ctx.lineTo(ax - 18 * q, hy2 - 5 * q); ctx.lineTo(ax - 18 * q, hy2 + 5 * q); ctx.lineTo(ax - 2 * q, hy2 + 5 * q); ctx.lineTo(ax - 2 * q, hy2 + 13 * q); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }
  function drawPolish() {
    var g = gemBox(), gp = gradePos();
    if (!gem3d(craft, g.x, g.y, g.r, { shine: craft.shine })) drawGem(craft.s, craft.facets, g.x, g.y, g.r, { shine: craft.shine });
    drawCraftHead();
    drawGrade(gp[0], gp[1], 28 * q);
    var bw = Math.min(240 * q, W - 60 * q), bx = (land ? W * 0.4 : cx0) - bw / 2, by = land ? H * 0.9 : H * 0.78;
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rr(bx, by, bw, 18 * q, 9 * q); ctx.fill();
    if (craft.shine > 0.03) { ctx.fillStyle = '#ffffff'; rr(bx + 2 * q, by + 2 * q, (bw - 4 * q) * craft.shine, 14 * q, 7 * q); ctx.fill(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; rr(bx, by, bw, 18 * q, 9 * q); ctx.stroke();
    txt(L.rub, land ? W * 0.4 : cx0, by - 24 * q, 18 * q, '#ffffff', 'center', INK, W - 30 * q);
    var hx = g.x + Math.sin(tGlobal * 5) * g.r * 0.5, hy = g.y + Math.cos(tGlobal * 3.3) * g.r * 0.25;   // the cloth
    ctx.fillStyle = '#fff3d6'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; rr(hx - 22 * q, hy - 14 * q, 44 * q, 30 * q, 9 * q); ctx.globalAlpha = 0.85; ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1;
  }
  function setBox() { var w = Math.min(300 * q, W - 40 * q); return { x: cx0 - w / 2, y: H * (land ? 0.78 : 0.74), w: w, h: 34 * q }; }
  function drawSet() {
    var z = Math.min(W * 0.3, H * (land ? 0.27 : 0.2)), py = H * (land ? 0.4 : 0.4), b = setBox(), i, gp = gradePos();
    if (!piece3d(craft.d, craft.s, cx0, py, z * 1.15, craft.m, { still: true })) drawPiece(craft.d, craft.s, cx0, py, z, craft.m);
    drawCraftHead();
    drawGrade(gp[0], gp[1], 28 * q);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rr(b.x - 5 * q, b.y - 5 * q, b.w + 10 * q, b.h + 10 * q, 16 * q); ctx.fill();
    ctx.save(); rr(b.x, b.y, b.w, b.h, 12 * q); ctx.clip();
    ctx.fillStyle = '#27313f'; ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = '#f0b429'; ctx.fillRect(b.x + b.w * 0.3, b.y, b.w * 0.4, b.h);
    ctx.fillStyle = '#3ddc84'; ctx.fillRect(b.x + b.w * 0.41, b.y, b.w * 0.18, b.h);
    ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; rr(b.x, b.y, b.w, b.h, 12 * q); ctx.stroke();
    var mx = b.x + b.w * setPos(craft.setPhase);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; ctx.lineJoin = 'round';
    ctx.fillRect(mx - 2 * q, b.y - 3 * q, 4 * q, b.h + 6 * q);
    ctx.fillStyle = '#f6dc8a'; ctx.beginPath(); ctx.moveTo(mx, b.y - 5 * q); ctx.lineTo(mx - 10 * q, b.y - 22 * q); ctx.lineTo(mx + 10 * q, b.y - 22 * q); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (i = 0; i < craft.setN; i++) {         // one dot for every prong or link still to close
      ctx.fillStyle = i < craft.setI ? METALS[craft.m].c : 'rgba(0,0,0,0.4)'; circ(cx0 + (i - (craft.setN - 1) / 2) * 20 * q, b.y + b.h + 26 * q, 6.5 * q); ctx.fill();
      ctx.strokeStyle = INK; ctx.lineWidth = 2 * q; ctx.stroke();
    }
    if (!(save.tut & 4)) txt(L.tap, cx0, b.y - 42 * q, 18 * q, '#ffffff', 'center', INK, W - 30 * q);
    if (craft.lastT > 0 && craft.last) { ctx.globalAlpha = Math.min(1, craft.lastT * 3); txt(ratingText(craft.last), cx0, py - z * 1.25, 24 * q, ratingColor(craft.last), 'center', INK, W * 0.7); ctx.globalAlpha = 1; }
  }
  function bigBtn(x, y, w, h, label, fill, edge, fn, ad) {
    pill(x, y, w, h, fill, INK);
    if (ad) drawAdBadge(x + 14 * q, y + h / 2 - 14 * q * 0.9, 0.9 * q);
    txt(label, x + w / 2 + (ad ? 18 * q : 0), y + h / 2 + 1, 21 * q, '#ffffff', 'center', edge, w - (ad ? 80 : 24) * q);
    addBtn(x, y - 3 * q, w, h + 8 * q, fn);
  }
  function tick(x, y, s, ok) {                // right or wrong, by shape as well as colour
    ctx.strokeStyle = ok ? '#3fbf6a' : '#e2483c'; ctx.lineWidth = s * 0.28; ctx.lineCap = 'round'; ctx.beginPath();
    if (ok) { ctx.moveTo(x - s * 0.5, y); ctx.lineTo(x - s * 0.12, y + s * 0.42); ctx.lineTo(x + s * 0.6, y - s * 0.48); }
    else { ctx.moveTo(x - s * 0.45, y - s * 0.45); ctx.lineTo(x + s * 0.45, y + s * 0.45); ctx.moveTo(x + s * 0.45, y - s * 0.45); ctx.lineTo(x - s * 0.45, y + s * 0.45); }
    ctx.stroke(); ctx.lineCap = 'butt';
  }
  // The auction on the computer: three bidders, one at a time; taking a bid ends it, waiting loses that bid.
  function drawAuction() {
    var mw = Math.min(W - 24 * q, 360 * q), mh = Math.min(H * 0.62, 420 * q), mx = cx0 - mw / 2, my = Math.max(54 * q, H * 0.12), c = craft;
    ctx.fillStyle = '#56607a'; rr(cx0 - 40 * q, my + mh, 80 * q, 26 * q, 6 * q); ctx.fill();                 // monitor stand
    ctx.fillStyle = '#2a2238'; rr(mx - 8 * q, my - 8 * q, mw + 16 * q, mh + 16 * q, 18 * q); ctx.fill();
    ctx.fillStyle = '#eef3fb'; rr(mx, my, mw, mh, 10 * q); ctx.fill();
    ctx.fillStyle = '#ff7aa8'; rr(mx, my, mw, 30 * q, 10 * q); ctx.fill(); ctx.fillRect(mx, my + 14 * q, mw, 16 * q);       // the invented web shop
    ctx.fillStyle = '#ffffff'; star4(mx + 18 * q, my + 15 * q, 9 * q, 0.4); txt('Błyskotka.shop', mx + 34 * q, my + 16 * q, 14 * q, '#ffffff', 'left', null, mw - 110 * q);
    txt((c.bi + 1) + '/3', mx + mw - 12 * q, my + 16 * q, 14 * q, '#ffffff', 'right');
    var z = Math.min(mw * 0.2, mh * 0.16);
    drawPiece(c.d, c.s, mx + mw * 0.27, my + 42 * q + z, z, c.m);
    txt(stoneName(c.s), mx + mw * 0.72, my + 54 * q, 15 * q, INK, 'center', null, mw * 0.46);
    drawMark(mx + mw * 0.72, my + 82 * q, 15 * q, c.tier);
    if (c.fresh) txt(L.fresh, mx + mw * 0.72, my + 110 * q, 15 * q, '#ff7aa8', 'center');
    var by = my + 52 * q + z * 2, bh = Math.max(96 * q, mh - (by - my) - 76 * q);                               // the bid
    ctx.fillStyle = '#ffffff'; rr(mx + 10 * q, by, mw - 20 * q, bh, 12 * q); ctx.fill(); ctx.strokeStyle = '#c9d2e2'; ctx.lineWidth = 2 * q; ctx.stroke();
    var fr = Math.min(26 * q, bh * 0.24);
    drawFace(c.id * 7 + c.bi * 13 + 5, mx + 24 * q + fr, by + bh * 0.42, fr, 1);
    coinText(bidNow(), mx + mw * 0.62, by + bh * 0.36, 30 * q, INK, mw * 0.5);
    var k = c.bids[c.bi], word = k >= 1.08 ? '▲' : (k <= 0.92 ? '▼' : '●');                 // above, below or about what the piece is worth
    txt(word, mx + mw - 30 * q, by + bh * 0.36, 20 * q, k >= 1.08 ? '#3fbf6a' : (k <= 0.92 ? '#e2483c' : '#8a94a8'), 'center');
    var tw = mw - 44 * q, tk = Math.max(0, c.bidT / BID_TIME);
    ctx.fillStyle = '#dfe5f0'; rr(mx + 22 * q, by + bh - 22 * q, tw, 10 * q, 5 * q); ctx.fill();
    ctx.fillStyle = tk > 0.3 ? '#4fc8e8' : '#e2483c'; if (tk > 0.02) { rr(mx + 22 * q, by + bh - 22 * q, tw * tk, 10 * q, 5 * q); ctx.fill(); }
    var bw = (mw - 30 * q) / 2, y2 = my + mh - 62 * q, last = c.bi >= 2;
    bigBtn(last ? cx0 - bw / 2 : mx + 10 * q, y2, bw, 50 * q, L.sellb, '#3fbf6a', '#1f6a3a', acceptBid, false);
    if (!last) bigBtn(mx + 20 * q + bw, y2, bw, 50 * q, L.wait + '  ▶', '#8a94a8', INK, nextBid, false);
  }
  function drawResult() {
    var z = Math.min(W * 0.28, H * (land ? 0.24 : 0.17)), py = H * (land ? 0.34 : 0.3), i, c = craft;
    ctx.save(); ctx.translate(cx0, py); ctx.rotate(tGlobal * 0.3);
    ctx.fillStyle = 'rgba(255,236,170,0.10)';
    for (i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, z * 2.2, i * TAU / 10, i * TAU / 10 + 0.28); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    if (!piece3d(c.d, c.s, cx0, py, z * 1.15, c.m)) drawPiece(c.d, c.s, cx0, py, z, c.m);
    if (c.fresh) txt(L.fresh, cx0 + z * 1.05, py - z * 0.95, 20 * q, '#ff7aa8', 'center', '#ffffff');
    var y = py + z * 1.35;
    txt(L.grade + '  ' + proba(), cx0, y, 24 * q, TIER_COLOR[c.tier], 'center', INK, W - 40 * q);
    drawMark(cx0, y + 36 * q, 20 * q, c.tier);
    if (c.mode === 2) {                        // the client, and what they think of stone, metal and fineness
      var fr = 30 * q, fx = land ? W * 0.16 : 46 * q, fy = land ? H * 0.34 : py - z * 0.2, r = c.req;
      drawFace(r[4], fx, fy, fr, c.mood);
      var cx2 = cx0 - 62 * q, cy2 = y + 74 * q;
      drawGemMini(r[1], cx2, cy2, 12 * q); tick(cx2 + 22 * q, cy2, 12 * q, c.okS);
      drawIngot(r[2], cx2 + 58 * q, cy2 + 3 * q, 13 * q); tick(cx2 + 82 * q, cy2, 12 * q, c.okM);
      drawMark(cx2 + 118 * q, cy2, 11 * q, r[3]); tick(cx2 + 146 * q, cy2, 12 * q, c.okT);
    }
    coinText('+' + fmt(Math.round(c.value * coinShow) * (c.doubled ? 2 : 1)), cx0, y + (c.mode === 2 ? 112 : 82) * q, 30 * q, '#ffe27a', W - 80 * q);
    var bw = Math.min(250 * q, W - 40 * q), bx = cx0 - bw / 2, by = Math.min(H - 126 * q, y + (c.mode === 2 ? 146 : 116) * q);
    bigBtn(bx, by, bw, 52 * q, L.sell, '#3fbf6a', '#1f6a3a', collect, false);
    if (!c.doubled && rewardedAvailable()) bigBtn(bx, by + 62 * q, bw, 52 * q, 'x2  +' + fmt(c.value), '#ff8a3c', '#8a3a10', askDouble, true);
  }
  function drawGemPart(s, f, x, y, r) {       // one loose piece of a broken stone
    var st = STONES[s];
    facetPath(f, x, y, r, !f.done, 3);
    ctx.fillStyle = f.done ? mix(st.d, st.c, 0.6) : mix(st.d, '#8f7d68', 0.78); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, r * 0.025); ctx.lineJoin = 'round'; ctx.stroke();
  }
  function drawBroken() {
    var g = gemBox(), i, k = Math.min(1, stateT * 2.5);
    g.x = cx0; g.y = H * 0.36;
    for (i = 0; i < craft.facets.length; i++) {                 // the stone falls apart
      var f = craft.facets[i];
      ctx.save(); ctx.translate(f.cx * g.r * k * 0.45, f.cy * g.r * k * 0.45 + k * k * 8 * q); ctx.rotate((rnd(i, 3) - 0.5) * k * 0.6);
      drawGemPart(craft.s, f, g.x, g.y, g.r);
      ctx.restore();
    }
    txt(L.broken, cx0, g.y + g.r * 1.75, 26 * q, '#ff7a6a', 'center', INK, W - 40 * q);
    var bw = Math.min(250 * q, W - 40 * q), bx = cx0 - bw / 2, by = Math.min(H - 126 * q, g.y + g.r * 1.75 + 40 * q);
    bigBtn(bx, by, bw, 52 * q, L.next, '#56607a', INK, leaveBroken, false);
    if (!craft.saved && rewardedAvailable()) {
      pill(bx, by + 62 * q, bw, 52 * q, '#ff8a3c', INK);
      drawAdBadge(bx + 14 * q, by + 62 * q + 13 * q, 0.9 * q);
      drawGemMini(craft.s, bx + bw / 2 + 4 * q, by + 88 * q, 15 * q);
      txt('+', bx + bw / 2 + 32 * q, by + 89 * q, 24 * q, '#ffffff', 'center', '#8a3a10');
      addBtn(bx, by + 59 * q, bw, 60 * q, askSaveStone);
    }
  }

  /* ================= Choosing stone, metal, design and wheel ================= */
  function closeX(x, y, s, fn) {
    ctx.fillStyle = '#e2483c'; rr(x, y, s, s, 14 * q); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5 * q; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + s * 0.32, y + s * 0.32); ctx.lineTo(x + s * 0.68, y + s * 0.68); ctx.moveTo(x + s * 0.68, y + s * 0.32); ctx.lineTo(x + s * 0.32, y + s * 0.68); ctx.stroke(); ctx.lineCap = 'butt';
    addBtn(x - 5 * q, y - 5 * q, s + 10 * q, s + 10 * q, fn);
  }
  function drawPick() {
    var rows = pickRows(), pad = 10 * q, top, i, k, labels = { s: L.stone, m: L.metal, d: L.design, w: L.wheel }, gap = 8 * q;
    closeX(W - 56 * q, pad, 46 * q, function () { sfx.click(); enterHub(); });
    if (pick.mode === 2) {                    // the client and what they asked for
      var r = pick.req, fr = Math.min(34 * q, H * 0.06), bw = Math.min(190 * q, W - 150 * q), bh = 74 * q;
      drawFace(r[4], pad + fr + 6 * q, pad + fr + 30 * q, fr, 1);
      bubble(pad + fr * 2 + 22 * q, pad, bw, bh, pad + fr * 2 + 34 * q);
      drawPiece(r[0], r[1], pad + fr * 2 + 22 * q + 40 * q, pad + bh / 2 + 2 * q, 26 * q, r[2]);
      txt('≥', pad + fr * 2 + 22 * q + 84 * q, pad + bh / 2, 17 * q, INK, 'left'); drawMark(pad + fr * 2 + 22 * q + bw - 46 * q, pad + bh / 2, 14 * q, r[3]);
      top = pad + bh + 26 * q;
    } else {                                  // the rough stone that was bought
      drawRough(pick.s, pad + 34 * q, pad + 34 * q, 26 * q);
      txt(stoneName(pick.s), pad + 72 * q, pad + 24 * q, 17 * q, '#ffffff', 'left', INK, W - 150 * q);
      pips(pad + 92 * q, pad + 48 * q, STONES[pick.s].h + 1, 5 * q);
      top = pad + 72 * q;
    }
    // Every row gets an area: side by side on a wide screen, stacked on a tall one. Options wrap onto more
    // lines before they get smaller than a comfortable touch target.
    var bot = H - (land ? 70 : 96) * q, n = rows.length, areas = [], lines = [], per = [], wsum = 0;
    // the piece being made, in 3D, turning (before a design is chosen: the rough stone): above the options on a tall
    // screen, beside them on a wide one
    var x0p = pad, wp = W - 2 * pad, pvs = g3init() ? (land ? Math.min(W * 0.28, (bot - top) * 0.9) : Math.min((bot - top) * 0.3, W * 0.62)) : 0;
    if (pvs > 0) {
      var pcx = land ? pad + pvs / 2 + 6 * q : cx0, pcy = land ? (top + bot) / 2 : top + pvs / 2;
      var halo = ctx.createRadialGradient(pcx, pcy, 4, pcx, pcy, pvs * 0.6); halo.addColorStop(0, 'rgba(255,240,200,0.22)'); halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo; ctx.fillRect(pcx - pvs, pcy - pvs, pvs * 2, pvs * 2);
      var ps = pick.s >= 0 ? pick.s : (pick.req ? pick.req[1] : 0), pm = pick.m >= 0 ? pick.m : 0;
      if (pick.d >= 0) piece3d(pick.d, ps, pcx, pcy, pvs * 0.36, pm); else rough3d(ps, pcx, pcy, pvs * 0.3);
      if (land) { x0p = pad + pvs + 16 * q; wp = W - x0p - pad; } else top += pvs;
    }
    var aw = land ? (wp - (n - 1) * 10 * q) / n : wp, use3d = pvs > 0, objs = [];
    for (i = 0; i < n; i++) {
      var cnt = rows[i].n.length, maxPer = Math.max(1, Math.floor((aw + gap) / (48 * q + gap)));
      lines[i] = Math.ceil(cnt / maxPer); per[i] = Math.ceil(cnt / lines[i]); wsum += lines[i] + 0.7;
    }
    var yy = top;
    for (i = 0; i < n; i++) {
      var ah = land ? bot - top : (bot - top) * (lines[i] + 0.7) / wsum;
      areas.push({ x: land ? x0p + i * (aw + 10 * q) : x0p, y: land ? top : yy, w: aw, h: ah });
      yy += ah;
    }
    for (i = 0; i < n; i++) {
      var row = rows[i], a = areas[i], extra = row.key === 's' ? 15 * q : 4 * q;
      var bs = Math.min(60 * q, (a.w - (per[i] - 1) * gap) / per[i], (a.h - 24 * q) / lines[i] - extra - 6 * q);
      var blockH = lines[i] * (bs + extra + 6 * q), y0 = a.y + 22 * q + Math.max(0, (a.h - 24 * q - blockH) * 0.4);
      txt(labels[row.key], a.x + a.w / 2, y0 - 10 * q, 15 * q, i === pick.row ? '#ffe27a' : '#cfe3ea', 'center', INK, a.w - 10 * q);
      for (k = 0; k < row.n.length; k++) {
        var v = row.n[k], ln = Math.floor(k / per[i]), inLine = Math.min(per[i], row.n.length - ln * per[i]), col = k - ln * per[i];
        var bx = a.x + a.w / 2 - (inLine * bs + (inLine - 1) * gap) / 2 + col * (bs + gap), byy = y0 + ln * (bs + extra + 6 * q), sel = pick[row.key] === v, mx = bx + bs / 2, my = byy + bs / 2;
        var hint = false;                      // first time: what fits is pointed out
        if (!(save.tut & 8) && pick[row.key] < 0) {
          if (row.key === 'w') hint = pick.s >= 0 ? v === Math.min(save.wt - 1, STONES[pick.s].h) : false;
          else if (pick.mode === 2 && row.key === 's') hint = v === pick.req[1];
          else if (pick.mode === 2 && row.key === 'm') hint = v === pick.req[2];
        }
        if (use3d) {                           // in 3D: the thing itself on a stand; only its price and hardness are written under it
          objs.push({ k: row.key, v: v, x: mx, y: my, s: bs, sel: sel, hint: hint });
          if (row.key === 's') { pips(mx, byy + bs + 1 * q, STONES[v].h + 1, bs * 0.05); if (STONES[v].cost) txt('-' + fmt(STONES[v].cost), mx, byy + bs + 12 * q, 11 * q, save.coins >= STONES[v].cost ? '#ffffff' : '#ff8a7a', 'center', INK, bs + gap); }
          else if (row.key === 'w') pips(mx, byy + bs + 2 * q, v + 1, bs * 0.05);
          if (sel) tick(bx + bs - 4 * q, byy + 6 * q, 8 * q, true);
        } else {
        ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(bx, byy + 4 * q, bs, bs, 14 * q); ctx.fill();
        ctx.fillStyle = sel ? '#fff3b0' : '#f3f1fb'; rr(bx, byy, bs, bs, 14 * q); ctx.fill();
        ctx.strokeStyle = sel ? '#e8a020' : INK; ctx.lineWidth = (sel ? 5 : 2.5) * q; ctx.stroke();
        if (sel) tick(bx + bs - 7 * q, byy + 8 * q, 8 * q, true);                    // chosen: a tick, not only the colour of the frame
        if (hint) { ctx.strokeStyle = 'rgba(255,255,255,' + (0.5 + 0.5 * Math.sin(tGlobal * 7)).toFixed(2) + ')'; ctx.lineWidth = 4 * q; rr(bx - 4 * q, byy - 4 * q, bs + 8 * q, bs + 8 * q, 17 * q); ctx.stroke(); }
        if (row.key === 's') { drawGemMini(v, mx, my - bs * 0.1, bs * 0.27); pips(mx, byy + bs - 9 * q, STONES[v].h + 1, bs * 0.055); if (STONES[v].cost) txt('-' + fmt(STONES[v].cost), mx, byy + bs + 9 * q, 11 * q, save.coins >= STONES[v].cost ? '#ffe27a' : '#ff7a6a', 'center', INK, bs + 6 * q); }
        else if (row.key === 'm') drawIngot(v, mx, my + bs * 0.05, bs * 0.3);
        else if (row.key === 'd') drawPiece(v, pick.s >= 0 ? pick.s : 0, mx, my, bs * 0.36, pick.m >= 0 ? pick.m : 0);
        else { drawWheelIcon(v, mx, my - bs * 0.1, bs * 0.27, 0); pips(mx, byy + bs - 9 * q, v + 1, bs * 0.055); }
        }
        (function (key, val, ri) { addBtn(bx - 3 * q, byy - 3 * q, bs + 6 * q, bs + 6 * q, function () { pick.row = ri; pickSet(key, val); }); })(row.key, v, i);
      }
    }
    var ready = pickReady() && save.coins >= STONES[pick.s].cost, sw = Math.min(240 * q, W - 40 * q);
    if (!(save.tut & 8) && !land) txt(L.match, cx0, H - 78 * q, 15 * q, '#ffffff', 'center', INK, W - 30 * q);
    if (use3d) {                                // the stands, the things and the start slab, all in one 3D pass; the word on the slab stays flat
      pick3d(objs, { x: cx0 - sw / 2, y: H - 62 * q, w: sw, h: 50 * q, ready: ready });
      objs.forEach(function (o) { if (o.sel) tick(o.x + o.s / 2 - 4 * q, o.y - o.s / 2 + 6 * q, 8 * q, true); });
      txt(L.start, cx0, H - 62 * q + 25 * q, 22 * q, '#ffffff', 'center', ready ? '#1f6a3a' : '#4a5060', sw - 20 * q);
      addBtn(cx0 - sw / 2, H - 62 * q, sw, 50 * q, startPick);
    } else bigBtn(cx0 - sw / 2, H - 62 * q, sw, 50 * q, L.start, ready ? '#3fbf6a' : '#8a94a8', ready ? '#1f6a3a' : INK, startPick, false);
  }

  /* ================= Pawnshop screen ================= */
  function drawTest(i, x, y, s) {             // what one of the three tests shows
    var done = pawn.tests[i], run = pawn.run === i, st = STONES[pawn.s], mt = METALS[pawn.m], k, ok = i === 0 ? !pawn.fs : !pawn.fm;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(x, y + 4 * q, s, s, 14 * q); ctx.fill();
    ctx.fillStyle = done ? '#ffffff' : '#f3f1fb'; rr(x, y, s, s, 14 * q); ctx.fill();
    ctx.strokeStyle = pawn.out && done ? (ok ? '#3fbf6a' : '#e2483c') : INK; ctx.lineWidth = (pawn.out && done ? 5 : 2.5) * q; ctx.stroke();
    var cx = x + s / 2, cy = y + s / 2;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (run) { for (k = 0; k < 3; k++) { ctx.fillStyle = INK; ctx.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(tGlobal * 8 - k)); circ(cx + (k - 1) * s * 0.2, cy, s * 0.06); ctx.fill(); } ctx.globalAlpha = 1; }
    else if (!done) {                         // the tool, waiting to be used
      ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2, s * 0.05);
      if (i === 0) { ctx.beginPath(); ctx.moveTo(cx + s * 0.1, cy + s * 0.1); ctx.lineTo(cx + s * 0.28, cy + s * 0.28); ctx.lineWidth = s * 0.11; ctx.stroke(); ctx.lineWidth = Math.max(2, s * 0.05); ctx.fillStyle = '#9fe6ff'; circ(cx - s * 0.06, cy - s * 0.06, s * 0.22); ctx.fill(); ctx.stroke(); }
      else if (i === 1) { ctx.fillStyle = '#c8ccd6'; rr(cx - s * 0.3, cy + s * 0.12, s * 0.6, s * 0.14, s * 0.04); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy + s * 0.1, s * 0.3, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx, cy + s * 0.1); ctx.lineTo(cx - s * 0.12, cy - s * 0.12); ctx.stroke(); }
      else { ctx.fillStyle = '#b8f0c8'; rr(cx - s * 0.16, cy - s * 0.08, s * 0.32, s * 0.36, s * 0.06); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#56607a'; rr(cx - s * 0.08, cy - s * 0.26, s * 0.16, s * 0.2, s * 0.03); ctx.fill(); ctx.stroke(); }
    } else if (i === 0) {                     // loupe: needles in a real stone, round bubbles in glass
      ctx.save(); circ(cx, cy, s * 0.38); ctx.clip();
      ctx.fillStyle = mix(st.c, '#ffffff', 0.3); ctx.fillRect(x, y, s, s);
      ctx.fillStyle = mix(st.d, st.c, 0.5); ctx.beginPath(); ctx.moveTo(x, y + s); ctx.lineTo(x + s, y); ctx.lineTo(x + s, y + s); ctx.closePath(); ctx.fill();
      if (pawn.fs) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(1.5, s * 0.03); ctx.fillStyle = 'rgba(255,255,255,0.45)'; for (k = 0; k < 3; k++) { circ(cx + (rnd(pawn.face, k) - 0.5) * s * 0.42, cy + (rnd(pawn.face, k + 3) - 0.5) * s * 0.42, s * (0.05 + 0.03 * k)); ctx.fill(); ctx.stroke(); } }
      else { ctx.strokeStyle = 'rgba(42,34,56,0.55)'; ctx.lineWidth = Math.max(1, s * 0.018); for (k = 0; k < 3; k++) { var nx = cx + (rnd(pawn.face, k) - 0.5) * s * 0.4, ny = cy + (rnd(pawn.face, k + 3) - 0.5) * s * 0.4; ctx.beginPath(); ctx.moveTo(nx - s * 0.09, ny - s * 0.04); ctx.lineTo(nx + s * 0.09, ny + s * 0.04); ctx.stroke(); } }
      ctx.restore();
      ctx.strokeStyle = INK; ctx.lineWidth = Math.max(2, s * 0.05); circ(cx, cy, s * 0.38); ctx.stroke();
    } else if (i === 1) {                     // scale: the pointer has to reach the marked band
      ctx.strokeStyle = '#c8ccd6'; ctx.lineWidth = s * 0.09; ctx.beginPath(); ctx.arc(cx, cy + s * 0.2, s * 0.34, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      ctx.strokeStyle = '#3ddc84'; ctx.beginPath(); ctx.arc(cx, cy + s * 0.2, s * 0.34, Math.PI * 1.62, Math.PI * 1.82); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, s * 0.025);
      ctx.beginPath(); ctx.arc(cx, cy + s * 0.2, s * 0.4, Math.PI * 1.62, Math.PI * 1.82); ctx.stroke();
      var an = Math.PI * (pawn.fm ? 1.32 : 1.72);
      ctx.lineWidth = Math.max(2.5, s * 0.05); ctx.beginPath(); ctx.moveTo(cx, cy + s * 0.2); ctx.lineTo(cx + Math.cos(an) * s * 0.33, cy + s * 0.2 + Math.sin(an) * s * 0.33); ctx.stroke();
      ctx.fillStyle = INK; circ(cx, cy + s * 0.2, s * 0.05); ctx.fill();
    } else {                                  // acid: a real streak stays bright, plating fizzes and goes dull and pitted
      ctx.fillStyle = '#3f4658'; rr(cx - s * 0.36, cy - s * 0.2, s * 0.72, s * 0.4, s * 0.06); ctx.fill();
      ctx.fillStyle = pawn.fm ? '#7a8a62' : mt.c; rr(cx - s * 0.28, cy - s * 0.07, s * 0.56, s * 0.14, s * 0.07); ctx.fill();
      if (pawn.fm) { ctx.fillStyle = '#d8f0b8'; for (k = 0; k < 6; k++) { circ(cx - s * 0.24 + k * s * 0.095, cy - s * 0.1 - Math.abs(Math.sin(tGlobal * 4 + k)) * s * 0.1, s * 0.03); ctx.fill(); } ctx.fillStyle = INK; for (k = 0; k < 5; k++) { circ(cx - s * 0.2 + k * s * 0.1, cy + (k % 2 ? 0.02 : -0.02) * s, s * 0.018); ctx.fill(); } }
      else { ctx.fillStyle = 'rgba(255,255,255,0.8)'; rr(cx - s * 0.22, cy - s * 0.05, s * 0.2, s * 0.04, s * 0.02); ctx.fill(); star4(cx + s * 0.18, cy - s * 0.02, s * 0.07, 0.4); }
    }
    ctx.lineCap = 'butt';
    if (!done && !run && !pawn.out) addBtn(x - 3 * q, y - 3 * q, s + 6 * q, s + 6 * q, function () { pawnTest(i); });
  }
  function drawPawn() {
    var pad = 10 * q, p = pawn, fr = Math.min(40 * q, H * 0.07), i;
    var mood = p.out === 'gone' ? 0 : (p.out ? (p.gain > 0 ? 1 : (p.out === 'fake' ? 0 : 1)) : 1);
    drawFace(p.face, land ? W * 0.14 : pad + fr + 8 * q, land ? H * 0.3 : pad + fr + 34 * q, fr, mood);
    var pk = Math.max(0, p.pat / p.patMax), pw = Math.min(200 * q, W * 0.5);                 // how long the customer will wait
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rr(cx0 - pw / 2, pad + 4 * q, pw, 12 * q, 6 * q); ctx.fill();
    ctx.fillStyle = pk > 0.3 ? '#4fc8e8' : '#e2483c'; if (pk > 0.02) { rr(cx0 - pw / 2, pad + 4 * q, pw * pk, 12 * q, 6 * q); ctx.fill(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 2 * q; rr(cx0 - pw / 2, pad + 4 * q, pw, 12 * q, 6 * q); ctx.stroke();
    if (!panel) helpBtn(W - pad - 40 * q, pad, 40 * q);
    var z = Math.min(W * 0.26, H * (land ? 0.2 : 0.15)), py = land ? H * 0.32 : H * 0.27, px = land ? W * 0.4 : cx0 + 24 * q;
    ctx.fillStyle = '#5a2238'; rr(px - z * 1.3, py - z * 1.15, z * 2.6, z * 2.4, 18 * q); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; ctx.stroke();      // velvet tray
    if (!piece3d(p.d, p.s, px, py, z, p.m, { still: true })) drawPiece(p.d, p.s, px, py, z, p.m);
    drawMark(px + z * 0.85, py + z * 1.0, 13 * q, p.tier);
    coinText(p.ask, land ? W * 0.72 : px, land ? H * 0.2 : py + z * 1.55, 24 * q, '#ffffff', W * 0.4);
    var ts = Math.min(104 * q, (W - 2 * pad - 24 * q) / 3, H * 0.17), tx = cx0 - (ts * 3 + 24 * q) / 2, ty = land ? H * 0.56 : Math.max(py + z * 1.55 + 26 * q, H * 0.5);
    for (i = 0; i < 3; i++) drawTest(i, tx + i * (ts + 12 * q), ty, ts);
    var bw = Math.min(170 * q, (W - 3 * pad) / 2), by = Math.min(H - 64 * q, ty + ts + 28 * q);
    if (!p.out) {
      var can = save.coins >= p.ask;
      bigBtn(cx0 - bw - 5 * q, by, bw, 52 * q, L.buy, can ? '#3fbf6a' : '#8a94a8', can ? '#1f6a3a' : INK, pawnBuy, false);
      bigBtn(cx0 + 5 * q, by, bw, 52 * q, L.refuse, '#e2483c', '#7a1a14', pawnRefuse, false);
    } else {
      var word = p.out === 'gone' ? '...' : (p.out === 'fake' ? L.fake : L.real), col = p.out === 'fake' ? '#ff7a6a' : '#8affb0';
      txt(word + (p.gain ? '  ' + (p.gain > 0 ? '+' : '-') + fmt(Math.abs(p.gain)) : ''), cx0, by + 12 * q, 26 * q, p.out === 'gone' ? '#cfe3ea' : col, 'center', INK, W - 30 * q);
      bigBtn(cx0 - bw / 2, by + 34 * q > H - 60 * q ? H - 58 * q : by + 34 * q, bw, 48 * q, L.next, '#56607a', INK, pawnLeave, false);
    }
  }

  /* ================= The place: computer, pawnshop, jeweller ================= */
  function anyShop() {
    var i;
    if (save.sl < NS && save.coins >= STONE_UNLOCK[save.sl]) return true;
    if (save.dl < ND && save.coins >= DESIGN_UNLOCK[save.dl]) return true;
    if (save.wt < 3 && save.coins >= WHEEL_KIND_COST[save.wt]) return true;
    for (i = 0; i < 4; i++) if (save.tl[i] < TOOL_MAXES[i] && save.coins >= toolCost(i)) return true;
    return false;
  }
  function iconBtn(x, y, s, fill, kind, badge, fn) {
    pill(x, y, s, s, fill, INK);
    ctx.save(); ctx.translate(x + s / 2, y + s / 2); ctx.scale(s / 60, s / 60);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (kind === 0) {                         // tools: a hammer
      ctx.save(); ctx.rotate(-0.7); rr(-4, -6, 8, 30, 3); ctx.fill(); ctx.stroke(); rr(-14, -18, 28, 14, 4); ctx.fill(); ctx.stroke(); ctx.restore();
    } else {                                  // album: an open book
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.quadraticCurveTo(-12, -20, -22, -14); ctx.lineTo(-22, 14); ctx.quadraticCurveTo(-12, 8, 0, 14);
      ctx.quadraticCurveTo(12, 8, 22, 14); ctx.lineTo(22, -14); ctx.quadraticCurveTo(12, -20, 0, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, 14); ctx.stroke();
    }
    ctx.restore();
    if (badge) { ctx.fillStyle = '#e2483c'; circ(x + s - 6 * q, y + 6 * q, 10 * q); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; ctx.stroke(); txt('!', x + s - 6 * q, y + 7 * q, 14 * q, '#ffffff', 'center'); }
    addBtn(x - 3 * q, y - 3 * q, s + 6 * q, s + 6 * q, fn);
  }
  function drawToolIcon(i, x, y, s) {       // 0 grinder, 1 grip, 2 loupe, 3 cloth
    ctx.save(); ctx.translate(x, y); ctx.scale(s / 20, s / 20); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    if (i === 0) {
      ctx.fillStyle = '#3f4658'; rr(-16, -4, 20, 20, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#c8ccd6'; circ(6, 0, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#56607a'; circ(6, 0, 4); ctx.fill(); ctx.stroke();
    } else if (i === 1) {
      ctx.fillStyle = '#8a94a8'; rr(-15, -4, 9, 20, 2.5); ctx.fill(); ctx.stroke(); rr(6, -4, 9, 20, 2.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#56607a'; rr(-17, 12, 34, 6, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#9fe6ff'; ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(7, -6); ctx.lineTo(0, 6); ctx.lineTo(-7, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (i === 2) {
      ctx.beginPath(); ctx.moveTo(6, 6); ctx.lineTo(16, 16); ctx.lineWidth = 6; ctx.stroke(); ctx.lineWidth = 2.6;
      ctx.fillStyle = '#9fe6ff'; circ(-3, -3, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.7)'; circ(-7, -7, 3.5); ctx.fill();
    } else {
      ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.moveTo(-15, -10); ctx.lineTo(13, -14); ctx.lineTo(16, 10); ctx.lineTo(-12, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#e2a84a'; ctx.beginPath(); ctx.moveTo(-8, -3); ctx.lineTo(9, -6); ctx.moveTo(-6, 5); ctx.lineTo(10, 3); ctx.stroke();
    }
    ctx.restore();
  }
  function lockIcon(x, y, s) {
    ctx.strokeStyle = INK; ctx.lineWidth = s * 0.2; ctx.beginPath(); ctx.arc(x, y - s * 0.25, s * 0.34, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#e8c24a'; rr(x - s * 0.55, y - s * 0.25, s * 1.1, s * 0.85, s * 0.16); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = s * 0.12; ctx.stroke();
    ctx.fillStyle = INK; circ(x, y + s * 0.12, s * 0.12); ctx.fill();
  }
  /* ================= The places: a room at home, the pawnshop, the jeweller's shop, and the street between them ================= */
  // Scenes are drawn in "room units" around the middle of the floor line: SX / SY turn them into pixels.
  var scn = { sc: 1, fy: 0, spread: 1 };
  function sceneSetup() { scn.sc = land ? H / 570 : Math.min(W / 375, H / 700); scn.fy = H * (land ? 0.67 : 0.6); scn.spread = land ? Math.min(2.1, W / (375 * scn.sc)) : 1; }
  function SX(v) { return cx0 + v * scn.sc * scn.spread; }
  function SY(v) { return scn.fy + v * scn.sc; }
  function bounceArrow(x, y) {                 // "something to do here"
    var s = scn.sc, ay = y - Math.abs(Math.sin(tGlobal * 5)) * 10 * s;
    ctx.fillStyle = '#ffe27a'; ctx.strokeStyle = INK; ctx.lineWidth = 3 * s; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x, ay + 16 * s); ctx.lineTo(x - 14 * s, ay); ctx.lineTo(x - 6 * s, ay); ctx.lineTo(x - 6 * s, ay - 16 * s); ctx.lineTo(x + 6 * s, ay - 16 * s); ctx.lineTo(x + 6 * s, ay); ctx.lineTo(x + 14 * s, ay); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  function wallAndFloor(top, bot, floorA, floorB, stripe) {
    var g = ctx.createLinearGradient(0, 0, 0, scn.fy), i, s = scn.sc;
    g.addColorStop(0, top); g.addColorStop(1, bot);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, scn.fy);
    ctx.fillStyle = stripe;                                   // wallpaper stripes
    for (i = -12; i <= 12; i++) ctx.fillRect(cx0 + i * 46 * s - 9 * s, 0, 18 * s, scn.fy);
    var fg = ctx.createLinearGradient(0, scn.fy, 0, H);
    fg.addColorStop(0, floorA); fg.addColorStop(1, floorB);
    ctx.fillStyle = fg; ctx.fillRect(0, scn.fy, W, H - scn.fy);
    ctx.strokeStyle = 'rgba(0,0,0,0.16)'; ctx.lineWidth = 2 * s;              // floor boards run towards the viewer
    for (i = -9; i <= 9; i++) { ctx.beginPath(); ctx.moveTo(cx0 + i * 40 * s, scn.fy); ctx.lineTo(cx0 + i * 130 * s, H); ctx.stroke(); }
    ctx.fillStyle = mix(bot, '#000000', 0.35); ctx.fillRect(0, scn.fy - 9 * s, W, 9 * s);      // skirting board
    ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fillRect(0, scn.fy - 9 * s, W, 2 * s);
  }
  function vignette() {
    var vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.45, W / 2, H / 2, Math.max(W, H) * 0.78);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.42)');
    ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  }
  function lampGlow(x, y, r, col) { var g = ctx.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
  function box(x, y, w, h, r, fill) { ctx.fillStyle = fill; rr(x, y, w, h, r); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * scn.sc; ctx.lineJoin = 'round'; ctx.stroke(); }

  // ---- Home: the room where it all starts. The computer is the web shop; the bench holds the grinder. ----
  function drawHome() {
    var s = scn.sc, j = save.job[0], i;
    wallAndFloor('#4a3f78', '#2c2450', '#8a5e3e', '#4a2f1e', 'rgba(255,255,255,0.035)');
    // window on the night
    var wx = SX(-150), wy = SY(-345), ww = 112 * s, wh = 132 * s;
    ctx.fillStyle = '#15203c'; ctx.fillRect(wx, wy, ww, wh);
    ctx.fillStyle = '#fff3b0'; circ(wx + ww * 0.68, wy + wh * 0.3, 13 * s); ctx.fill();
    ctx.fillStyle = '#15203c'; circ(wx + ww * 0.62, wy + wh * 0.27, 11 * s); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; for (i = 0; i < 9; i++) ctx.fillRect(wx + rnd(i, 1) * ww * 0.92, wy + rnd(i, 2) * wh * 0.75, 2 * s, 2 * s);
    ctx.fillStyle = '#1f2a4a'; for (i = 0; i < 5; i++) ctx.fillRect(wx + i * ww / 5, wy + wh * (0.72 - rnd(i, 7) * 0.2), ww / 5 + 1, wh);      // roofs outside
    ctx.strokeStyle = '#c9a27a'; ctx.lineWidth = 7 * s; ctx.strokeRect(wx, wy, ww, wh);
    ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
    ctx.fillStyle = '#b0604a'; ctx.beginPath(); ctx.moveTo(wx - 12 * s, wy - 8 * s); ctx.lineTo(wx + 26 * s, wy - 8 * s); ctx.quadraticCurveTo(wx + 10 * s, wy + wh * 0.6, wx - 12 * s, wy + wh + 6 * s); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(wx + ww + 12 * s, wy - 8 * s); ctx.lineTo(wx + ww - 26 * s, wy - 8 * s); ctx.quadraticCurveTo(wx + ww - 10 * s, wy + wh * 0.6, wx + ww + 12 * s, wy + wh + 6 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6a4630'; ctx.fillRect(wx - 18 * s, wy - 14 * s, ww + 36 * s, 7 * s);
    // a framed gem on the wall
    box(SX(96), SY(-330), 62 * s, 50 * s, 4 * s, '#f6efe2'); drawGemMini(Math.min(NS - 1, save.sl - 1), SX(96) + 31 * s, SY(-330) + 25 * s, 15 * s);
    // shelf with the album, a jar and a plant
    ctx.fillStyle = '#6a4630'; ctx.fillRect(SX(-178), SY(-190), 140 * s, 8 * s); ctx.fillRect(SX(-170), SY(-182), 6 * s, 16 * s); ctx.fillRect(SX(-52), SY(-182), 6 * s, 16 * s);
    box(SX(-170), SY(-226), 16 * s, 36 * s, 2 * s, '#b8a8ff'); box(SX(-152), SY(-220), 13 * s, 30 * s, 2 * s, '#ff8a3c'); box(SX(-137), SY(-224), 14 * s, 34 * s, 2 * s, '#4fc8e8');
    box(SX(-104), SY(-212), 20 * s, 22 * s, 5 * s, '#9fe6ff');
    ctx.fillStyle = '#3fbf6a'; for (i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(SX(-62) + (i - 1.5) * 5 * s, SY(-216) - (i % 2) * 8 * s, 6 * s, 13 * s, (i - 1.5) * 0.35, 0, TAU); ctx.fill(); }
    box(SX(-72), SY(-204), 20 * s, 14 * s, 3 * s, '#c2702c');
    // rug
    ctx.fillStyle = 'rgba(184,168,255,0.35)'; ctx.beginPath(); ctx.ellipse(cx0, SY(62), 150 * s * scn.spread, 30 * s, 0, 0, TAU); ctx.fill();
    // workbench with the grinder
    var bx = SX(-182), bt = SY(-82);
    ctx.fillStyle = '#5a3a26'; ctx.fillRect(bx + 8 * s, bt, 10 * s, 96 * s); ctx.fillRect(bx + 122 * s, bt, 10 * s, 96 * s);
    box(bx, bt - 12 * s, 140 * s, 14 * s, 3 * s, '#a47548');
    box(bx + 14 * s, bt - 44 * s, 44 * s, 32 * s, 5 * s, '#3f4658');
    ctx.fillStyle = '#8aff9a'; circ(bx + 24 * s, bt - 34 * s, 3 * s); ctx.fill();
    drawWheelIcon(save.wt - 1, bx + 74 * s, bt - 34 * s, 22 * s, tGlobal * 1.5);
    box(bx + 104 * s, bt - 30 * s, 26 * s, 18 * s, 3 * s, '#c8ccd6'); drawRough(0, bx + 117 * s, bt - 36 * s, 9 * s);
    // desk, lamp and the computer
    var dx = SX(-18), dt = SY(-74), dw = 196 * s;
    ctx.fillStyle = '#5a3a26'; ctx.fillRect(dx + 10 * s, dt, 10 * s, 90 * s); ctx.fillRect(dx + dw - 20 * s, dt, 10 * s, 90 * s);
    box(dx + dw - 70 * s, dt + 2 * s, 60 * s, 58 * s, 3 * s, '#7a5236');
    ctx.fillStyle = '#e8c24a'; circ(dx + dw - 40 * s, dt + 20 * s, 3 * s); ctx.fill(); circ(dx + dw - 40 * s, dt + 44 * s, 3 * s); ctx.fill();
    box(dx, dt - 12 * s, dw, 14 * s, 3 * s, '#a47548');
    lampGlow(dx + dw - 26 * s, dt - 60 * s, 150 * s, 'rgba(255,214,140,0.30)');
    ctx.strokeStyle = INK; ctx.lineWidth = 4 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(dx + dw - 14 * s, dt - 12 * s); ctx.lineTo(dx + dw - 14 * s, dt - 58 * s); ctx.lineTo(dx + dw - 36 * s, dt - 74 * s); ctx.stroke(); ctx.lineCap = 'butt';
    ctx.fillStyle = '#ffd86a'; ctx.beginPath(); ctx.moveTo(dx + dw - 52 * s, dt - 70 * s); ctx.lineTo(dx + dw - 30 * s, dt - 84 * s); ctx.lineTo(dx + dw - 22 * s, dt - 66 * s); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * s; ctx.stroke();
    var mx = dx + 14 * s, my = dt - 132 * s, mw = 138 * s, mh = 96 * s;                  // monitor
    box(mx + mw / 2 - 12 * s, my + mh, 24 * s, 20 * s, 2 * s, '#56607a'); box(mx + mw / 2 - 30 * s, dt - 18 * s, 60 * s, 7 * s, 3 * s, '#56607a');
    box(mx - 6 * s, my - 6 * s, mw + 12 * s, mh + 12 * s, 9 * s, '#2a2238');
    ctx.fillStyle = '#eef3fb'; ctx.fillRect(mx, my, mw, mh);
    ctx.fillStyle = '#ff7aa8'; ctx.fillRect(mx, my, mw, 16 * s);
    ctx.fillStyle = '#ffffff'; star4(mx + 9 * s, my + 8 * s, 5 * s, 0.4);
    txt('Błyskotka.shop', mx + 18 * s, my + 9 * s, 8.5 * s, '#ffffff', 'left', null, mw - 24 * s);
    if (j) {
      var st = STONES[j[0]], afford = save.coins >= st.cost;
      drawRough(j[0], mx + 32 * s, my + 54 * s, 22 * s);
      txt(stoneName(j[0]), mx + 62 * s, my + 34 * s, 10 * s, INK, 'left', null, mw - 66 * s);
      pips(mx + 78 * s, my + 52 * s, st.h + 1, 3.4 * s);
      if (st.cost) { drawCoin(mx + 68 * s, my + 72 * s, 6 * s); txt(fmt(st.cost), mx + 78 * s, my + 73 * s, 12 * s, afford ? '#2f6a2a' : '#c2382c', 'left', null, mw - 82 * s); }
      else { ctx.fillStyle = '#3fbf6a'; rr(mx + 62 * s, my + 64 * s, 60 * s, 16 * s, 5 * s); ctx.fill(); txt('0', mx + 92 * s, my + 73 * s, 11 * s, '#ffffff', 'center'); }
    }
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + mw * 0.45, my); ctx.lineTo(mx + mw * 0.2, my + mh); ctx.lineTo(mx, my + mh); ctx.closePath(); ctx.fill();   // glare
    lampGlow(mx + mw / 2, my + mh / 2, 130 * s, 'rgba(160,200,255,0.16)');
    box(mx + 14 * s, dt - 22 * s, 82 * s, 8 * s, 3 * s, '#c8ccd6');                       // keyboard
    box(mx + 108 * s, dt - 28 * s, 14 * s, 16 * s, 3 * s, '#ff8a3c');                      // mug
    // chair, seen from behind
    box(dx + 46 * s, SY(-56), 76 * s, 62 * s, 14 * s, '#3f8fd6'); box(dx + 38 * s, SY(4), 92 * s, 16 * s, 7 * s, '#2f6fae');
    ctx.strokeStyle = INK; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(dx + 84 * s, SY(20)); ctx.lineTo(dx + 84 * s, SY(48)); ctx.moveTo(dx + 56 * s, SY(58)); ctx.lineTo(dx + 112 * s, SY(58)); ctx.stroke();
    vignette();
    if (j && !panel) bounceArrow(mx + mw / 2, my - 22 * s);
    addBtn(mx - 14 * s, my - 14 * s, mw + 28 * s, mh + 150 * s, function () { openJob(0); });
  }

  // ---- The pawnshop, seen from behind the counter: the customer stands across it with what they brought. ----
  function drawPawnShop() {
    var s = scn.sc, j = save.job[1], i, k;
    wallAndFloor('#6a3a30', '#3a1e1a', '#4a2f1e', '#2a1a12', 'rgba(255,220,160,0.04)');
    // shop front: door and window, the street lamp outside
    var dx = SX(-176), dy = SY(-300);
    box(dx, dy, 84 * s, 300 * s, 4 * s, '#5a3a26'); ctx.fillStyle = '#1d2c4c'; ctx.fillRect(dx + 12 * s, dy + 16 * s, 60 * s, 150 * s);
    ctx.fillStyle = 'rgba(255,214,140,0.5)'; circ(dx + 52 * s, dy + 60 * s, 7 * s); ctx.fill(); lampGlow(dx + 52 * s, dy + 60 * s, 60 * s, 'rgba(255,214,140,0.35)');
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * s; ctx.strokeRect(dx + 12 * s, dy + 16 * s, 60 * s, 150 * s);
    ctx.fillStyle = '#e8c24a'; circ(dx + 70 * s, dy + 190 * s, 5 * s); ctx.fill(); ctx.stroke();
    box(dx + 22 * s, dy + 180 * s, 40 * s, 20 * s, 3 * s, '#3fbf6a'); txt('OPEN', dx + 42 * s, dy + 191 * s, 9 * s, '#ffffff', 'center');
    var wx = SX(66), wy = SY(-300), ww = 118 * s, wh = 150 * s;
    ctx.fillStyle = '#1d2c4c'; ctx.fillRect(wx, wy, ww, wh);
    ctx.fillStyle = 'rgba(232,194,74,0.55)'; for (i = -1; i <= 1; i++) { circ(wx + ww / 2 + i * 20 * s, wy + 40 * s + (i ? 0 : 18 * s), 10 * s); ctx.fill(); }    // the sign, seen from inside
    ctx.strokeStyle = '#8a5a38'; ctx.lineWidth = 7 * s; ctx.strokeRect(wx, wy, ww, wh);
    // shelves of pledges
    for (k = 0; k < 2; k++) {
      var sy = SY(-150 + k * 62);
      ctx.fillStyle = '#7a5236'; ctx.fillRect(SX(-84), sy, 142 * s, 7 * s);
      for (i = 0; i < 5; i++) {
        var px = SX(-78) + i * 28 * s, kind = Math.floor(rnd(i + k * 7, 1) * 4), col = ['#8a94a8', '#c9a13c', '#a8608a', '#4a7d8a', '#b0604a'][Math.floor(rnd(i + k * 7, 2) * 5)];
        ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 2 * s;
        if (kind === 0) { circ(px + 11 * s, sy - 14 * s, 12 * s); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(px + 11 * s, sy - 14 * s); ctx.lineTo(px + 11 * s, sy - 22 * s); ctx.moveTo(px + 11 * s, sy - 14 * s); ctx.lineTo(px + 17 * s, sy - 14 * s); ctx.stroke(); }     // clock
        else if (kind === 1) { rr(px + 2 * s, sy - 30 * s, 18 * s, 30 * s, 6 * s); ctx.fill(); ctx.stroke(); }                             // vase
        else if (kind === 2) { rr(px, sy - 20 * s, 24 * s, 20 * s, 3 * s); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#27313f'; ctx.fillRect(px + 4 * s, sy - 16 * s, 11 * s, 10 * s); }   // radio
        else { ctx.beginPath(); ctx.moveTo(px + 4 * s, sy); ctx.lineTo(px + 8 * s, sy - 12 * s); ctx.lineTo(px + 2 * s, sy - 28 * s); ctx.lineTo(px + 20 * s, sy - 28 * s); ctx.lineTo(px + 14 * s, sy - 12 * s); ctx.lineTo(px + 18 * s, sy); ctx.closePath(); ctx.fill(); ctx.stroke(); }   // trophy
      }
    }
    lampGlow(cx0, SY(-200), 230 * s, 'rgba(255,190,110,0.22)');
    // the customer
    if (j) drawFace(j[7], cx0, SY(-92), 44 * s, 1);
    // the counter: cash register, felt pad with the piece, lamp
    var ct = SY(-22), ch = H - ct;
    var cg = ctx.createLinearGradient(0, ct, 0, H); cg.addColorStop(0, '#8a5a38'); cg.addColorStop(1, '#3a2418');
    ctx.fillStyle = cg; ctx.fillRect(0, ct, W, ch);
    ctx.fillStyle = '#b07a4c'; ctx.fillRect(0, ct, W, 44 * s); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fillRect(0, ct, W, 3 * s);
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, ct + 44 * s, W, 5 * s);
    box(SX(-170), ct - 44 * s, 70 * s, 54 * s, 6 * s, '#3f4658'); box(SX(-162), ct - 60 * s, 54 * s, 20 * s, 4 * s, '#27313f');
    txt(fmt(save.coins), SX(-162) + 27 * s, ct - 49 * s, 10 * s, '#8aff9a', 'center', null, 48 * s);
    for (i = 0; i < 6; i++) { ctx.fillStyle = '#c8ccd6'; rr(SX(-162) + (i % 3) * 19 * s, ct - 32 * s + Math.floor(i / 3) * 15 * s, 15 * s, 11 * s, 2 * s); ctx.fill(); }
    if (j) {
      box(cx0 - 70 * s, ct + 2 * s, 140 * s, 38 * s, 10 * s, '#2f6a4a');
      drawPiece(j[0], j[1], cx0 - 16 * s, ct + 14 * s, 26 * s, j[2]); drawMark(cx0 + 44 * s, ct + 22 * s, 11 * s, j[3]);
      bubble(cx0 + 50 * s, SY(-176), 96 * s, 46 * s, cx0 + 62 * s);
      coinText(j[6], cx0 + 98 * s, SY(-176) + 24 * s, 17 * s, INK, 80 * s);
    }
    vignette();
    if (j && !panel) bounceArrow(cx0, SY(-182));
    addBtn(cx0 - 110 * s, SY(-190), 220 * s, 240 * s, function () { openJob(1); });
  }

  // ---- The jeweller's shop: a glass counter, busts in the niches, a client who knows what they want. ----
  function drawJewellerShop() {
    var s = scn.sc, j = save.job[2], i;
    wallAndFloor('#1f5560', '#123238', '#e9e2d2', '#a89f8c', 'rgba(255,240,200,0.045)');
    ctx.strokeStyle = 'rgba(232,194,74,0.5)'; ctx.lineWidth = 3 * s;                         // gold panels
    for (i = -2; i <= 2; i++) { rr(SX(i * 78) - 32 * s, SY(-120), 64 * s, 100 * s, 6 * s); ctx.stroke(); }
    for (i = -1; i <= 1; i += 2) {                                                             // niches with busts
      var nx = SX(i * 122), ny = SY(-330);
      ctx.fillStyle = '#0f2a30'; ctx.beginPath(); ctx.moveTo(nx - 44 * s, ny + 190 * s); ctx.lineTo(nx - 44 * s, ny + 44 * s); ctx.arc(nx, ny + 44 * s, 44 * s, Math.PI, 0); ctx.lineTo(nx + 44 * s, ny + 190 * s); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#e8c24a'; ctx.lineWidth = 4 * s; ctx.stroke();
      lampGlow(nx, ny + 60 * s, 80 * s, 'rgba(255,244,210,0.30)');
      ctx.fillStyle = '#2a2238'; ctx.beginPath(); ctx.moveTo(nx - 30 * s, ny + 190 * s); ctx.quadraticCurveTo(nx - 30 * s, ny + 130 * s, nx - 8 * s, ny + 120 * s); ctx.lineTo(nx - 8 * s, ny + 96 * s); ctx.lineTo(nx + 8 * s, ny + 96 * s); ctx.lineTo(nx + 8 * s, ny + 120 * s); ctx.quadraticCurveTo(nx + 30 * s, ny + 130 * s, nx + 30 * s, ny + 190 * s); ctx.closePath(); ctx.fill();
      drawPiece(i < 0 ? 4 : 1, Math.max(0, save.sl - (i < 0 ? 1 : 2)), nx, ny + 150 * s, 24 * s, i < 0 ? 1 : 3);
    }
    ctx.strokeStyle = '#e8c24a'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(cx0, 0); ctx.lineTo(cx0, SY(-330)); ctx.stroke();        // chandelier
    ctx.beginPath(); ctx.moveTo(cx0 - 46 * s, SY(-322)); ctx.quadraticCurveTo(cx0, SY(-292), cx0 + 46 * s, SY(-322)); ctx.stroke();
    ctx.fillStyle = '#fff3b0'; for (i = -2; i <= 2; i++) { ctx.globalAlpha = 0.7 + 0.3 * Math.sin(tGlobal * 3 + i); star4(cx0 + i * 22 * s, SY(-316) + (2 - Math.abs(i)) * 7 * s, 9 * s, 0.4); } ctx.globalAlpha = 1;
    lampGlow(cx0, SY(-290), 240 * s, 'rgba(255,244,210,0.24)');
    if (j) drawFace(j[4], cx0, SY(-92), 44 * s, 1);
    // glass counter
    var ct = SY(-22);
    ctx.fillStyle = '#f4f1e8'; ctx.fillRect(0, ct, W, 26 * s); ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, ct + 26 * s, W, 4 * s);
    ctx.fillStyle = '#2a2238'; ctx.fillRect(0, ct + 30 * s, W, H - ct);
    ctx.fillStyle = '#3a1e4a'; ctx.fillRect(0, ct + 36 * s, W, 74 * s);                       // velvet inside the case
    for (i = -3; i <= 3; i++) drawPiece((i + 9) % ND, (i + 10) % Math.max(1, save.sl), SX(i * 56), ct + 72 * s, 20 * s, (i + 8) % NM);
    ctx.fillStyle = 'rgba(190,230,255,0.14)'; ctx.fillRect(0, ct + 30 * s, W, 84 * s);        // glass
    ctx.fillStyle = 'rgba(255,255,255,0.20)'; ctx.beginPath(); ctx.moveTo(SX(-150), ct + 30 * s); ctx.lineTo(SX(-110), ct + 30 * s); ctx.lineTo(SX(-150), ct + 114 * s); ctx.lineTo(SX(-190), ct + 114 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8c24a'; ctx.fillRect(0, ct + 30 * s, W, 4 * s); ctx.fillRect(0, ct + 112 * s, W, 5 * s);
    if (j) {
      bubble(cx0 + 46 * s, SY(-196), 124 * s, 66 * s, cx0 + 58 * s);
      drawPiece(j[0], j[1], cx0 + 82 * s, SY(-196) + 34 * s, 24 * s, j[2]);
      txt('≥', cx0 + 112 * s, SY(-196) + 33 * s, 13 * s, INK, 'left'); drawMark(cx0 + 146 * s, SY(-196) + 33 * s, 11 * s, j[3]);
    }
    vignette();
    if (j && !panel) bounceArrow(cx0, SY(-182));
    addBtn(cx0 - 110 * s, SY(-200), 290 * s, 250 * s, function () { openJob(2); });
  }

  // ---- The street: home, the pawnshop and the jeweller's. What is not owned yet is for sale. ----
  function drawStreet() { if (!town3d()) drawStreetFlat(); }
  function drawStreetFlat() {
    var i, g = ctx.createLinearGradient(0, 0, 0, H), gy = H * (land ? 0.74 : 0.7), names = [L.s0, L.s1, L.s2];
    g.addColorStop(0, '#141a3a'); g.addColorStop(0.55, '#4a2f6a'); g.addColorStop(0.75, '#d9745a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, gy);
    ctx.fillStyle = 'rgba(255,255,255,0.8)'; for (i = 0; i < 40; i++) ctx.fillRect(rnd(i, 1) * W, rnd(i, 2) * gy * 0.5, 2 * q, 2 * q);
    ctx.fillStyle = '#fff3b0'; circ(W * 0.82, gy * 0.16, 20 * q); ctx.fill();
    ctx.fillStyle = '#231a3f'; for (i = 0; i < 12; i++) ctx.fillRect(i * W / 12, gy * (0.5 + rnd(i, 4) * 0.22), W / 12 + 1, gy);          // far roofs
    ctx.fillStyle = '#56607a'; ctx.fillRect(0, gy, W, H - gy);                                 // pavement and road
    ctx.fillStyle = '#3a4252'; ctx.fillRect(0, gy + (H - gy) * 0.42, W, H);
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; for (i = 0; i < 9; i++) ctx.fillRect(i * W / 8 - 10 * q, gy + (H - gy) * 0.7, W / 16, 5 * q);
    ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(0, gy, W, 5 * q);
    var bw = Math.min(W * 0.3, 240 * q), gap = Math.min(bw * 0.07, 14 * q), bhMax = Math.max(20 * q, Math.min(gy - 90 * q, bw * 2.6));
    for (i = 0; i < 3; i++) {
      var x = cx0 + (i - 1) * (bw + gap) - bw / 2, bh = bhMax * [0.8, 0.9, 1][i], y = gy - bh, own = i <= save.stage, next = i === save.stage + 1;
      var wall = ['#c9a27a', '#b0604a', '#eef3f0'][i], trim = ['#8a5e3e', '#7a3a2c', '#1f8a6a'][i], lit = own ? '#ffe9a0' : '#27313f';
      ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 3 * q;
      ctx.fillStyle = wall; ctx.fillRect(x, y, bw, bh); ctx.strokeRect(x, y, bw, bh);
      if (i === 1) { ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 1.5 * q; for (var r = 1; r < 9; r++) { ctx.beginPath(); ctx.moveTo(x, y + bh * r / 9); ctx.lineTo(x + bw, y + bh * r / 9); ctx.stroke(); } ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; }
      ctx.fillStyle = trim;                                                                     // roof
      if (i === 0) { ctx.beginPath(); ctx.moveTo(x - bw * 0.06, y); ctx.lineTo(x + bw / 2, y - bw * 0.36); ctx.lineTo(x + bw * 1.06, y); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillRect(x + bw * 0.7, y - bw * 0.36, bw * 0.12, bw * 0.24); ctx.strokeRect(x + bw * 0.7, y - bw * 0.36, bw * 0.12, bw * 0.24); }
      else { ctx.fillRect(x - bw * 0.04, y - bw * 0.08, bw * 1.08, bw * 0.1); ctx.strokeRect(x - bw * 0.04, y - bw * 0.08, bw * 1.08, bw * 0.1); }
      var ww = bw * 0.3, wy = y + bh * 0.12;                                                    // upper windows
      ctx.fillStyle = lit; ctx.fillRect(x + bw * 0.12, wy, ww, ww * 1.1); ctx.strokeRect(x + bw * 0.12, wy, ww, ww * 1.1);
      ctx.fillRect(x + bw * 0.58, wy, ww, ww * 1.1); ctx.strokeRect(x + bw * 0.58, wy, ww, ww * 1.1);
      if (own) { lampGlow(x + bw * 0.27, wy + ww * 0.5, bw * 0.4, 'rgba(255,233,160,0.25)'); lampGlow(x + bw * 0.73, wy + ww * 0.5, bw * 0.4, 'rgba(255,233,160,0.25)'); }
      var dh = bh * 0.34, dy = gy - dh;                                                         // ground floor: door, shop window, sign
      if (i === 0) { ctx.fillStyle = '#7a3a2c'; ctx.fillRect(x + bw * 0.36, dy, bw * 0.28, dh); ctx.strokeRect(x + bw * 0.36, dy, bw * 0.28, dh); ctx.fillStyle = '#e8c24a'; circ(x + bw * 0.58, dy + dh * 0.55, 3 * q); ctx.fill(); }
      else {
        ctx.fillStyle = trim; ctx.fillRect(x + bw * 0.08, dy, bw * 0.24, dh); ctx.strokeRect(x + bw * 0.08, dy, bw * 0.24, dh);
        ctx.fillStyle = own ? '#bfe9ff' : '#27313f'; ctx.fillRect(x + bw * 0.4, dy + dh * 0.08, bw * 0.52, dh * 0.62); ctx.strokeRect(x + bw * 0.4, dy + dh * 0.08, bw * 0.52, dh * 0.62);
        if (own) { if (i === 1) drawPiece(0, 2 % save.sl, x + bw * 0.66, dy + dh * 0.4, dh * 0.2, 1); else { drawGemMini(Math.min(NS - 1, save.sl - 1), x + bw * 0.56, dy + dh * 0.4, dh * 0.16); drawGemMini(0, x + bw * 0.78, dy + dh * 0.4, dh * 0.13); } }
        ctx.fillStyle = i === 1 ? '#e2483c' : '#1f8a6a';                                        // awning
        ctx.beginPath(); ctx.moveTo(x, dy - dh * 0.02); ctx.lineTo(x + bw, dy - dh * 0.02); ctx.lineTo(x + bw * 1.05, dy + dh * 0.12); ctx.lineTo(x - bw * 0.05, dy + dh * 0.12); ctx.closePath(); ctx.fill(); ctx.stroke();
        var sx = x + bw / 2, sy = dy - dh * 0.26;                                               // sign
        ctx.fillStyle = '#2a2238'; rr(sx - bw * 0.3, sy - dh * 0.14, bw * 0.6, dh * 0.28, 6 * q); ctx.fill(); ctx.stroke();
        if (i === 1) { ctx.fillStyle = '#e8c24a'; for (var b = -1; b <= 1; b++) { circ(sx + b * bw * 0.1, sy + (b ? -dh * 0.02 : dh * 0.05), bw * 0.045); ctx.fill(); } }
        else { ctx.fillStyle = '#9fe6ff'; ctx.beginPath(); ctx.moveTo(sx - bw * 0.1, sy - dh * 0.03); ctx.lineTo(sx - bw * 0.05, sy - dh * 0.09); ctx.lineTo(sx + bw * 0.05, sy - dh * 0.09); ctx.lineTo(sx + bw * 0.1, sy - dh * 0.03); ctx.lineTo(sx, sy + dh * 0.1); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5 * q; ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; }
      }
      if (!own) {                                                                               // for sale
        ctx.fillStyle = 'rgba(14,11,30,0.45)'; ctx.fillRect(x, y - bw * 0.1, bw, bh + bw * 0.1);
        var can = next && save.coins >= STAGE_COST[i], pw = Math.min(bw * 0.92, 120 * q), ph = 62 * q, py = y + bh * 0.36;
        ctx.fillStyle = can ? '#fff3b0' : '#d9d4e4'; rr(x + bw / 2 - pw / 2, py, pw, ph, 8 * q); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; ctx.stroke();
        lockIcon(x + bw / 2, py + 20 * q, 15 * q);
        coinText(STAGE_COST[i], x + bw / 2, py + 46 * q, 15 * q, INK, pw - 20 * q);
      } else if (save.job[i] && !panel) {
        ctx.fillStyle = '#e2483c'; circ(x + bw - 10 * q, y + 4 * q, 12 * q); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; ctx.stroke(); txt('!', x + bw - 10 * q, y + 5 * q, 16 * q, '#ffffff', 'center');
      }
      txt(names[i], x + bw / 2, gy + 20 * q, 14 * q, i === loc ? '#ffe27a' : '#ffffff', 'center', INK, bw + gap - 6 * q);
      (function (k) { addBtn(x, y - bw * 0.36, bw, bh + bw * 0.36 + 34 * q, function () { enterLoc(k); }); })(i);
    }
    ctx.fillStyle = '#2a2238';                                                                  // street lamps
    for (i = -1; i <= 1; i += 2) { var lx = cx0 + i * (bw * 1.5 + gap * 1.5 + 12 * q); if (lx > 14 * q && lx < W - 14 * q) { ctx.fillRect(lx - 2 * q, gy - 90 * q, 4 * q, 96 * q); ctx.fillStyle = '#ffe9a0'; circ(lx, gy - 94 * q, 8 * q); ctx.fill(); lampGlow(lx, gy - 94 * q, 70 * q, 'rgba(255,233,160,0.30)'); ctx.fillStyle = '#2a2238'; } }
    vignette();
  }
  function signpostBtn(x, y, s2, fn) {         // the way out to the street
    pill(x, y, s2, s2, '#ffb43c', INK);
    if (placeForSale()) { ctx.fillStyle = '#e2483c'; circ(x + s2 - 5 * q, y + 5 * q, 10 * q); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; ctx.stroke(); txt('!', x + s2 - 5 * q, y + 6 * q, 14 * q, '#ffffff', 'center'); }
    ctx.save(); ctx.translate(x + s2 / 2, y + s2 / 2); ctx.scale(s2 / 60, s2 / 60);
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.fillStyle = '#ffffff';
    ctx.fillRect(-2.5, -18, 5, 38); ctx.strokeRect(-2.5, -18, 5, 38);
    ctx.beginPath(); ctx.moveTo(-18, -16); ctx.lineTo(10, -16); ctx.lineTo(18, -9); ctx.lineTo(10, -2); ctx.lineTo(-18, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(18, 2); ctx.lineTo(-10, 2); ctx.lineTo(-18, 9); ctx.lineTo(-10, 16); ctx.lineTo(18, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    addBtn(x - 3 * q, y - 3 * q, s2 + 6 * q, s2 + 6 * q, fn);
  }
  // Coins, reputation, season and the buttons that are there in every place.
  function drawHud(street) {
    var pad = 10 * q, bs = 56 * q, by = H - bs - pad, ts = 44 * q, cw = Math.min(170 * q, W - 150 * q);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rr(cx0 - cw / 2, 10 * q, cw, 40 * q, 20 * q); ctx.fill();
    coinText(save.coins, cx0, 31 * q, 24 * q, '#ffffff', cw - 50 * q);
    if (save.season) txt('★' + save.season, W - pad - 4 * q, 30 * q, 20 * q, '#ffd86a', 'right', INK);
    helpBtn(pad, 10 * q, 40 * q);
    if (save.rep) txt('♥ ' + save.rep, pad + 48 * q, 30 * q, 17 * q, '#ff8ab0', 'left', INK, cx0 - Math.min(170 * q, W - 150 * q) / 2 - pad - 52 * q);
    drawToggle(pad, H - ts - pad, ts, 0, save.mus, toggleMusic);
    drawToggle(pad + ts + 8 * q, H - ts - pad, ts, 1, save.sfx, toggleSfx);
    iconBtn(W - pad - bs, by, bs, '#b8a8ff', 1, albCount() >= NS * ND, function () { openPanel('album'); });
    txt(albCount() + '/' + (NS * ND), W - pad - bs / 2, by - 9 * q, 13 * q, '#ffffff', 'center', INK);
    iconBtn(W - pad - bs * 2 - 10 * q, by, bs, '#4fc8e8', 0, anyShop(), function () { openPanel('shop'); });
    if (!street) {                              // the way out; on a very narrow screen it goes above the album
      var gx = W - pad - bs * 3 - 20 * q;
      if (gx < pad + ts * 2 + 16 * q) signpostBtn(W - pad - bs, by - bs - 30 * q, bs, openStreet); else signpostBtn(gx, by, bs, openStreet);
    }
    // The next place and what it costs: the goal is always in sight, and a tap leads out to the street.
    if (!street && save.stage < 2 && albCount() < NS * ND) {
      var gw = Math.min(W - 24 * q, 176 * q), gx2 = cx0 - gw / 2, gy2 = 58 * q, can = placeForSale();
      ctx.fillStyle = can ? 'rgba(255,180,60,0.92)' : 'rgba(0,0,0,0.4)'; rr(gx2, gy2, gw, 30 * q, 15 * q); ctx.fill();
      if (can) { ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; ctx.stroke(); }
      lockIcon(gx2 + 17 * q, gy2 + 15 * q, 9 * q);
      txt(save.stage ? L.s2 : L.s1, gx2 + 32 * q, gy2 + 16 * q, 12 * q, '#ffffff', 'left', can ? INK : null, gw - 100 * q);
      coinText(STAGE_COST[save.stage + 1], gx2 + gw - 36 * q, gy2 + 16 * q, 13 * q, '#ffffff', 54 * q);
      if (!panel) addBtn(gx2, gy2 - 6 * q, gw, 42 * q, openStreet);
    }
    // Nothing left to make: say so for as long as it is true, and lead to the new-season button.
    if (albCount() >= NS * ND && !panel) {
      var rw = Math.min(W - 24 * q, 300 * q), rx = cx0 - rw / 2, ry = 58 * q;
      pill(rx, ry, rw, 40 * q, '#ffb43c', INK);
      txt('★ ' + L.done, cx0, ry + 21 * q, 17 * q, '#ffffff', 'center', '#8a4a10', rw - 20 * q);
      addBtn(rx, ry - 4 * q, rw, 50 * q, function () { openPanel('album'); });
    }
  }
  function fadeIn() { if (stateT < 0.3) { ctx.fillStyle = 'rgba(8,6,18,' + (0.75 * (1 - stateT / 0.3)).toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); } }
  function drawHub() {
    sceneSetup();
    if (!room3d(loc)) { if (loc === 1) drawPawnShop(); else if (loc === 2) drawJewellerShop(); else drawHome(); }
    fadeIn();
    drawHud(false);
  }

  /* ================= Panels ================= */
  function panelFrame(pw, ph) {
    ctx.fillStyle = 'rgba(14,11,30,0.66)'; ctx.fillRect(0, 0, W, H);
    addBtn(0, 0, W, H, function () { /* swallow taps outside the panel */ });
    var px = cx0 - pw / 2, py = H / 2 - ph / 2;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(px, py + 7 * q, pw, ph, 26 * q); ctx.fill();
    ctx.fillStyle = '#f3f1fb'; rr(px, py, pw, ph, 26 * q); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 4 * q; ctx.stroke();
    return [px, py];
  }
  // ---- the guide ----
  function wrapLines(str, size, maxW) {      // by words; scripts written without spaces break between characters
    ctx.font = '900 ' + Math.max(6, Math.round(size)) + 'px ' + FONT;
    var bySpace = str.indexOf(' ') >= 0 && str.length / str.split(' ').length < 15, words = bySpace ? str.split(' ') : str.split(''), sep = bySpace ? ' ' : '';
    var lines = [], cur = '', i;
    for (i = 0; i < words.length; i++) {
      var test = cur ? cur + sep + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = words[i]; } else cur = test;
    }
    if (cur) lines.push(cur);
    return lines;
  }
  function guideArt(p, x, y, s) {             // a small picture for each page
    var i;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (p === 0) {
      drawRough(1, x - s * 1.25, y, s * 0.36);
      drawPiece(0, 1, x, y, s * 0.42, 1);
      drawCoin(x + s * 1.25, y, s * 0.3);
      ctx.strokeStyle = INK; ctx.lineWidth = 3.5 * q;
      for (i = -1; i <= 1; i += 2) { var ax = x + i * s * 0.62; ctx.beginPath(); ctx.moveTo(ax - s * 0.14, y); ctx.lineTo(ax + s * 0.14, y); ctx.lineTo(ax + s * 0.04, y - s * 0.1); ctx.moveTo(ax + s * 0.14, y); ctx.lineTo(ax + s * 0.04, y + s * 0.1); ctx.stroke(); }
    } else if (p === 1) {
      var gh = s * 1.4, gx = x - s * 0.55, gt = y - gh / 2, gw = s * 0.26, k = (tGlobal * 0.5) % 1.15, mk = Math.min(1, k);
      ctx.fillStyle = '#3a2a22'; rr(gx - gw / 2, gt, gw, gh, gw / 2); ctx.fill();
      ctx.fillStyle = '#e8c24a'; ctx.fillRect(gx - gw / 2 + 2 * q, gt + gh * 0.28, gw - 4 * q, gh * 0.22);
      ctx.fillStyle = '#3fbf6a'; ctx.fillRect(gx - gw / 2 + 2 * q, gt + gh * 0.34, gw - 4 * q, gh * 0.1);
      ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; rr(gx - gw / 2, gt, gw, gh, gw / 2); ctx.stroke();
      var my = gt + gh * (1 - mk * 0.62);
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(gx + gw / 2 + 2 * q, my); ctx.lineTo(gx + gw / 2 + 14 * q, my - 7 * q); ctx.lineTo(gx + gw / 2 + 14 * q, my + 7 * q); ctx.closePath(); ctx.fill(); ctx.stroke();
      drawGemMini(2, x + s * 0.5, y, s * 0.42);
      if (k > 1) { ctx.fillStyle = '#ffffff'; star4(x + s * 0.8, y - s * 0.35, s * 0.16, 0.4); }
    } else if (p === 2) {
      for (i = 0; i < 5; i++) drawMark(x + (i - 2) * s * 0.52, y, s * 0.2, i);
      ctx.strokeStyle = '#e2483c'; ctx.lineWidth = 3 * q; ctx.beginPath(); ctx.moveTo(x - s * 1.1, y + s * 0.42); ctx.lineTo(x + s * 1.1, y + s * 0.42); ctx.lineTo(x + s * 0.95, y + s * 0.32); ctx.stroke();
    } else if (p === 3) {
      for (i = 0; i < 3; i++) { drawWheelIcon(i, x + (i - 1) * s * 0.8, y - s * 0.12, s * 0.3, tGlobal * (i + 1)); pips(x + (i - 1) * s * 0.8, y + s * 0.38, i + 1, 3.4 * q); }
    } else if (p === 4) {
      var ix = x - s * 0.85;                      // loupe with a bubble
      ctx.fillStyle = 'rgba(190,230,255,0.6)'; ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; circ(ix, y - s * 0.08, s * 0.26); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 5 * q; ctx.beginPath(); ctx.moveTo(ix + s * 0.18, y + s * 0.12); ctx.lineTo(ix + s * 0.36, y + s * 0.32); ctx.stroke();
      ctx.lineWidth = 1.6 * q; ctx.fillStyle = '#ffffff'; circ(ix - s * 0.06, y - s * 0.12, s * 0.06); ctx.fill(); ctx.stroke(); circ(ix + s * 0.08, y - s * 0.02, s * 0.04); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#c8ccd6'; ctx.lineWidth = 2.5 * q;          // scale
      rr(x - s * 0.3, y + s * 0.18, s * 0.6, s * 0.12, 3 * q); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y + s * 0.18, s * 0.3, Math.PI, 0); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#e2483c'; ctx.lineWidth = 2.5 * q; ctx.beginPath(); ctx.moveTo(x, y + s * 0.15); ctx.lineTo(x - s * 0.15 + Math.sin(tGlobal * 2) * s * 0.06, y - s * 0.02); ctx.stroke();
      var bx = x + s * 0.85;                      // acid bottle
      ctx.strokeStyle = INK; ctx.fillStyle = '#9be36a'; ctx.lineWidth = 2.5 * q;
      ctx.beginPath(); ctx.moveTo(bx - s * 0.08, y - s * 0.3); ctx.lineTo(bx + s * 0.08, y - s * 0.3); ctx.lineTo(bx + s * 0.08, y - s * 0.1); ctx.lineTo(bx + s * 0.22, y + s * 0.3); ctx.lineTo(bx - s * 0.22, y + s * 0.3); ctx.lineTo(bx - s * 0.08, y - s * 0.1); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff'; for (i = 0; i < 3; i++) { circ(bx + (i - 1) * s * 0.08, y + s * 0.1 - ((tGlobal * 0.6 + i * 0.3) % 1) * s * 0.35, s * 0.035); ctx.fill(); }
    } else {
      drawFace(7, x - s * 0.75, y + s * 0.15, s * 0.4, 2);
      bubble(x - s * 0.15, y - s * 0.6, s * 1.25, s * 0.6, x - s * 0.05);
      drawPiece(1, 2, x + s * 0.2, y - s * 0.3, s * 0.24, 1);
      txt('≥', x + s * 0.55, y - s * 0.3, s * 0.2, INK, 'center'); drawMark(x + s * 0.8, y - s * 0.3, s * 0.13, 2);
    }
  }
  function helpBtn(x, y, s2) {
    pill(x, y, s2, s2, '#ffffff', INK);
    txt('?', x + s2 / 2, y + s2 / 2 + 1, s2 * 0.6, '#3f8fd6', 'center');
    addBtn(x - 4 * q, y - 4 * q, s2 + 8 * q, s2 + 8 * q, askGuide);
  }
  function drawGuide() {
    var pw = Math.min(W - 20 * q, land ? 620 * q : 350 * q), ph = Math.min(H - 20 * q, land ? 330 * q : 540 * q);
    var o = panelFrame(pw, ph), px = o[0], py = o[1], i, p = guidePage;
    closeX(px + pw - 56 * q, py + 10 * q, 46 * q, closePanel);
    txt(L.help, px + 18 * q, py + 32 * q, 18 * q, '#3f8fd6', 'left', null, pw - 90 * q);
    var navH = 64 * q, top = py + 62 * q, bot = py + ph - navH;
    var artS = land ? Math.min(70 * q, (bot - top) * 0.36) : Math.min(62 * q, (bot - top) * 0.2);
    var ax = land ? px + pw * 0.24 : cx0, ay = land ? (top + bot) / 2 : top + artS * 0.85;
    ctx.fillStyle = '#e9e4f6'; rr(land ? px + 16 * q : px + 16 * q, land ? top : top, land ? pw * 0.44 : pw - 32 * q, land ? bot - top - 8 * q : artS * 1.7, 16 * q); ctx.fill();
    guideArt(p, ax, ay, artS);
    var tx0 = land ? px + pw * 0.5 : px + 22 * q, tw = land ? pw * 0.46 : pw - 44 * q, ty0 = land ? top + 6 * q : top + artS * 1.7 + 14 * q;
    txt(L['g' + p + 't'], tx0, ty0 + 12 * q, 20 * q, INK, 'left', null, tw);
    var size = 16 * q, lines, avail = bot - (ty0 + 34 * q) - 6 * q;
    for (var tries = 0; tries < 8; tries++) { lines = wrapLines(L['g' + p] || '', size, tw); if (lines.length * size * 1.32 <= avail) break; size *= 0.9; }
    for (i = 0; i < lines.length; i++) txt(lines[i], tx0, ty0 + 34 * q + size * 0.66 + i * size * 1.32, size, '#4a4560', 'left');
    // page dots and the arrows
    var ny = py + ph - navH / 2 - 4 * q, as = 46 * q;
    for (i = 0; i < GUIDE_N; i++) { ctx.fillStyle = i === p ? '#3f8fd6' : '#c9c4d6'; circ(cx0 + (i - (GUIDE_N - 1) / 2) * 15 * q, ny, (i === p ? 5 : 4) * q); ctx.fill(); }
    if (p > 0) { pill(px + 16 * q, ny - as / 2, as, as, '#ffffff', INK); txt('‹', px + 16 * q + as / 2, ny - 2 * q, 34 * q, INK, 'center'); addBtn(px + 10 * q, ny - as / 2 - 6 * q, as + 12 * q, as + 12 * q, function () { guideMove(-1); }); }
    var last = p >= GUIDE_N - 1, rw = last ? Math.min(120 * q, pw * 0.34) : as, rx = px + pw - 16 * q - rw;
    pill(rx, ny - as / 2, rw, as, last ? '#3fbf6a' : '#3f8fd6', INK);
    txt(last ? '✓' : '›', rx + rw / 2, ny - (last ? 0 : 2 * q), last ? 26 * q : 34 * q, '#ffffff', 'center', INK);
    addBtn(rx - 6 * q, ny - as / 2 - 6 * q, rw + 12 * q, as + 12 * q, function () { if (!guideMove(1)) closePanel(); });
  }
  function drawShop() {
    var cols = land ? 2 : 1, n = 7, rows = Math.ceil(n / cols), head = 66 * q;
    var pw = Math.min(W - 20 * q, land ? 660 * q : 350 * q), ph = Math.min(H - 20 * q, head + rows * 70 * q + 12 * q);
    var o = panelFrame(pw, ph), px = o[0], py = o[1], i;
    closeX(px + pw - 56 * q, py + 10 * q, 46 * q, closePanel);
    txt(L.shop, px + 18 * q, py + 34 * q, 22 * q, '#3f8fd6', 'left', null, pw * 0.42);
    coinText(save.coins, px + pw * 0.62, py + 34 * q, 19 * q, '#ffffff', pw * 0.22);
    var cw = (pw - 20 * q) / cols, rh = (ph - head - 12 * q) / rows;
    for (i = 0; i < n; i++) {
      var x = px + 10 * q + (i % cols) * cw, y = py + head + Math.floor(i / cols) * rh, ir = Math.min(19 * q, rh * 0.3);
      var cost = -1, label = '', lv = 0, max = 0, t = i - 3;
      if (i === 0) { if (save.sl < NS) { cost = STONE_UNLOCK[save.sl]; label = stoneName(save.sl); } lv = save.sl; max = NS; }
      else if (i === 1) { if (save.dl < ND) cost = DESIGN_UNLOCK[save.dl]; lv = save.dl; max = ND; }
      else if (i === 2) { if (save.wt < 3) cost = WHEEL_KIND_COST[save.wt]; lv = save.wt; max = 3; }
      else { lv = save.tl[t]; max = TOOL_MAXES[t]; if (lv < max) cost = toolCost(t); label = t === 0 ? cap() + (lv < max ? ' → ' + CAPS[lv + 1] : '') : ['', '', '-5%', '+10%'][t]; }
      var can = cost >= 0 && save.coins >= cost;
      ctx.fillStyle = can ? '#d9f7d2' : '#e4e1ee'; rr(x + 3 * q, y + 3 * q, cw - 6 * q, rh - 6 * q, 14 * q); ctx.fill();
      ctx.strokeStyle = can ? '#3f9a3a' : '#b9b3c4'; ctx.lineWidth = 2.5 * q; ctx.stroke();
      var ix = x + 16 * q + ir, iy = y + rh / 2;
      if (i === 0) drawGemMini(Math.min(NS - 1, save.sl), ix, iy, ir);
      else if (i === 1) drawPiece(Math.min(ND - 1, save.dl), Math.max(0, save.sl - 1), ix, iy, ir * 1.1, 1);
      else if (i === 2) { drawWheelIcon(Math.min(2, save.wt), ix, iy - 3 * q, ir * 0.85, 0); pips(ix, iy + ir * 0.95, Math.min(3, save.wt + 1), 3 * q); }
      else drawToolIcon(t, ix, iy, ir);
      var tx = x + 28 * q + ir * 2, tw = cw - (28 * q + ir * 2) - 14 * q;
      txt(lv + '/' + max + (label ? '   ' + label : ''), tx, y + rh * 0.32, 15 * q, INK, 'left', null, tw);
      if (cost >= 0) { drawCoin(tx + 9 * q, y + rh * 0.7, 9 * q); txt(fmt(cost), tx + 24 * q, y + rh * 0.7 + 1, 16 * q, can ? '#2f6a2a' : '#c2382c', 'left', null, tw - 26 * q); }
      else txt('MAX', tx, y + rh * 0.7, 15 * q, '#8a84a0', 'left');
      (function (k) { addBtn(x, y, cw, rh, function () { shopAction(k); }); })(i);
    }
  }
  function drawAlbum() {
    var cols = land ? NS : ND, rows = land ? ND : NS, done = albCount() >= NS * ND, head = 62 * q, foot = done ? 66 * q : 10 * q;
    var pw = Math.min(W - 20 * q, land ? 680 * q : 350 * q), ph = Math.min(H - 20 * q, head + foot + rows * (land ? 56 : 62) * q);
    var o = panelFrame(pw, ph), px = o[0], py = o[1], s, d;
    closeX(px + pw - 56 * q, py + 10 * q, 46 * q, closePanel);
    txt(L.album + '  ' + albCount() + '/' + (NS * ND), px + 18 * q, py + 34 * q, 21 * q, '#8a5ad6', 'left', null, pw - 80 * q);
    var cw = (pw - 20 * q) / cols, ch = (ph - head - foot) / rows;
    for (s = 0; s < NS; s++) for (d = 0; d < ND; d++) {
      var c = land ? s : d, r = land ? d : s, x = px + 10 * q + c * cw, y = py + head + r * ch, got = save.alb[s * ND + d], open = s < save.sl && d < save.dl;
      ctx.fillStyle = got ? '#fff6d8' : (open ? '#ece8f6' : '#d5d0e0'); rr(x + 2 * q, y + 2 * q, cw - 4 * q, ch - 4 * q, 9 * q); ctx.fill();
      var z = Math.min(cw, ch) * 0.34;
      if (got) {
        drawPiece(d, s, x + cw / 2, y + ch / 2, z, 1);
        ctx.fillStyle = TIER_COLOR[got - 1]; rr(x + cw - 30 * q, y + 4 * q, 26 * q, 13 * q, 4 * q); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.2 * q; ctx.stroke();
        txt(TIER_MARK[got - 1], x + cw - 17 * q, y + 11 * q, 9 * q, INK, 'center');
      } else if (open) { ctx.globalAlpha = 0.25; drawPiece(d, s, x + cw / 2, y + ch / 2, z, 0); ctx.globalAlpha = 1; }
      else txt('?', x + cw / 2, y + ch / 2, z * 1.2, '#b3adc4', 'center');
    }
    if (done) bigBtn(cx0 - Math.min(250 * q, pw - 40 * q) / 2, py + ph - 60 * q, Math.min(250 * q, pw - 40 * q), 48 * q, '★ ' + L.again, '#ffb43c', '#8a4a10', newSeason, false);
  }

  function draw() {
    btns.length = 0;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.save();
    if (shake > 0.3) ctx.translate((Math.random() - 0.5) * shake * q, (Math.random() - 0.5) * shake * q);
    if (state === 'hub') drawHub();
    else if (state === 'street') { sceneSetup(); drawStreet(); fadeIn(); drawHud(true); }
    else drawRoom(state === 'boot' ? 0 : (state === 'pawn' ? 1 : (state === 'auction' ? 0 : 3)));
    if (state === 'hub' || state === 'street') { /* drawn above */ }
    else if (state === 'pick') drawPick();
    else if (state === 'cut') drawCut();
    else if (state === 'polish') drawPolish();
    else if (state === 'set') drawSet();
    else if (state === 'auction') drawAuction();
    else if (state === 'result') drawResult();
    else if (state === 'broken') drawBroken();
    else if (state === 'pawn') drawPawn();
    else txt(L.title, cx0, H * 0.45, 34 * q, '#ffffff', 'center', INK, W - 30 * q);
    for (var i = 0; i < parts.length; i++) { var p = parts[i]; ctx.globalAlpha = Math.min(1, p.life * 4); ctx.fillStyle = p.color; circ(p.x, p.y, p.r); ctx.fill(); }
    ctx.globalAlpha = 1;
    ctx.restore();
    if (panel === 'shop') drawShop(); else if (panel === 'album') drawAlbum(); else if (panel === 'guide') drawGuide();
    if (msgT > 0) { ctx.globalAlpha = Math.min(1, msgT * 3); txt(msg, cx0, H * 0.5, 24 * q, '#ffffff', 'center', INK, W - 40 * q); ctx.globalAlpha = 1; }
    if (adBusy) {
      ctx.fillStyle = 'rgba(12,21,25,0.6)'; ctx.fillRect(0, 0, W, H);
      for (var k = 0; k < 3; k++) { ctx.fillStyle = '#ffffff'; ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(tGlobal * 5 - k * 0.7)); circ(cx0 + (k - 1) * 22 * q, H / 2, 7 * q); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    if (flash > 0) { ctx.fillStyle = 'rgba(255,255,255,' + (flash * 0.5).toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); }
  }

  /* ================= Audio (Web Audio, synthesised) ================= */
  var AC = null, master = null, sfxBus = null, musicBus = null, echoBus = null, noiseBuf = null, vacGain = null;
  var audioOn = true, unlocked = false;
  var musicOn = false, nextNoteT = 0, step = 0, MUSIC_VOL = 0.7;
  function initAudio() {
    if (AC) return;
    var A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    try {
      AC = new A();
      master = AC.createGain(); master.gain.value = audioOn ? 1 : 0; master.connect(AC.destination);
      sfxBus = AC.createGain(); sfxBus.gain.value = save.sfx ? 0.9 : 0; sfxBus.connect(master);
      musicBus = AC.createGain(); musicBus.gain.value = 0.0001; musicBus.connect(master);
      echoBus = AC.createDelay(1); echoBus.delayTime.value = 0.43;
      var fb = AC.createGain(); fb.gain.value = 0.38; echoBus.connect(fb); fb.connect(echoBus);
      var wet = AC.createGain(); wet.gain.value = 0.3; echoBus.connect(wet); wet.connect(musicBus);
      var len = Math.floor(AC.sampleRate * 0.5);
      noiseBuf = AC.createBuffer(1, len, AC.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      // the vacuum: looped noise through a filter, faded in while digging
      var src = AC.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
      var f = vacFilter = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 1.4;
      vacGain = AC.createGain(); vacGain.gain.value = 0.0001;
      src.connect(f); f.connect(vacGain); vacGain.connect(sfxBus); src.start();
    } catch (e) { AC = null; }
  }
  function applyVolumes() {
    if (!AC) return;
    try {
      sfxBus.gain.value = save.sfx ? 0.9 : 0;
      var t = AC.currentTime;
      musicBus.gain.cancelScheduledValues(t);
      musicBus.gain.setTargetAtTime(musicOn && save.mus ? MUSIC_VOL : 0.0001, t, 0.06);
    } catch (e) { /* ignore */ }
  }
  function unlockAudio() { unlocked = true; initAudio(); syncAudioState(); }
  function syncAudioState() {
    if (!AC) return;
    var shouldRun = unlocked && audioOn && !paused;
    try {
      if (shouldRun && AC.state !== 'running') AC.resume();
      else if (!shouldRun && AC.state === 'running') AC.suspend();
      master.gain.value = audioOn ? 1 : 0;
    } catch (e) { /* ignore */ }
  }
  function canPlay() { return AC && audioOn && !paused && unlocked; }
  var vacOn = false;
  function vacSound(on) {
    if (!AC || !vacGain || on === vacOn) return;
    vacOn = on;
    try { vacGain.gain.setTargetAtTime(on ? 0.16 : 0.0001, AC.currentTime, 0.06); } catch (e) { /* ignore */ }
  }
  function tone(type, f0, f1, dur, vol, delay, bus) {
    if (!canPlay()) return;
    var t = AC.currentTime + (delay || 0);
    var o = AC.createOscillator(), g = AC.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(bus || sfxBus);
    o.start(t); o.stop(t + dur + 0.03);
  }
  function noise(dur, vol, freq, qq, delay, bus) {
    if (!canPlay()) return;
    var t = AC.currentTime + (delay || 0);
    var s = AC.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    var f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = qq || 1;
    var g = AC.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(bus || sfxBus);
    s.start(t, Math.random() * 0.3, dur + 0.03);
  }
  var vacFilter = null;
  function grindSound(on, p) {              // the wheel: the pitch climbs with the gauge
    vacSound(on);
    if (on && AC && vacFilter) { try { vacFilter.frequency.setTargetAtTime(500 + p * 2200, AC.currentTime, 0.03); } catch (e) { /* ignore */ } }
  }
  var sfx = {
    perfect: function (n) { var p = Math.pow(1.06, Math.min(12, n || 0)); tone('sine', 1047 * p, 1047 * p, 0.22, 0.2); tone('triangle', 1568 * p, 1568 * p, 0.3, 0.14, 0.05); tone('sine', 2093 * p, 2093 * p, 0.25, 0.07, 0.1); },
    good: function () { tone('sine', 784, 784, 0.16, 0.18); tone('triangle', 1175, 1175, 0.14, 0.08, 0.04); },
    weak: function () { tone('triangle', 260, 200, 0.16, 0.16); },
    crack: function () { noise(0.14, 0.4, 2600, 1.6); tone('square', 240, 90, 0.2, 0.12); },
    shatter: function () { noise(0.5, 0.45, 3400, 0.7); for (var i = 0; i < 5; i++) tone('triangle', 1800 - i * 220, 900 - i * 120, 0.16, 0.1, 0.04 * i); },
    stage: function () { var n = [659, 880, 1319]; for (var i = 0; i < n.length; i++) tone('triangle', n[i], n[i], 0.14, 0.16, i * 0.06); },
    fanfare: function (tier) { var n = [523, 659, 784, 1047, 1319, 1568]; for (var i = 0; i < 2 + (tier || 0); i++) tone('triangle', n[i], n[i], 0.18, 0.18, i * 0.07); },
    coin: function () { tone('sine', 1320, 1760, 0.07, 0.14); tone('sine', 1760, 2093, 0.09, 0.1, 0.07); },
    click: function () { tone('sine', 660, 880, 0.05, 0.16); },
    nope: function () { tone('square', 160, 120, 0.12, 0.09); }
  };

  /* ---- Music: "Jewel Box", a slow waltz in G major for a music box: bass on the first beat, soft chords on the
     second and third, melody on top; every second time round a high twinkle joins in. Sixteen bars, about 26 s. ---- */
  function voice(type, f0, when, att, dur, vol, dest) {
    var o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, when);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(vol, when + att);
    g.gain.exponentialRampToValueAtTime(0.0001, when + att + dur);
    o.connect(g); g.connect(dest);
    o.start(when); o.stop(when + att + dur + 0.03);
    return g;
  }
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  var CHORDS = [[43, 0], [40, 1], [48, 0], [50, 0], [43, 0], [40, 1], [45, 1], [50, 0], [48, 0], [50, 0], [47, 1], [40, 1], [48, 0], [50, 0], [43, 0], [43, 0]];
  var MEL = [
    79, 0, 83, 0, 86, 0,   88, 0, 86, 0, 83, 0,   84, 0, 88, 0, 84, 0,   86, 0, 0, 0, 81, 0,
    79, 0, 83, 0, 86, 0,   91, 0, 88, 0, 86, 0,   84, 0, 81, 0, 84, 0,   86, 0, 0, 0, 0, 0,
    88, 0, 84, 0, 79, 0,   90, 0, 86, 0, 81, 0,   86, 0, 83, 0, 78, 0,   79, 0, 0, 0, 76, 0,
    88, 0, 84, 0, 79, 0,   90, 0, 86, 0, 90, 0,   91, 0, 86, 0, 83, 0,   79, 0, 0, 0, 0, 0];
  var STEP_LEN = 0.27;                    // one eighth-note; six to the bar
  function playStep(n, when) {
    var s = n % 6, bar = Math.floor(n / 6) % 16, second = Math.floor(n / 96) % 2 === 1;
    var ch = CHORDS[bar], root = ch[0], third = ch[1] ? 3 : 4, m = MEL[bar * 6 + s];
    if (m) {
      var f = mtof(m);
      voice('sine', f, when, 0.005, 0.7, 0.18, musicBus).connect(echoBus);
      voice('triangle', f * 2, when, 0.005, 0.22, 0.03, musicBus);
      voice('sine', f * 3, when, 0.004, 0.1, 0.03, musicBus);
    }
    if (s === 0) { voice('sine', mtof(root), when, 0.015, 0.7, 0.24, musicBus); voice('sine', mtof(root + 12), when, 0.015, 0.4, 0.1, musicBus); }
    if (s === 2 || s === 4) {
      voice('triangle', mtof(root + 12 + third), when, 0.01, 0.2, 0.05, musicBus);
      voice('triangle', mtof(root + 19), when, 0.01, 0.2, 0.05, musicBus);
    }
    if (second && s % 2 === 1) voice('sine', mtof([root + 36, root + 36 + third, root + 43][(s - 1) / 2]), when, 0.004, 0.16, 0.03, musicBus).connect(echoBus);
  }
  function musicTick() {
    if (!musicOn || !save.mus || !canPlay()) return;
    var now = AC.currentTime;
    if (nextNoteT < now - 0.3) nextNoteT = now + 0.05;
    while (nextNoteT < now + 0.2) { playStep(step, Math.max(now, nextNoteT)); nextNoteT += STEP_LEN; step++; }
  }
  function setMusic(on) { musicOn = on; applyVolumes(); if (on) { step = 0; nextNoteT = 0; } }

  /* ================= Main loop ================= */
  function frame(now) {
    rafId = 0;
    if (paused) return;
    if (introOn) { lastT = now; rafId = requestAnimationFrame(frame); return; }      // nothing runs under the intro
    resize();
    var dt = lastT ? (now - lastT) / 1000 : 0.016;
    lastT = now;
    if (dt > 0.05) dt = 0.05;
    if (dt < 0) dt = 0;
    update(dt);
    draw();
    rafId = requestAnimationFrame(frame);
  }
  // BloxMedia studio intro (in index.html): the game loads under it and starts when it is gone; gameReady only then.
  // Without the intro (e.g. the local test bench that loads game.js alone) the game starts straight away.
  var introOn = !!window.BMSplash;
  function introDone(fn) {
    window.GT_TITLE = L.title;                 // the game's title card (after the studio intro) shows it in the player's language
    function go() { introOn = false; lastT = 0; fn(); }
    if (window.BMSplash) { window.BMSplash.loaded(); window.BMSplash.onDone(go); } else go();
  }



  /* ================= Boot ================= */
  function boot() {
    resize();
    setLang('en');
    state = 'boot';
    draw();

    // SDK wiring
    if (IN_YT) {
      sdkTry(function () { audioOn = !!YT.system.isAudioEnabled(); });
      sdkTry(function () { YT.system.onAudioEnabledChange(function (on) { audioOn = !!on; syncAudioState(); }); });
      sdkTry(function () { YT.system.onPause(function () { setPaused(true); }); });
      sdkTry(function () { YT.system.onResume(function () { setPaused(false); }); });
    }
    window.addEventListener('resize', function () { resize(); if (paused) draw(); });

    // First frame is already on screen (synchronous draw above): tell YouTube, then load, then go interactive.
    // Nothing here waits for requestAnimationFrame: the WebView can be hidden or zero-sized while loading.
    sdkTry(function () { if (YT) YT.game.firstFrameReady(); });
    Promise.all([loadSaveData(), loadLang()]).then(function () {
      enterHub();
      if (!(save.tut & 64)) { save.tut |= 64; openGuide(0); }
      introDone(function () { sdkTry(function () { if (YT) YT.game.gameReady(); }); });
    });
    realtime = true;
    rafId = requestAnimationFrame(frame);
  }


  boot();
})();
