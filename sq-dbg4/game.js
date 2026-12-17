/* Squishy Evolution — original merge-and-evolve idle game with squishy toys.
   Plain Canvas 2D + Web Audio, no engine, no assets, no network requests. */
(function () {
  'use strict';
  __L('game.js top');

  var TAU = Math.PI * 2;
  var FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";
  var cv = document.getElementById('c');
  var ctx = cv.getContext('2d', { alpha: false });

  /* ================= YouTube Playables SDK adapter ================= */
  var YT = (typeof window.ytgame === 'object' && window.ytgame) ? window.ytgame : null;
  var IN_YT = !!(YT && YT.IN_PLAYABLES_ENV);
  var LS_KEY = 'squishy-evolution-save-v1';

  function sdkTry(fn) { try { return fn(); } catch (e) { return undefined; } }
  function logWarn() { sdkTry(function () { if (YT && YT.health && YT.health.logWarning) YT.health.logWarning(); }); }
  function logErr() { sdkTry(function () { if (YT && YT.health && YT.health.logError) YT.health.logError(); }); }
  window.addEventListener('error', logErr);
  window.addEventListener('unhandledrejection', logErr);

  /* ================= Save data ================= */
  // up: levels of the six upgrades the player buys (see UPG below)
  var save = { v: 2, coins: 0, maxT: 1, board: [1, 1, 1, 1], bought: 0, stars: 0, merges: 0, ts: 0, tut: 0, mus: 1, sfx: 1, up: [0, 0, 0, 0, 0, 0] };
  var saveApplied = false;

  function applySave(str) {
    if (!str || typeof str !== 'string') return;
    var d, i;
    try { d = JSON.parse(str); } catch (e) { logWarn(); return; }
    if (!d || typeof d !== 'object') return;
    // Cloud data can arrive late: adopt it only if it is at least as far as the game being played.
    var cur = save.stars * 1000 + save.maxT, inc = (d.stars | 0) * 1000 + (d.maxT | 0);
    if (state !== 'boot' && (inc < cur || (inc === cur && (d.merges | 0) <= save.merges))) return;
    save.coins = Math.max(0, +d.coins || 0);
    save.maxT = Math.max(1, Math.min(MAXT, d.maxT | 0));
    save.stars = Math.max(0, d.stars | 0);
    save.bought = Math.max(0, d.bought | 0);
    save.merges = Math.max(0, d.merges | 0);
    save.ts = +d.ts || 0;
    save.tut = d.tut ? 1 : 0;
    var upIn = Array.isArray(d.up) ? d.up : null;
    for (i = 0; i < UPG.length; i++) save.up[i] = upIn ? Math.max(0, Math.min(UPG[i].max, upIn[i] | 0)) : 0;
    if (!upIn) {
      // A save from before the upgrade shop: keep what the old automatic rules had already given.
      save.up[0] = Math.max(0, save.maxT - 5);
      save.up[2] = Math.min(UPG[2].max, 2 + 2 * worldOf(save.maxT));
    }
    save.up[0] = Math.min(save.up[0], upLimit(0));
    save.board = [];
    if (Array.isArray(d.board)) {
      for (i = 0; i < d.board.length && save.board.length < CAP_MAX; i++) {
        var t = d.board[i] | 0;
        // nothing may sit below the tier that bags bring: it could never find a twin
        if (t >= 1 && t <= MAXT) save.board.push(Math.max(bagTier(), Math.min(t, save.maxT)));
      }
    }
    save.up[2] = Math.max(save.up[2], Math.min(UPG[2].max, save.board.length - CAP_BASE));
    if (d.mus === 0 || d.mus === 1) save.mus = d.mus;
    if (d.sfx === 0 || d.sfx === 1) save.sfx = d.sfx;
    saveApplied = true;
    applyVolumes();
    if (state !== 'boot') restoreFromSave();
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
    __L('loadData called'); try { YT.game.loadData().then(function(s){__L('loadData resolved');ok(s)}, function(e){__L('loadData rejected');fail(e)}); } catch (e) { fail(); }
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
    var str = JSON.stringify(Object.assign({}, save, { dbg: window.__LOG }));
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

  // Rewarded ad: strictly opt-in (called only from the player's tap on the Continue button).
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
    en: { title: 'SQUISHY EVOLUTION', hint: 'DRAG ONE ONTO ITS TWIN', full: 'NO SPACE!', fresh: 'NEW!', back: 'WELCOME BACK!', collect: 'COLLECT', noad: 'NO AD AVAILABLE', album: 'ALBUM', done: 'ALL COLLECTED!', again: 'NEW COLLECTION', ups: 'UPGRADES', u0: 'Squishy level', u1: 'Faster bags', u2: 'Bigger tray', u3: 'More coins', u4: 'Lucky bags', u5: 'Offline coins' },
    pl: { title: 'SQUISHY EWOLUCJA', hint: 'PRZECIĄGNIJ NA TAKIEGO SAMEGO', full: 'BRAK MIEJSCA!', fresh: 'NOWY!', back: 'WITAJ Z POWROTEM!', collect: 'ODBIERZ', noad: 'BRAK REKLAMY', album: 'ALBUM', done: 'WSZYSTKIE ZEBRANE!', again: 'NOWA KOLEKCJA', ups: 'ULEPSZENIA', u0: 'Poziom squishy', u1: 'Szybsze torebki', u2: 'Większa tacka', u3: 'Więcej monet', u4: 'Szczęśliwe torebki', u5: 'Monety offline' },
    es: { hint: 'ARRASTRA UNO SOBRE SU GEMELO', full: '¡SIN ESPACIO!', fresh: '¡NUEVO!', back: '¡BIENVENIDO DE NUEVO!', collect: 'RECOGER', noad: 'SIN ANUNCIO', album: 'ÁLBUM', done: '¡TODOS REUNIDOS!', again: 'NUEVA COLECCIÓN', ups: 'MEJORAS', u0: 'Nivel de squishy', u1: 'Bolsas más rápidas', u2: 'Bandeja más grande', u3: 'Más monedas', u4: 'Bolsas de la suerte', u5: 'Monedas offline' },
    pt: { hint: 'ARRASTE UM SOBRE O SEU GÊMEO', full: 'SEM ESPAÇO!', fresh: 'NOVO!', back: 'BEM-VINDO DE VOLTA!', collect: 'COLETAR', noad: 'SEM ANÚNCIO', album: 'ÁLBUM', done: 'TODOS COLETADOS!', again: 'NOVA COLEÇÃO', ups: 'MELHORIAS', u0: 'Nível dos squishies', u1: 'Sacos mais rápidos', u2: 'Bandeja maior', u3: 'Mais moedas', u4: 'Sacos da sorte', u5: 'Moedas offline' },
    de: { hint: 'ZIEHE EINS AUF SEINEN ZWILLING', full: 'KEIN PLATZ!', fresh: 'NEU!', back: 'WILLKOMMEN ZURÜCK!', collect: 'EINSAMMELN', noad: 'KEINE WERBUNG', album: 'ALBUM', done: 'ALLE GESAMMELT!', again: 'NEUE SAMMLUNG', ups: 'UPGRADES', u0: 'Squishy-Stufe', u1: 'Schnellere Tüten', u2: 'Größeres Tablett', u3: 'Mehr Münzen', u4: 'Glückstüten', u5: 'Offline-Münzen' },
    fr: { hint: 'FAIS GLISSER SUR SON JUMEAU', full: 'PLUS DE PLACE !', fresh: 'NOUVEAU !', back: 'BON RETOUR !', collect: 'RÉCUPÉRER', noad: 'PAS DE PUB', album: 'ALBUM', done: 'TOUS COLLECTÉS !', again: 'NOUVELLE COLLECTION', ups: 'AMÉLIORATIONS', u0: 'Niveau des squishies', u1: 'Sachets plus rapides', u2: 'Plateau plus grand', u3: 'Plus de pièces', u4: 'Sachets chanceux', u5: 'Pièces hors ligne' },
    it: { hint: 'TRASCINA SUL SUO GEMELLO', full: 'NON C’È SPAZIO!', fresh: 'NUOVO!', back: 'BENTORNATO!', collect: 'RITIRA', noad: 'NESSUN ANNUNCIO', album: 'ALBUM', done: 'TUTTI RACCOLTI!', again: 'NUOVA COLLEZIONE', ups: 'POTENZIAMENTI', u0: 'Livello squishy', u1: 'Bustine più veloci', u2: 'Vassoio più grande', u3: 'Più monete', u4: 'Bustine fortunate', u5: 'Monete offline' },
    tr: { hint: 'İKİZİNİN ÜSTÜNE SÜRÜKLE', full: 'YER YOK!', fresh: 'YENİ!', back: 'TEKRAR HOŞ GELDİN!', collect: 'TOPLA', noad: 'REKLAM YOK', album: 'ALBÜM', done: 'HEPSİ TOPLANDI!', again: 'YENİ KOLEKSİYON', ups: 'YÜKSELTMELER', u0: 'Squishy seviyesi', u1: 'Daha hızlı paketler', u2: 'Daha büyük tepsi', u3: 'Daha çok altın', u4: 'Şanslı paketler', u5: 'Çevrimdışı altın' },
    id: { hint: 'SERET KE KEMBARANNYA', full: 'TIDAK ADA TEMPAT!', fresh: 'BARU!', back: 'SELAMAT DATANG KEMBALI!', collect: 'AMBIL', noad: 'IKLAN TIDAK ADA', album: 'ALBUM', done: 'SEMUA TERKUMPUL!', again: 'KOLEKSI BARU', ups: 'PENINGKATAN', u0: 'Level squishy', u1: 'Kantong lebih cepat', u2: 'Nampan lebih besar', u3: 'Koin lebih banyak', u4: 'Kantong beruntung', u5: 'Koin offline' },
    ru: { hint: 'ПЕРЕТАЩИ НА ТАКОГО ЖЕ', full: 'НЕТ МЕСТА!', fresh: 'НОВЫЙ!', back: 'С ВОЗВРАЩЕНИЕМ!', collect: 'ЗАБРАТЬ', noad: 'НЕТ РЕКЛАМЫ', album: 'АЛЬБОМ', done: 'ВСЕ СОБРАНЫ!', again: 'НОВАЯ КОЛЛЕКЦИЯ', ups: 'УЛУЧШЕНИЯ', u0: 'Уровень сквиши', u1: 'Пакетики быстрее', u2: 'Поднос больше', u3: 'Больше монет', u4: 'Счастливые пакетики', u5: 'Монеты офлайн' },
    ja: { hint: '同じものに重ねよう', full: 'スペースがない！', fresh: 'NEW！', back: 'おかえり！', collect: '受け取る', noad: '広告なし', album: 'アルバム', done: 'コンプリート！', again: '新しいコレクション', ups: 'アップグレード', u0: 'スクイーズのレベル', u1: '袋が早く届く', u2: 'トレーを広く', u3: 'コインアップ', u4: 'ラッキー袋', u5: 'オフライン収入' },
    ko: { hint: '같은 것 위로 끌어다 놓기', full: '공간이 없어요!', fresh: 'NEW!', back: '다시 오셨네요!', collect: '받기', noad: '광고 없음', album: '앨범', done: '모두 수집!', again: '새 컬렉션', ups: '업그레이드', u0: '스퀴시 레벨', u1: '더 빠른 봉지', u2: '더 큰 트레이', u3: '코인 증가', u4: '행운 봉지', u5: '오프라인 코인' }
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

  /* ================= The squishies ================= */
  // One entry per evolution tier. Everything is drawn by code from this description.
  // The cast follows what squishy fans buy in 2026: food shapes first (butter, dumpling, cubes, cheese),
  // then silicone-style animals, then the "rare" finishes (jelly, glitter, glow, galaxy, gold).
  // shape: ball | bun | drop | cube | loaf | star | cloud | donut
  // ears:  cat | bunny | bear | gills | wings | beans     top: sprout | leaf | horn | crown | bow | cherry | halo | cream | orange | tuft
  // pat:   spots | stripes | glaze | pleats | toast | jelly | stars | glitter | rainbow | holes | seeds | butter | scores | bar
  // face:  0 dots, 1 sparkle, 2 sleepy, 3 happy, 4 derp      extras: beak, snout, glow
  var SQ = [
    { en: 'Mochi Ball', pl: 'Kulka mochi', shape: 'ball', c: '#fff6ee', d: '#f1d6c8', face: 0 },
    { en: 'Soup Dumpling', pl: 'Pierożek', shape: 'bun', c: '#fff4dc', d: '#ecc890', pat: 'pleats', face: 3 },
    { en: 'Butter Block', pl: 'Kostka masła', shape: 'loaf', c: '#fff0a8', d: '#f0c548', pat: 'butter', face: 0 },
    { en: 'Bao Bun', pl: 'Bułeczka bao', shape: 'ball', c: '#ffffff', d: '#e6dcd2', pat: 'pleats', face: 2 },
    { en: 'Cheese Cube', pl: 'Kostka sera', shape: 'cube', c: '#ffd75a', d: '#f0a020', pat: 'holes', face: 4 },
    { en: 'Ice Cube', pl: 'Kostka lodu', shape: 'cube', c: '#e2f7ff', d: '#86cdf2', pat: 'jelly', face: 1 },
    { en: 'Strawberry', pl: 'Truskawka', shape: 'drop', c: '#ff7a8a', d: '#e23a5a', pat: 'seeds', top: 'leaf', face: 3 },
    { en: 'Cat Paw', pl: 'Kocia łapka', shape: 'ball', c: '#ffd0e2', d: '#f58ab4', ears: 'beans', pat: 'jelly', face: 1 },
    { en: 'Chick', pl: 'Kurczaczek', shape: 'ball', c: '#fff08a', d: '#f5c020', top: 'tuft', beak: 1, face: 0 },
    { en: 'Bunny', pl: 'Króliczek', shape: 'drop', c: '#ffffff', d: '#d9dcf2', ears: 'bunny', face: 3 },
    { en: 'Hamster', pl: 'Chomik', shape: 'ball', c: '#fff0d6', d: '#f0b068', ears: 'bear', pat: 'spots', face: 4 },
    { en: 'Capybara', pl: 'Kapibara', shape: 'loaf', c: '#d9a871', d: '#a8743e', ears: 'bear', top: 'orange', snout: 1, face: 2 },
    { en: 'Axolotl', pl: 'Aksolotl', shape: 'loaf', c: '#ffc4dc', d: '#f080b0', ears: 'gills', face: 3 },
    { en: 'Baguette', pl: 'Bagietka', shape: 'loaf', c: '#f2c98a', d: '#c98a45', pat: 'scores', face: 0 },
    { en: 'Cupcake', pl: 'Babeczka', shape: 'cube', c: '#f0c288', d: '#c08040', pat: 'glaze', p: '#ff9ac0', top: 'cream', face: 1 },
    { en: 'Jelly Bear', pl: 'Żelkowy miś', shape: 'ball', c: '#ff9aa8', d: '#e84a6a', ears: 'bear', pat: 'jelly', face: 3 },
    { en: 'Golden Mango', pl: 'Złote mango', shape: 'drop', c: '#ffd04a', d: '#f58a1c', top: 'leaf', face: 2 },
    { en: 'Jelly Blob', pl: 'Galaretka', shape: 'bun', c: '#a8f2e6', d: '#35b8b0', pat: 'jelly', face: 4 },
    { en: 'Glitter Ball', pl: 'Brokatowa kula', shape: 'ball', c: '#d9b8ff', d: '#8a5ae0', pat: 'glitter', face: 1 },
    { en: 'Glow Dumpling', pl: 'Świecący pierożek', shape: 'bun', c: '#d6ffa8', d: '#5ad070', pat: 'pleats', glow: '#9dff6a', face: 3 },
    { en: 'Galaxy Bao', pl: 'Galaktyczne bao', shape: 'ball', c: '#5a4ad0', d: '#22145e', pat: 'stars', face: 1 },
    { en: 'Rainbow Jelly', pl: 'Tęczowa galaretka', shape: 'drop', c: '#ffffff', d: '#c8c8e8', pat: 'rainbow', face: 3 },
    { en: 'Gold Bar', pl: 'Sztabka złota', shape: 'loaf', c: '#ffe27a', d: '#e09a1c', pat: 'bar', face: 1 },
    { en: 'Squishy King', pl: 'Król Squishy', shape: 'ball', c: '#ffd86a', d: '#e8961c', top: 'crown', pat: 'glitter', glow: '#ffe27a', face: 1 }
  ];
  var MAXT = SQ.length;

  /* ================= Balance ================= */
  var CAP_BASE = 8, CAP_MAX = 16;
  var CRATE_EVERY = 12;         // seconds between free blind bags before any upgrade
  var LVL_GAP = 4;              // the shop sells at best this many tiers below the best squishy found so far
  var BAG_BEHIND = 2;           // free bags hold a squishy this many tiers below the one sold in the shop
  // Prices climb faster (x3.8 a tier) than income (x2.2 a tier): every new squishy takes longer than the last.
  // Whole collection in the simulation (debug block), after shortening the game to about 2 hours:
  // about 2 h for a bot that puts upgrades first, 2 h 35 min for one that buys everything it can,
  // 1 h 35 min with every ad, 1 h 15 min with every ad and non-stop tapping.
  var PRICE0 = 25, PRICE_TIER = 3.8, PRICE_GROW = 1.15;
  var BOOST_LEN = 180;          // seconds of doubled income for one rewarded ad
  var GIFT_EVERY = 120, GIFT_STAY = 25;
  var TAP_SHARE = 0.2;          // a tap pays this share of one second of the squishy's income
  var OFFLINE_CAP = 7200;
  // Upgrades, bought with coins in the upgrade shop. Nothing in the game improves by itself any more.
  // Price of the next level: c0 * g ^ level.
  var UPG = [
    { max: MAXT - 1 - LVL_GAP, c0: 300, g: 3.5 },   // 0 squishy level: the tier that the shop and the bags hand out
    { max: 8, c0: 400, g: 9 },            // 1 faster bags: one second less per level
    { max: CAP_MAX - CAP_BASE, c0: 250, g: 11 },   // 2 bigger tray: one more place per level
    { max: 20, c0: 200, g: 3.6 },         // 3 more coins: +25% income per level
    { max: 5, c0: 3000, g: 40 },          // 4 lucky bags: more bags with a squishy one level higher
    { max: 7, c0: 600, g: 14 }            // 5 offline coins: +10% of the income while away
  ];
  function incomeOf(t) { return Math.pow(2.2, t - 1); }                 // coins per second
  function worldOf(t) { return Math.min(2, Math.floor((t - 1) / 8)); }
  // The squishy level can only follow discoveries: it stays LVL_GAP tiers behind the best squishy found.
  function upLimit(i) { return i === 0 ? Math.max(0, Math.min(UPG[0].max, save.maxT - 1 - LVL_GAP)) : UPG[i].max; }
  function upCost(i) { return Math.ceil(UPG[i].c0 * Math.pow(UPG[i].g, save.up[i])); }
  function spawnTier() { return 1 + save.up[0]; }
  // Nothing on the board is ever lower than the bag tier, so every squishy can still find a twin.
  function bagTier() { return Math.max(1, spawnTier() - BAG_BEHIND); }
  function crateEvery() { return Math.max(3, CRATE_EVERY - save.up[1]); }
  function capacity() { return CAP_BASE + save.up[2]; }
  function incomeMul() { return 1 + 0.25 * save.up[3]; }
  function luck(lv) { return 0.1 + 0.08 * lv; }
  function offlineRate(lv) { return 0.3 + 0.1 * lv; }
  function buyPrice() { return Math.ceil(PRICE0 * Math.pow(PRICE_TIER, spawnTier() - 1) * Math.pow(PRICE_GROW, save.bought)); }
  function crateTier() { return Math.min(save.maxT, bagTier() + (Math.random() < luck(save.up[4]) ? 1 : 0)); }
  function multiplier() { return (1 + save.stars) * incomeMul() * (boostT > 0 ? 2 : 1); }
  function nameOf(t) { var s = SQ[t - 1]; return (LANG === 'pl' ? s.pl : s.en) || s.en; }
  function fmt(n) {
    n = Math.floor(n);
    if (n < 1000) return String(n);
    var units = ['K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp'], i = -1;
    while (n >= 1000 && i < units.length - 1) { n /= 1000; i++; }
    return (n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1) : n.toFixed(2)) + units[i];
  }

  /* ================= Layout ================= */
  var W = 0, H = 0, DPR = 1, u = 1, q = 1, cx = 0, TOP = 0;
  var land = false, bx0 = 0, by0 = 0, bw = 0, bh = 0, su = 1, barH = 0, colW = 0;
  function resize() {
    var w = Math.max(1, window.innerWidth || document.documentElement.clientWidth || 1);
    var h = Math.max(1, window.innerHeight || document.documentElement.clientHeight || 1);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w === W && h === H && dpr === DPR) return;
    W = w; H = h; DPR = dpr;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    u = Math.min(W / 400, H / 680);
    q = Math.max(u, Math.min(0.9, H / 420, W / 300));
    cx = W / 2; TOP = 0;
    var obw = bw, obh = bh;
    land = W > H * 1.15;
    if (land) {                       // board on the left, controls in a column on the right
      colW = Math.min(230 * q, W * 0.38);
      bx0 = 10 * q; by0 = 10 * q; bw = W - colW - 20 * q; bh = H - 20 * q; barH = 0;
    } else {                          // coins on top, board in the middle, buttons at the bottom
      barH = 112 * q; colW = 0;
      bx0 = 10 * q; by0 = TOP + 92 * q; bw = W - 20 * q; bh = H - by0 - barH - 6 * q;
    }
    bw = Math.max(40, bw); bh = Math.max(40, bh);
    su = Math.max(0.3, Math.min(1.5, Math.sqrt(bw * bh / 150000), bw / 330, bh / 260));
    if (obw > 0 && obh > 0) {         // keep every squishy where it was, proportionally
      for (var i = 0; i < items.length; i++) { items[i].x *= bw / obw; items[i].y *= bh / obh; }
    }
  }

  /* ================= Audio (Web Audio, synthesised) ================= */
  var AC = null, master = null, sfxBus = null, musicBus = null, echoBus = null, noiseBuf = null;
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
      // a quiet echo for the music-box melody
      echoBus = AC.createDelay(1); echoBus.delayTime.value = 0.36;
      var fb = AC.createGain(); fb.gain.value = 0.3; echoBus.connect(fb); fb.connect(echoBus);
      var wet = AC.createGain(); wet.gain.value = 0.22; echoBus.connect(wet); wet.connect(musicBus);
      var len = Math.floor(AC.sampleRate * 0.5);
      noiseBuf = AC.createBuffer(1, len, AC.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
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
  function unlockAudio() {
    unlocked = true;
    initAudio();
    syncAudioState();
  }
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

  function tone(type, f0, f1, dur, vol, delay, bus) {
    if (!canPlay()) return;
    var t = AC.currentTime + (delay || 0);
    var o = AC.createOscillator(), g = AC.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(bus || sfxBus);
    o.start(t); o.stop(t + dur + 0.03);
  }
  function noise(dur, vol, freq, q, delay, bus) {
    if (!canPlay()) return;
    var t = AC.currentTime + (delay || 0);
    var s = AC.createBufferSource(); s.buffer = noiseBuf;
    var f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q || 1;
    var g = AC.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(bus || sfxBus);
    s.start(t, Math.random() * 0.3, dur + 0.03);
  }
  var sfx = {
    squish: function (p) { p = p || 1; tone('sine', 430 * p, 190 * p, 0.11, 0.3); noise(0.07, 0.14, 700 * p, 0.8); },
    boing: function (p) { p = p || 1; tone('sine', 170 * p, 400 * p, 0.13, 0.1); },
    pop: function () { tone('sine', 340, 980, 0.07, 0.3); noise(0.03, 0.22, 2400, 1.5); },
    merge: function (t) {
      var p = 1 + ((t - 1) % 8) * 0.06;
      tone('sine', 380 * p, 760 * p, 0.12, 0.3); tone('triangle', 760 * p, 1140 * p, 0.14, 0.2, 0.09); noise(0.05, 0.16, 1800, 1);
    },
    fresh: function () { var n = [523, 659, 784, 1047, 1319]; for (var i = 0; i < n.length; i++) tone('triangle', n[i], n[i], 0.15, 0.2, i * 0.07); },
    buy: function () { tone('sine', 300, 520, 0.09, 0.26); tone('sine', 660, 660, 0.08, 0.16, 0.08); },
    up: function () { var n = [523, 784, 1047]; for (var i = 0; i < n.length; i++) tone('triangle', n[i], n[i] * 1.02, 0.12, 0.2, i * 0.06); noise(0.06, 0.1, 3200, 1, 0.12); },
    coin: function () { tone('sine', 1320, 1760, 0.05, 0.07); },
    click: function () { tone('sine', 660, 880, 0.05, 0.16); },
    nope: function () { tone('square', 160, 120, 0.12, 0.1); }
  };

  /* ---- Music: "Picnic Bounce", a 16-bar tune in C major on a lightly swung eighth-note grid.
     Music-box melody, bouncy bass, off-beat chords and soft percussion; every second time round a
     high arpeggio joins in, so the tune repeats exactly only after about a minute. ---- */
  function voice(type, f0, when, att, dur, vol, dest, f1) {
    var o = AC.createOscillator(), g = AC.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, when);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, when + dur);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(vol, when + att);                // short attack: no clicks
    g.gain.exponentialRampToValueAtTime(0.0001, when + att + dur);
    o.connect(g); g.connect(dest);
    o.start(when); o.stop(when + att + dur + 0.03);
    return g;
  }
  function hat(when, dur, vol, freq) {
    var s = AC.createBufferSource(); s.buffer = noiseBuf;
    var f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.2;
    var g = AC.createGain();
    g.gain.setValueAtTime(vol, when);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    s.connect(f); f.connect(g); g.connect(musicBus);
    s.start(when, Math.random() * 0.3, dur + 0.03);
  }
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function musicBox(m, when, vol) {
    var f = mtof(m);
    voice('sine', f, when, 0.005, 0.5, vol, musicBus).connect(echoBus);
    voice('triangle', f * 2, when, 0.005, 0.22, vol * 0.16, musicBus);
    voice('sine', f * 3, when, 0.004, 0.1, vol * 0.2, musicBus);
  }
  // One chord per bar: [bass note, minor?]. Part A (bars 1-8) and part B (bars 9-16).
  var CHORDS = [[48, 0], [45, 1], [41, 0], [43, 0], [48, 0], [45, 1], [41, 0], [43, 0],
    [41, 0], [43, 0], [40, 1], [45, 1], [41, 0], [43, 0], [48, 0], [48, 0]];
  // Melody, eight eighth-notes per bar (MIDI notes, 0 = rest).
  var MEL = [
    76, 0, 79, 0, 84, 0, 79, 0,   81, 0, 79, 76, 0, 0, 72, 0,   77, 0, 81, 0, 84, 0, 81, 0,   79, 0, 0, 74, 79, 0, 83, 0,
    84, 0, 79, 0, 76, 0, 79, 0,   81, 0, 84, 81, 0, 0, 76, 0,   77, 0, 76, 0, 74, 0, 72, 0,   74, 0, 79, 0, 0, 0, 0, 0,
    81, 81, 0, 84, 0, 81, 0, 0,   83, 83, 0, 86, 0, 83, 0, 0,   79, 0, 76, 0, 83, 0, 79, 0,   81, 0, 0, 76, 72, 0, 0, 0,
    81, 81, 0, 84, 0, 81, 0, 0,   83, 83, 0, 86, 0, 88, 0, 0,   84, 0, 79, 0, 76, 0, 79, 0,   84, 0, 0, 0, 72, 0, 0, 0];
  var BASSPAT = [0, -1, -1, 12, 7, -1, 0, -1];     // semitones above the bass note, -1 = rest
  function playStep(n, when) {
    var s = n % 8, bar = Math.floor(n / 8) % 16, second = Math.floor(n / 128) % 2 === 1;
    var ch = CHORDS[bar], root = ch[0], third = ch[1] ? 3 : 4, k;
    var m = MEL[bar * 8 + s];
    if (m) musicBox(m, when, 0.2);
    if (BASSPAT[s] >= 0) {
      var bf = mtof(root + BASSPAT[s]);
      voice('triangle', bf, when, 0.008, 0.26, 0.3, musicBus);
      voice('sine', bf * 2, when, 0.008, 0.16, 0.1, musicBus);       // overtone: small speakers have no bass
    }
    if (s === 2 || s === 6) {                                        // off-beat chord, one octave above the bass
      var tri = [root + 12, root + 12 + third, root + 19];
      for (k = 0; k < 3; k++) voice('triangle', mtof(tri[k]), when, 0.008, 0.16, 0.05, musicBus);
      hat(when, 0.07, 0.07, 1900);                                   // soft snap
    }
    if (second && s % 2 === 1) {                                     // second time round: high arpeggio
      var arp = [root + 36, root + 36 + third, root + 43, root + 36 + third][(s - 1) / 2];
      voice('sine', mtof(arp), when, 0.004, 0.16, 0.05, musicBus).connect(echoBus);
    }
    if (s === 0 || s === 4) voice('sine', 130, when, 0.003, 0.13, 0.2, musicBus, 48);   // soft kick
    hat(when, 0.035, s % 2 ? 0.04 : 0.022, 6500);                    // shaker
  }
  function musicTick() {
    if (!musicOn || !save.mus || !canPlay()) return;
    var now = AC.currentTime;
    if (nextNoteT < now - 0.2) nextNoteT = now + 0.05;
    var sd = boostT > 0 ? 0.21 : 0.238;                              // one eighth-note (about 126 bpm)
    while (nextNoteT < now + 0.16) {
      playStep(step, Math.max(now, nextNoteT) + (step % 2 ? sd * 0.14 : 0));
      nextNoteT += sd; step++;
    }
  }
  function setMusic(on) {
    musicOn = on;
    applyVolumes();
    if (on) { step = 0; nextNoteT = 0; }
  }

  /* ================= Game state ================= */
  var state = 'boot';            // boot | play
  var panel = '';                // '' | album | offline | up
  var paused = false, pausedAt = 0;
  var tGlobal = 0, lastT = 0, rafId = 0;

  var items = [], nextId = 1;
  var coins = 0, boostT = 0, crateT = 3, giftT = 40, giftOn = 0;
  var offline = 0, offSeq = 0, offDoubled = -1, albumSel = 0, msgT = 0, msg = '';
  var banner = null, dirty = false, saveT = 0;
  var adBusy = false, adGuard = 0, adSettle = null;
  var shake = 0, flash = 0, coinPop = 0, buyPop = 0, upSel = 0, upPop = 0, upPopI = -1;
  var parts = [], pops = [], btns = [];
  var grab = null;               // { pid, it, ox, oy, sx, sy, moved }
  var picked = null, pickedT = 0; // last tapped squishy: tapping its twin next merges them (no dragging needed)

  function radiusOf(t) { return 35 * su * (0.92 + ((t - 1) % 8) * 0.015 + worldOf(t) * 0.025); }
  function baseIncome() {
    var s = 0;
    for (var i = 0; i < items.length; i++) { if (!items[i].crate) s += incomeOf(items[i].t); }
    return s;
  }
  function addItem(t, x, y, crate) {
    var it = {
      id: nextId++, t: t, crate: !!crate, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0,
      sq: 0, sqv: 0, born: 0, hopT: 0.6 + Math.random() * 3, prep: 0, extra: 0,
      coinT: Math.random() * 1.4, tapCd: 0, blink: 2 + Math.random() * 4, age: 0, glow: 0
    };
    var r = radiusOf(t);
    it.x = x == null ? r * 1.3 + Math.random() * Math.max(1, bw - 2.6 * r) : x;
    it.y = y == null ? r * 2.1 + Math.random() * Math.max(1, bh - r * 2.3) : y;
    items.push(it);
    return it;
  }
  function removeItem(it) { var i = items.indexOf(it); if (i >= 0) items.splice(i, 1); }
  function say(text) { msg = text; msgT = 1.6; }

  function restoreFromSave() {
    items.length = 0; grab = null; picked = null;
    for (var i = 0; i < save.board.length; i++) addItem(save.board[i], null, null, false);
    coins = save.coins;
    if (save.ts > 0) grantAway((Date.now() - save.ts) / 1000);
  }
  // Income for the time the player was away (closed game or a long pause), offered in a pop-up.
  function grantAway(seconds) {
    if (!(seconds > 60) || panel === 'offline') return;
    var amt = Math.floor(baseIncome() * (1 + save.stars) * incomeMul() * Math.min(seconds, OFFLINE_CAP) * offlineRate(save.up[5]));
    if (amt >= 1) { offline = amt; offSeq++; panel = 'offline'; }
  }
  function snapshot() {
    save.coins = Math.floor(coins);
    save.board = [];
    for (var i = 0; i < items.length; i++) save.board.push(items[i].t);
    save.ts = Date.now();
  }
  function saveNow() { snapshot(); dirty = false; saveT = 0; persist(); }
  function scoreNow() { return save.stars * MAXT + save.maxT; }

  function sparkle(x, y, n, color) {
    for (var i = 0; i < n && parts.length < 120; i++) {
      var a = Math.random() * TAU, sp = (90 + Math.random() * 260) * su;
      parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 120 * su, r: (4 + Math.random() * 5) * su, rot: a, vr: (Math.random() - 0.5) * 12, life: 0.5 + Math.random() * 0.4, color: color, star: true });
    }
  }
  function puff(x, y) {
    for (var i = 0; i < 3 && parts.length < 120; i++) {
      parts.push({ x: x + (i - 1) * 12 * su, y: y, vx: (i - 1) * 50 * su, vy: -20 * su, r: (5 + Math.random() * 3) * su, rot: 0, vr: 0, life: 0.3, color: 'rgba(255,255,255,0.7)', star: false });
    }
  }
  function addPop(x, y, text, color) {
    if (pops.length < 16) pops.push({ x: x, y: y, text: text, life: 0.9, color: color });
  }
  function earn(n, x, y) {
    coins += n; coinPop = 1; dirty = true;
    if (x != null) addPop(x, y, '+' + fmt(n), '#ffe27a');
  }
  function noteProgress(t) {
    if (t <= save.maxT) return;
    save.maxT = t;
    banner = { t: t, life: 2.6 };
    sfx.fresh(); flash = 0.5;
    for (var i = 0; i < items.length; i++) { items[i].hopT = Math.random() * 0.35; items[i].extra = 2; }   // everybody celebrates
    sendScore(scoreNow());
    saveNow();
  }

  function mergeItems(a, b) {
    if (a.crate || b.crate || a.t !== b.t || a.t >= MAXT) return false;
    var t = a.t + 1, x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
    removeItem(a); removeItem(b);
    var n = addItem(t, x, y, false);
    n.sqv = 9; n.vz = 300 * su; n.z = 1; n.extra = 1;
    save.merges++; if (!save.tut) save.tut = 1;
    sfx.merge(t);
    sparkle(bx0 + x, by0 + y - radiusOf(t), 12, SQ[t - 1].d);
    shake = Math.max(shake, 4 * u);
    dirty = true;
    noteProgress(t);
    return true;
  }
  function findTwin(it) {
    var best = null, bd = 1e9;
    for (var i = 0; i < items.length; i++) {
      var o = items[i];
      if (o === it || o.crate || o.t !== it.t) continue;
      var d = (o.x - it.x) * (o.x - it.x) + (o.y - it.y) * (o.y - it.y);
      if (d < bd) { bd = d; best = o; }
    }
    return best;
  }
  // Keyboard helper: merge the first pair of twins on the board.
  function mergeAny() {
    for (var i = 0; i < items.length; i++) {
      var a = items[i];
      if (a.crate || a.t >= MAXT) continue;
      var b = findTwin(a);
      if (b) return mergeItems(a, b);
    }
    return false;
  }
  function openCrate(it) {
    it.crate = false; it.sqv = 10; it.vz = 240 * su; it.z = 1; it.extra = 1;
    sfx.pop();
    sparkle(bx0 + it.x, by0 + it.y - radiusOf(it.t), 8, '#ffffff');
    dirty = true;
  }
  function tapItem(it) {
    if (it.crate) { openCrate(it); return; }
    // Merging without dragging: tap one, then tap its twin.
    if (picked && picked !== it && pickedT > 0 && items.indexOf(picked) >= 0 && picked.t === it.t && !picked.crate && it.t < MAXT) {
      var a = picked; picked = null; pickedT = 0;
      if (mergeItems(it, a)) return;
    }
    picked = it; pickedT = 4;
    it.sqv += 12; it.hopT = 0.25; it.extra = Math.random() < 0.3 ? 1 : 0;
    sfx.squish(0.85 + ((it.t * 7) % 5) * 0.08 + Math.random() * 0.08);
    if (it.tapCd <= 0) {
      it.tapCd = 0.12;
      earn(Math.max(1, Math.round(incomeOf(it.t) * multiplier() * TAP_SHARE)), bx0 + it.x, by0 + it.y - radiusOf(it.t) * 2);
    }
  }
  function buy() {
    if (items.length >= capacity()) { say(L.full); sfx.nope(); shake = 5 * u; return false; }
    var price = buyPrice();
    if (coins < price) { sfx.nope(); buyPop = -1; return false; }
    coins -= price; save.bought++;
    var it = addItem(spawnTier(), null, null, false);
    it.z = bh * 0.5; it.vz = 0; it.extra = 1;
    sfx.buy(); buyPop = 1; dirty = true;
    return true;
  }
  function hasPair() {
    var seen = {};
    for (var i = 0; i < items.length; i++) {
      var t = items[i].t;
      if (t >= MAXT) continue;
      if (seen[t]) return true;
      seen[t] = 1;
    }
    return false;
  }
  function canUp(i) { return save.up[i] < upLimit(i) && coins >= upCost(i); }
  function anyUp() { for (var i = 0; i < UPG.length; i++) if (canUp(i)) return true; return false; }
  function buyUp(i) {
    upSel = i;
    if (save.up[i] >= upLimit(i) || coins < upCost(i)) { sfx.nope(); upPop = -1; upPopI = i; return false; }
    coins -= upCost(i); save.up[i]++;
    if (i === 0) {
      // The shop and the bags move one tier up, and everything smaller than the new bag tier grows
      // up to it: a squishy below it could never find a twin again.
      var st = bagTier();
      save.bought = 0;
      for (var k = 0; k < items.length; k++) {
        var it = items[k];
        if (it.t < st) { it.t = st; it.sqv += 10; it.hopT = Math.random() * 0.3; it.extra = 1; sparkle(bx0 + it.x, by0 + it.y - radiusOf(st), 5, '#ffffff'); }
      }
    }
    sfx.up(); upPop = 1; upPopI = i; dirty = true;
    return true;
  }
  function prestige() {
    if (save.maxT < MAXT) return;
    save.stars++; save.maxT = 1; save.bought = 0; save.board = [1, 1, 1, 1];
    for (var k = 0; k < save.up.length; k++) save.up[k] = 0;    // a new collection starts from scratch, only the stars stay
    coins = 0; save.coins = 0; boostT = 0;
    items.length = 0;
    for (var i = 0; i < 4; i++) addItem(1, null, null, false);
    panel = ''; flash = 1; sfx.fresh();
    sendScore(scoreNow());
    saveNow();
  }

  /* ================= Rewarded ads (all opt-in) ================= */
  var adFlowId = 0;
  function adFlow(rewardId, onResult) {
    var id = ++adFlowId, answered = false, gaveUp = false;
    adBusy = true;
    // Guard: if no ad shows up, only unlock the UI. The request stays alive, so a late reward is still honoured.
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
  function askBoost() {
    if (adBusy || boostT > 0) return;
    if (!rewardedAvailable()) { say(L.noad); sfx.nope(); return; }
    sfx.click();
    adFlow('double-income', function (earned) {
      if (!earned) { say(L.noad); sfx.nope(); return; }
      boostT = BOOST_LEN; flash = 0.6; sfx.fresh();
    });
  }
  function askGift() {
    if (adBusy || giftOn <= 0) return;
    if (items.length >= capacity()) { say(L.full); sfx.nope(); return; }
    if (!rewardedAvailable()) { say(L.noad); sfx.nope(); return; }
    sfx.click();
    adFlow('lucky-bag', function (earned) {
      if (!earned) { say(L.noad); sfx.nope(); return; }
      giveLucky();
    });
  }
  // The lucky bag holds a squishy one tier above the one sold in the shop.
  function giveLucky() {
    giftOn = 0; giftT = GIFT_EVERY;
    if (items.length >= capacity()) return;
    var it = addItem(Math.min(save.maxT, spawnTier() + 1), null, null, true);
    it.z = bh * 0.4; openCrate(it);
  }
  function collectOffline(doubled) {
    var amt = offline * (doubled ? 2 : 1);
    offline = 0; panel = '';
    earn(amt, cx, H * 0.4); sfx.buy();
    saveNow();
  }
  function askOfflineDouble() {
    if (adBusy || panel !== 'offline') return;
    if (!rewardedAvailable()) { say(L.noad); sfx.nope(); return; }
    sfx.click();
    var seq = offSeq, amt = offline;
    adFlow('double-offline', function (earned) {
      if (!earned) { if (panel === 'offline' && offSeq === seq) { say(L.noad); sfx.nope(); } return; }
      if (offDoubled === seq) return;                     // this absence has already been doubled
      offDoubled = seq;
      if (panel === 'offline' && offSeq === seq) collectOffline(true);
      else { earn(amt, cx, H * 0.4); sfx.buy(); saveNow(); }   // reward arrived after the player had collected: pay the second half
    });
  }

  /* ================= Input ================= */
  function itemAt(px, py) {
    var best = null, by = -1e9;
    for (var i = 0; i < items.length; i++) {
      var it = items[i], r = radiusOf(it.t);
      var dx = px - (bx0 + it.x), dy = py - (by0 + it.y - it.z - r * 0.9);
      if (dx * dx + dy * dy < r * r * 1.5 && it.y > by) { best = it; by = it.y; }
    }
    return best;
  }
  function onDown(px, py, pid) {
    unlockAudio();
    if (!musicOn) setMusic(true);
    if (state !== 'play' || paused || adBusy) return;
    for (var i = btns.length - 1; i >= 0; i--) {
      var b = btns[i];
      if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) { b.fn(); return; }
    }
    if (panel || grab) return;
    var it = itemAt(px, py);
    if (!it) return;
    grab = { pid: pid, it: it, ox: px - (bx0 + it.x), oy: py - (by0 + it.y), sx: px, sy: py, moved: false, lx: px, ly: py };
    it.sqv += 5; it.vx = it.vy = 0; it.vz = 0; it.prep = 0;
  }
  function onMove(px, py, pid) {
    if (!grab || grab.pid !== pid) return;
    var it = grab.it, r = radiusOf(it.t);
    if (!grab.moved && Math.abs(px - grab.sx) + Math.abs(py - grab.sy) > 10) grab.moved = true;
    if (grab.moved) {
      it.x = Math.max(r * 0.6, Math.min(bw - r * 0.6, px - grab.ox - bx0));
      it.y = Math.max(r * 1.2, Math.min(bh, py - grab.oy - by0));
      it.sqv += Math.max(-3, Math.min(3, (px - grab.lx) * 0.05));
      grab.lx = px; grab.ly = py;
    }
  }
  function onUp(px, py, pid, cancelled) {
    if (!grab || grab.pid !== pid) return;
    var it = grab.it, moved = grab.moved;
    grab = null;
    if (items.indexOf(it) < 0) return;
    if (!moved) { if (!cancelled) tapItem(it); return; }
    it.z = 0; it.sqv += 6; it.hopT = 1 + Math.random() * 2;
    if (!it.crate) {
      var best = null, bd = 1e9, r = radiusOf(it.t);
      for (var i = 0; i < items.length; i++) {
        var o = items[i];
        if (o === it || o.crate || o.t !== it.t) continue;
        var d = Math.sqrt((o.x - it.x) * (o.x - it.x) + (o.y - o.z - it.y) * (o.y - o.z - it.y));
        if (d < r * 1.7 && d < bd) { bd = d; best = o; }
      }
      if (best && mergeItems(it, best)) return;
      if (best && it.t >= MAXT) { it.sqv += 8; }
    }
    sfx.boing(1.1);
  }
  function evPos(e) {
    var r = cv.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }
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
      var t = e.changedTouches[0], p = evPos(t); onDown(p[0], p[1], t.identifier);
    }, { passive: false });
    cv.addEventListener('touchmove', function (e) {
      e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) { var p = evPos(e.changedTouches[i]); onMove(p[0], p[1], e.changedTouches[i].identifier); }
    }, { passive: false });
    cv.addEventListener('touchend', function (e) {
      for (var i = 0; i < e.changedTouches.length; i++) { var p = evPos(e.changedTouches[i]); onUp(p[0], p[1], e.changedTouches[i].identifier, false); }
    });
    cv.addEventListener('mousedown', function (e) { if (e.button === 0) { var p = evPos(e); onDown(p[0], p[1], -1); } });
    window.addEventListener('mousemove', function (e) { var p = evPos(e); onMove(p[0], p[1], -1); });
    window.addEventListener('mouseup', function (e) { var p = evPos(e); onUp(p[0], p[1], -1, false); });
  }
  ['gesturestart', 'contextmenu', 'dblclick', 'selectstart', 'dragstart'].forEach(function (n) {
    document.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false });
  });
  window.addEventListener('keydown', function (e) {
    if (introOn) return;                    // keys do nothing while the intro covers the game
    var k = e.key || '', used = true;
    if (adBusy || paused || state !== 'play') return;
    if (k === 'Escape') { if (panel === 'album' || panel === 'up') closePanel(); return; }        // never preventDefault on Esc
    if (e.repeat) { if (k === ' ' || k === 'Spacebar') e.preventDefault(); return; }
    unlockAudio();
    if (panel === 'offline') { if (k === 'Enter' || k === ' ' || k === 'Spacebar') collectOffline(false); else used = false; }
    else if (panel === 'album') {
      if (k === 'ArrowRight') albumSel = Math.min(MAXT, albumSel + 1);
      else if (k === 'ArrowLeft') albumSel = Math.max(1, albumSel - 1);
      else if (k === 'ArrowDown') albumSel = Math.min(MAXT, albumSel + 4);
      else if (k === 'ArrowUp') albumSel = Math.max(1, albumSel - 4);
      else if (k === 'a' || k === 'A') closePanel();
      else used = false;
    }
    else if (panel === 'up') {
      var uc = land ? 2 : 1;
      if (k === 'ArrowDown') upSel = Math.min(UPG.length - 1, upSel + uc);
      else if (k === 'ArrowUp') upSel = Math.max(0, upSel - uc);
      else if (k === 'ArrowRight') upSel = Math.min(UPG.length - 1, upSel + 1);
      else if (k === 'ArrowLeft') upSel = Math.max(0, upSel - 1);
      else if (k === 'Enter' || k === ' ' || k === 'Spacebar') buyUp(upSel);
      else if (k === 'u' || k === 'U') closePanel();
      else used = false;
    }
    else if (k === ' ' || k === 'Spacebar' || k === 'b' || k === 'B') buy();
    else if (k === 'u' || k === 'U') openUps();
    else if (k === 'Enter' || k === 'm' || k === 'M') { if (!mergeAny()) sfx.nope(); }
    else if (k === 'a' || k === 'A') openAlbum();
    else used = false;
    if (used && !e.ctrlKey && !e.metaKey && !e.altKey) e.preventDefault();
  });
  function openAlbum() { sfx.click(); panel = 'album'; albumSel = save.maxT; }
  function openUps() { sfx.click(); panel = 'up'; }
  function closePanel() { sfx.click(); panel = ''; }
  function toggleMusic() { save.mus = save.mus ? 0 : 1; applyVolumes(); sfx.click(); saveNow(); }
  function toggleSfx() { save.sfx = save.sfx ? 0 : 1; applyVolumes(); sfx.click(); saveNow(); }

  /* ================= Pause / resume (driven only by the Playables SDK) ================= */
  function setPaused(p) {
    if (p === paused) return;
    paused = p;
    if (paused) {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      clearTimeout(adGuard);
      if (grab) { grab.it.z = 0; grab = null; }
      pausedAt = Date.now();
      syncAudioState();
      if (state === 'play') saveNow();
    } else {
      lastT = 0;
      syncAudioState();
      armAdGuard();
      if (state === 'play' && pausedAt && !adBusy) grantAway((Date.now() - pausedAt) / 1000);
      pausedAt = 0;
      if (!rafId) rafId = requestAnimationFrame(frame);
    }
  }

  /* ================= Update ================= */
  function update(dt) {
    tGlobal += dt;
    if (shake > 0) shake = Math.max(0, shake - dt * 60 * u);
    if (flash > 0) flash = Math.max(0, flash - dt * 2.5);
    if (coinPop > 0) coinPop = Math.max(0, coinPop - dt * 5);
    if (buyPop > 0) buyPop = Math.max(0, buyPop - dt * 5); else if (buyPop < 0) buyPop = Math.min(0, buyPop + dt * 5);
    if (upPop > 0) upPop = Math.max(0, upPop - dt * 5); else if (upPop < 0) upPop = Math.min(0, upPop + dt * 5);
    if (msgT > 0) msgT -= dt;
    if (pickedT > 0) { pickedT -= dt; if (pickedT <= 0) picked = null; }
    if (banner) { banner.life -= dt; if (banner.life <= 0) banner = null; }
    var i, j, it, p;

    if (state === 'play') {
      var inc = baseIncome() * multiplier();
      if (inc > 0) coins += inc * dt;
      if (boostT > 0) boostT = Math.max(0, boostT - dt);
      // free blind bags
      crateT -= dt;
      if (crateT <= 0) {
        var waiting = 0;
        for (i = 0; i < items.length; i++) if (items[i].crate) waiting++;
        if (items.length < capacity() && waiting < 2) {
          it = addItem(crateTier(), null, null, true);
          it.z = bh * 0.6; crateT = crateEvery();
        } else crateT = 1;
      }
      // the lucky bag (rewarded ad) shows up from time to time
      if (giftOn > 0) { giftOn -= dt; if (giftOn <= 0) giftT = GIFT_EVERY; }
      else if (save.maxT >= 3) { giftT -= dt; if (giftT <= 0) giftOn = GIFT_STAY; }
      saveT += dt;
      if ((dirty && saveT > 15) || saveT > 60) saveNow();
    }

    // squishy physics: funny hops with squash and stretch
    var G = 1700 * su;
    for (i = 0; i < items.length; i++) {
      it = items[i];
      it.age += dt;
      if (it.born < 1) it.born = Math.min(1, it.born + dt * 4);
      if (it.tapCd > 0) it.tapCd -= dt;
      it.blink -= dt; if (it.blink < -0.12) it.blink = 2 + Math.random() * 4;
      var held = grab && grab.it === it;
      if (it.crate && it.age > 12 && !held) openCrate(it);                    // nobody opened it: open by itself
      if (!held) {
        if (it.z <= 0 && it.vz === 0) {
          if (it.prep > 0) {                                                  // anticipation: crouch before the jump
            it.prep -= dt;
            it.sq += (0.3 - it.sq) * Math.min(1, dt * 20); it.sqv = 0;
            if (it.prep <= 0) {
              var twin = it.crate ? null : findTwin(it), ang, sp = (50 + Math.random() * 110) * su;
              // Hop away from a neighbour that is too close, sometimes towards a twin, otherwise anywhere.
              var near = null, nd = 1e9, kk;
              for (kk = 0; kk < items.length; kk++) {
                var o2 = items[kk]; if (o2 === it) continue;
                var dd = (o2.x - it.x) * (o2.x - it.x) + (o2.y - it.y) * (o2.y - it.y) * 2;
                if (dd < nd) { nd = dd; near = o2; }
              }
              var crowd = near && Math.sqrt(nd) < radiusOf(it.t) * 3;
              if (crowd) { ang = Math.atan2(it.y - near.y, it.x - near.x) + (Math.random() - 0.5) * 1.2; sp = (110 + Math.random() * 90) * su; }
              else if (twin && Math.random() < 0.3) ang = Math.atan2(twin.y - it.y, twin.x - it.x) + (Math.random() - 0.5) * 0.8;
              else ang = Math.random() * TAU;
              if (it.crate) sp *= 0.25;
              it.vx = Math.cos(ang) * sp; it.vy = Math.sin(ang) * sp * 0.6;
              it.vz = (360 + Math.random() * 300) * su * (it.extra > 0 ? 1.15 : 1);
              it.z = 0.01; it.sqv = -9;                                       // stretch on take-off
              if (Math.random() < 0.35) sfx.boing(0.8 + Math.random() * 0.7);
            }
          } else {
            it.hopT -= dt;
            if (it.hopT <= 0) it.prep = 0.14 + Math.random() * 0.08;
          }
        } else {                                                              // in the air
          it.vz -= G * dt; it.z += it.vz * dt;
          it.x += it.vx * dt; it.y += it.vy * dt;
          if (it.z <= 0) {
            var hit = Math.min(1.4, -it.vz / (520 * su));
            it.z = 0; it.vz = 0; it.vx = 0; it.vy = 0;
            it.sqv += 9 * hit;                                                // splat
            if (hit > 0.5) puff(bx0 + it.x, by0 + it.y);
            if (it.extra > 0) { it.extra--; it.hopT = 0.02; }                 // double hop
            else it.hopT = 1.2 + Math.random() * 4.5;
          }
        }
        var r = radiusOf(it.t);
        it.x = Math.max(r * 1.3, Math.min(bw - r * 1.3, it.x));
        it.y = Math.max(r * 2.1, Math.min(bh - 6 * su, it.y));
      }
      // soft-body spring
      if (!(it.prep > 0 && it.z <= 0)) {
        it.sqv += (-190 * it.sq - 9.5 * it.sqv) * dt;
        it.sq += it.sqv * dt;
      }
      if (it.sq > 0.55) { it.sq = 0.55; if (it.sqv > 0) it.sqv = 0; }
      if (it.sq < -0.38) { it.sq = -0.38; if (it.sqv < 0) it.sqv = 0; }
      // little coin burp
      if (!it.crate && state === 'play') {
        it.coinT -= dt;
        if (it.coinT <= 0) {
          it.coinT = 1.1 + Math.random() * 0.8;
          if (it.z <= 0 && !held) it.sqv += 2.5;
          if (parts.length < 120) parts.push({ x: bx0 + it.x, y: by0 + it.y - it.z - radiusOf(it.t) * 1.6, vx: (Math.random() - 0.5) * 50 * su, vy: -150 * su, r: 7 * su, rot: 0, vr: 0, life: 0.55, color: '#ffd23c', coin: true });
        }
      }
      var src = grab && grab.moved ? grab.it : (picked && pickedT > 0 ? picked : null);
      it.glow = src && src !== it && !it.crate && !src.crate && src.t === it.t && it.t < MAXT ? 1 : 0;
    }
    // keep squishies from sitting on top of each other
    for (i = 0; i < items.length; i++) {
      for (j = i + 1; j < items.length; j++) {
        var a = items[i], b = items[j];
        if (a.z > 0 || b.z > 0 || (grab && (grab.it === a || grab.it === b))) continue;
        var dx = b.x - a.x, dy = (b.y - a.y) * 1.3, d = Math.sqrt(dx * dx + dy * dy) || 0.01;
        var want = (radiusOf(a.t) + radiusOf(b.t)) * 1.12;
        if (d < want) {
          var push = (want - d) * 0.5 * Math.min(1, dt * 14);
          a.x -= dx / d * push; b.x += dx / d * push;
          a.y -= dy / d * push / 1.3; b.y += dy / d * push / 1.3;
        }
      }
    }
    for (i = parts.length - 1; i >= 0; i--) {
      p = parts[i];
      if (p.star) p.vy += 900 * su * dt; else if (p.coin) p.vy += 260 * su * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; p.life -= dt;
      if (p.life <= 0) parts.splice(i, 1);
    }
    for (i = pops.length - 1; i >= 0; i--) {
      p = pops[i]; p.y -= 60 * u * dt; p.life -= dt;
      if (p.life <= 0) pops.splice(i, 1);
    }
    musicTick();
  }

  /* ================= Drawing helpers ================= */
  function rr(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function circ(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); }
  function ell(x, y, rx, ry, rot) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, TAU); }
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
    return 'rgb(' + Math.round(r + (t - r) * a) + ',' + Math.round(g + (t - g) * a) + ',' + Math.round(b + (t - b) * a) + ')';
  }
  var FACE = { ball: [-46, 17], bun: [-38, 19], drop: [-38, 16], cube: [-44, 18], loaf: [-34, 23], star: [-46, 13], cloud: [-32, 17], donut: [-22, 17] };
  var TOPY = { ball: -90, bun: -78, drop: -99, cube: -86, loaf: -64, star: -102, cloud: -88, donut: -84 };
  var RAINBOW = ['#ff7a8a', '#ffb45a', '#ffe86a', '#8ae88a', '#6ac8ff', '#b48aff'];

  function bodyPath(shape) {
    var i;
    ctx.beginPath();
    if (shape === 'bun') {
      ctx.moveTo(-56, -26); ctx.bezierCurveTo(-56, -66, -32, -80, 0, -80); ctx.bezierCurveTo(32, -80, 56, -66, 56, -26);
      ctx.bezierCurveTo(56, -6, 38, 0, 0, 0); ctx.bezierCurveTo(-38, 0, -56, -6, -56, -26);
    } else if (shape === 'drop') {
      ctx.moveTo(0, -102); ctx.bezierCurveTo(12, -80, 50, -64, 50, -34); ctx.bezierCurveTo(50, -8, 30, 0, 0, 0);
      ctx.bezierCurveTo(-30, 0, -50, -8, -50, -34); ctx.bezierCurveTo(-50, -64, -12, -80, 0, -102);
    } else if (shape === 'cube') {
      ctx.moveTo(-22, -88); ctx.lineTo(22, -88); ctx.quadraticCurveTo(46, -88, 46, -64); ctx.lineTo(46, -22); ctx.quadraticCurveTo(46, 0, 24, 0);
      ctx.lineTo(-24, 0); ctx.quadraticCurveTo(-46, 0, -46, -22); ctx.lineTo(-46, -64); ctx.quadraticCurveTo(-46, -88, -22, -88);
    } else if (shape === 'loaf') {
      ctx.moveTo(-30, -66); ctx.lineTo(30, -66); ctx.bezierCurveTo(54, -66, 64, -50, 64, -32); ctx.bezierCurveTo(64, -10, 50, 0, 30, 0);
      ctx.lineTo(-30, 0); ctx.bezierCurveTo(-50, 0, -64, -10, -64, -32); ctx.bezierCurveTo(-64, -50, -54, -66, -30, -66);
    } else if (shape === 'star') {
      for (i = 0; i < 10; i++) {
        var a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? 31 : 58;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, -50 + Math.sin(a) * rad); else ctx.lineTo(Math.cos(a) * rad, -50 + Math.sin(a) * rad);
      }
    } else if (shape === 'cloud') {
      ctx.arc(-28, -30, 30, 0, TAU); ctx.moveTo(58, -30); ctx.arc(28, -30, 30, 0, TAU);
      ctx.moveTo(36, -58); ctx.arc(0, -58, 36, 0, TAU); ctx.moveTo(30, -24); ctx.arc(0, -24, 30, 0, TAU);
      return;
    } else if (shape === 'donut') {
      ctx.moveTo(-56, -42); ctx.bezierCurveTo(-56, -70, -30, -86, 0, -86); ctx.bezierCurveTo(30, -86, 56, -70, 56, -42);
      ctx.bezierCurveTo(56, -14, 34, 0, 0, 0); ctx.bezierCurveTo(-34, 0, -56, -14, -56, -42);
    } else {
      ctx.moveTo(-50, -44); ctx.bezierCurveTo(-50, -74, -28, -92, 0, -92); ctx.bezierCurveTo(28, -92, 50, -74, 50, -44);
      ctx.bezierCurveTo(50, -12, 32, 0, 0, 0); ctx.bezierCurveTo(-32, 0, -50, -12, -50, -44);
    }
    ctx.closePath();
  }
  function fillStroke(fill, out, lw) {
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.strokeStyle = out; ctx.lineWidth = lw * 2; ctx.stroke();
    ctx.fillStyle = fill; ctx.fill();
  }

  // Draws one squishy with its base centre at (x, y). o: { sq, t, blink, held, look }
  function drawSquishy(def, x, y, r, o) {
    var sc = r / 50, sq = o.sq || 0, out = shade(def.d, -0.42), shape = def.shape, i;
    var fy = FACE[shape][0], ex = FACE[shape][1], ty = TOPY[shape];
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sc * (1 + sq), sc / (1 + sq * 0.9));
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';

    // behind the body: glow, ears, wings, gills, toe beans
    if (def.glow) {
      var ga = ctx.createRadialGradient(0, -46, 20, 0, -46, 92 + Math.sin(o.t * 4) * 6);
      ga.addColorStop(0, def.glow); ga.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.globalAlpha = 0.75; ctx.fillStyle = ga; ctx.beginPath(); ctx.arc(0, -46, 100, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    }
    var e = def.ears;
    if (e === 'beans') {
      var bp = [[-36, ty + 18, -0.5], [-13, ty + 1, -0.15], [13, ty + 1, 0.15], [36, ty + 18, 0.5]];
      for (i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.ellipse(bp[i][0], bp[i][1], 11.5, 14, bp[i][2], 0, TAU); fillStroke(def.c, out, 3.5);
        ctx.fillStyle = '#ff8ab4'; ctx.beginPath(); ctx.ellipse(bp[i][0], bp[i][1] - 1, 6, 8, bp[i][2], 0, TAU); ctx.fill();
      }
    }
    if (e === 'cat') {
      ctx.beginPath(); ctx.moveTo(-44, ty + 30); ctx.lineTo(-38, ty - 8); ctx.lineTo(-10, ty + 10); ctx.closePath();
      ctx.moveTo(44, ty + 30); ctx.lineTo(38, ty - 8); ctx.lineTo(10, ty + 10); ctx.closePath(); fillStroke(def.c, out, 3.5);
      ctx.fillStyle = '#ffb0c4'; ctx.beginPath(); ctx.moveTo(-36, ty + 18); ctx.lineTo(-33, ty + 3); ctx.lineTo(-20, ty + 13); ctx.closePath();
      ctx.moveTo(36, ty + 18); ctx.lineTo(33, ty + 3); ctx.lineTo(20, ty + 13); ctx.closePath(); ctx.fill();
    } else if (e === 'bunny') {
      for (i = -1; i <= 1; i += 2) {
        ctx.beginPath(); ctx.ellipse(i * 18, ty - 14, 11, 32, i * 0.16 + Math.sin(o.t * 3 + i) * 0.05, 0, TAU); fillStroke(def.c, out, 3.5);
        ctx.fillStyle = '#ffb0c4'; ctx.beginPath(); ctx.ellipse(i * 18, ty - 12, 5, 21, i * 0.16, 0, TAU); ctx.fill();
      }
    } else if (e === 'bear') {
      for (i = -1; i <= 1; i += 2) {
        ctx.beginPath(); ctx.arc(i * 34, ty + 12, 14, 0, TAU); fillStroke(def.c, out, 3.5);
        ctx.fillStyle = shade(def.d, 0.1); ctx.beginPath(); ctx.arc(i * 34, ty + 12, 7, 0, TAU); ctx.fill();
      }
    } else if (e === 'gills') {
      for (i = -1; i <= 1; i += 2) {
        for (var gk = 0; gk < 3; gk++) {
          ctx.beginPath(); ctx.ellipse(i * 60, -52 + gk * 14, 16, 5.5, i * (0.5 - gk * 0.4) + Math.sin(o.t * 4 + gk) * 0.08, 0, TAU); fillStroke('#ff7aa8', out, 3);
        }
      }
    } else if (e === 'wings') {
      for (i = -1; i <= 1; i += 2) {
        ctx.save(); ctx.translate(i * 50, -48); ctx.rotate(i * (0.2 + Math.sin(o.t * 6) * 0.22));
        ctx.beginPath(); ctx.ellipse(i * 18, -4, 24, 13, i * -0.3, 0, TAU); fillStroke('#ffffff', out, 3);
        ctx.beginPath(); ctx.ellipse(i * 14, 8, 17, 9, i * -0.1, 0, TAU); fillStroke('#ffffff', out, 3);
        ctx.restore();
      }
    }

    // body
    bodyPath(shape);
    ctx.strokeStyle = out; ctx.lineWidth = 7; ctx.stroke();
    var g = ctx.createRadialGradient(-18, ty + 24, 6, 0, -44, 84);
    g.addColorStop(0, shade(def.c, 0.55)); g.addColorStop(0.45, def.c); g.addColorStop(1, def.d);
    ctx.fillStyle = g; ctx.fill();

    // surface details, clipped to the body
    var pat = def.pat;
    ctx.save(); bodyPath(shape); ctx.clip();
    if (pat === 'spots') {
      ctx.fillStyle = def.d; ctx.globalAlpha = 0.55;
      ctx.beginPath(); ctx.arc(-34, -70, 13, 0, TAU); ctx.arc(36, -22, 12, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(30, -78, 8, 0, TAU); ctx.fill();
    } else if (pat === 'glaze') {
      ctx.fillStyle = def.p || '#ff8fc0';
      ctx.beginPath(); ctx.moveTo(-70, -120); ctx.lineTo(70, -120); ctx.lineTo(70, -52);
      ctx.quadraticCurveTo(54, -38, 44, -54); ctx.quadraticCurveTo(34, -68, 22, -50); ctx.quadraticCurveTo(10, -32, -4, -52);
      ctx.quadraticCurveTo(-16, -66, -28, -50); ctx.quadraticCurveTo(-42, -34, -52, -54); ctx.quadraticCurveTo(-60, -64, -70, -52);
      ctx.closePath(); ctx.fill();
      for (i = 0; i < 9; i++) {
        ctx.save(); ctx.translate(-40 + rnd(i, 1) * 80, -84 + rnd(i, 2) * 24); ctx.rotate(rnd(i, 3) * 3);
        ctx.fillStyle = RAINBOW[i % RAINBOW.length]; ctx.fillRect(-4, -1.6, 8, 3.2); ctx.restore();
      }
    } else if (pat === 'pleats') {
      ctx.strokeStyle = shade(def.d, -0.15); ctx.lineWidth = 3;
      for (i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 3, ty - 2); ctx.quadraticCurveTo(i * 11, ty + 8, i * 15, ty + 20); ctx.stroke(); }
    } else if (pat === 'toast') {
      ctx.fillStyle = '#fff3d0';
      ctx.beginPath(); ctx.moveTo(-34, -74); ctx.lineTo(34, -74); ctx.quadraticCurveTo(36, -74, 36, -66); ctx.lineTo(36, -18); ctx.quadraticCurveTo(36, -10, 28, -10);
      ctx.lineTo(-28, -10); ctx.quadraticCurveTo(-36, -10, -36, -18); ctx.lineTo(-36, -66); ctx.quadraticCurveTo(-36, -74, -34, -74); ctx.fill();
      ctx.fillStyle = '#ffe07a'; ctx.beginPath(); ctx.ellipse(8, -66, 15, 7, -0.2, 0, TAU); ctx.fill();
    } else if (pat === 'holes') {
      ctx.fillStyle = shade(def.d, -0.08); ctx.globalAlpha = 0.75;
      ctx.beginPath(); ctx.ellipse(-28, -70, 10, 8, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(30, -66, 7, 6, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(32, -16, 10, 8, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-32, -12, 6, 5, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(2, -78, 5, 4, 0, 0, TAU); ctx.fill();
    } else if (pat === 'seeds') {
      ctx.fillStyle = '#fff3b0';
      for (i = 0; i < 12; i++) { ctx.beginPath(); ctx.ellipse(-36 + rnd(i, 21) * 72, -74 + rnd(i, 22) * 66, 2.2, 3.4, 0, 0, TAU); ctx.fill(); }
    } else if (pat === 'butter') {                 // paper wrapper on one end
      ctx.fillStyle = '#ffffff'; ctx.fillRect(-70, -70, 34, 80);
      ctx.fillStyle = '#7ab8f0'; ctx.fillRect(-42, -70, 5, 80);
      ctx.fillStyle = '#ffd23c'; ctx.fillRect(-50, -70, 3, 80);
      ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(-36, -64, 100, 9);
    } else if (pat === 'scores') {
      ctx.strokeStyle = shade(def.c, 0.5); ctx.lineWidth = 6;
      for (i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 34 - 8, -62); ctx.lineTo(i * 34 + 8, -48); ctx.stroke(); }
    } else if (pat === 'bar') {
      ctx.strokeStyle = shade(def.d, -0.1); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-46, -56); ctx.lineTo(46, -56); ctx.lineTo(52, -10); ctx.lineTo(-52, -10); ctx.closePath(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.moveTo(-40, -52); ctx.lineTo(-10, -52); ctx.lineTo(-22, -14); ctx.lineTo(-46, -14); ctx.closePath(); ctx.fill();
    } else if (pat === 'jelly') {
      ctx.fillStyle = '#ffffff'; ctx.globalAlpha = 0.28;
      ctx.beginPath(); ctx.ellipse(4, -40, 30, 30, 0, 0, TAU); ctx.fill();
      ctx.globalAlpha = 0.6;
      for (i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-26 + rnd(i, 4) * 56, -14 - ((o.t * 9 + i * 17) % 60), 2.5 + rnd(i, 5) * 2.5, 0, TAU); ctx.fill(); }
    } else if (pat === 'stars') {
      ctx.fillStyle = '#ffffff';
      for (i = 0; i < 9; i++) {
        ctx.globalAlpha = 0.45 + 0.55 * Math.abs(Math.sin(o.t * 2 + i * 1.3));
        ctx.beginPath(); ctx.arc(-40 + rnd(i, 6) * 80, -86 + rnd(i, 7) * 78, 1.4 + rnd(i, 8) * 2.2, 0, TAU); ctx.fill();
      }
      ctx.globalAlpha = 0.5; ctx.fillStyle = '#ff9ae0'; ctx.beginPath(); ctx.ellipse(-16, -22, 30, 10, -0.4, 0, TAU); ctx.fill();
    } else if (pat === 'rainbow') {
      for (i = 0; i < RAINBOW.length; i++) { ctx.fillStyle = RAINBOW[i]; ctx.globalAlpha = 0.8; ctx.fillRect(-70, -108 + i * 19, 140, 19.5); }
    }
    if (pat === 'glitter' || pat === 'rainbow' || pat === 'bar') {
      ctx.fillStyle = '#ffffff';
      for (i = 0; i < 7; i++) {
        var tw = Math.abs(Math.sin(o.t * 3 + i * 1.9));
        ctx.globalAlpha = tw; var gx = -38 + rnd(i, 9) * 76, gy = -84 + rnd(i, 10) * 74, gs = 2 + tw * 3.5;
        ctx.beginPath(); ctx.moveTo(gx, gy - gs); ctx.lineTo(gx + gs * 0.3, gy - gs * 0.3); ctx.lineTo(gx + gs, gy); ctx.lineTo(gx + gs * 0.3, gy + gs * 0.3);
        ctx.lineTo(gx, gy + gs); ctx.lineTo(gx - gs * 0.3, gy + gs * 0.3); ctx.lineTo(gx - gs, gy); ctx.lineTo(gx - gs * 0.3, gy - gs * 0.3); ctx.closePath(); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    // glossy highlight
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath(); ctx.ellipse(-22, ty + 22, 12, 6.5, -0.55, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(-34, ty + 36, 3.2, 0, TAU); ctx.fill();
    ctx.restore();

    if (shape === 'donut') {
      ctx.beginPath(); ctx.ellipse(0, -56, 15, 10, 0, 0, TAU);
      ctx.fillStyle = shade(def.d, -0.3); ctx.fill(); ctx.strokeStyle = out; ctx.lineWidth = 3; ctx.stroke();
    }

    // face
    var squeezed = sq > 0.2, dark = '#3a2630';
    ctx.fillStyle = 'rgba(255,120,150,0.42)';
    ctx.beginPath(); ctx.ellipse(-ex - 12, fy + 11, 8.5, 5.5, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(ex + 12, fy + 11, 8.5, 5.5, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = dark; ctx.fillStyle = dark; ctx.lineWidth = 3.2;
    var f = def.face | 0;
    if (squeezed) {                                    // > <
      ctx.beginPath(); ctx.moveTo(-ex - 6, fy - 6); ctx.lineTo(-ex + 4, fy); ctx.lineTo(-ex - 6, fy + 6);
      ctx.moveTo(ex + 6, fy - 6); ctx.lineTo(ex - 4, fy); ctx.lineTo(ex + 6, fy + 6); ctx.stroke();
    } else if (o.blink < 0 || f === 2) {               // closed / sleepy
      ctx.beginPath(); ctx.arc(-ex, fy - 2, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.arc(ex, fy - 2, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    } else if (f === 3) {                              // happy ^ ^
      ctx.beginPath(); ctx.arc(-ex, fy + 3, 6.5, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.arc(ex, fy + 3, 6.5, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
    } else {
      var lx = (o.look || 0) * 2.2;
      var r1 = f === 1 ? 8 : f === 4 ? 9 : 5.2, r2 = f === 1 ? 8 : f === 4 ? 4.5 : 5.2;
      ctx.beginPath(); ctx.arc(-ex + lx, fy, r1, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(ex + lx, fy, r2, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(-ex + lx - r1 * 0.3, fy - r1 * 0.35, r1 * 0.36, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(ex + lx - r2 * 0.3, fy - r2 * 0.35, r2 * 0.36, 0, TAU); ctx.fill();
      if (f === 1) {
        ctx.beginPath(); ctx.arc(-ex + lx + 3, fy + 3, 1.8, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(ex + lx + 3, fy + 3, 1.8, 0, TAU); ctx.fill();
      }
    }
    // mouth
    ctx.strokeStyle = dark; ctx.lineWidth = 2.8; ctx.fillStyle = dark;
    if (def.snout) {                                   // big soft muzzle
      ctx.fillStyle = shade(def.d, -0.12); ctx.beginPath(); ctx.ellipse(0, fy + 13, 17, 11, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(-5, fy + 10, 2, 0, TAU); ctx.arc(5, fy + 10, 2, 0, TAU); ctx.fill();
    } else if (def.beak) {
      ctx.beginPath(); ctx.moveTo(-7, fy + 5); ctx.quadraticCurveTo(0, fy + 1, 7, fy + 5); ctx.quadraticCurveTo(0, fy + 15, -7, fy + 5); ctx.closePath();
      fillStroke('#ff9a2a', '#b8601c', 1.6);
    } else if (o.held) { ctx.beginPath(); ctx.ellipse(0, fy + 10, 4, 5.5, 0, 0, TAU); ctx.fill(); }
    else if (f === 4) {
      ctx.beginPath(); ctx.arc(0, fy + 5, 7, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
      ctx.fillStyle = '#ff7a9a'; ctx.beginPath(); ctx.ellipse(3, fy + 14, 4.2, 5.5, 0, 0, TAU); ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(-4.2, fy + 6, 4.2, 0.05 * Math.PI, 0.95 * Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.arc(4.2, fy + 6, 4.2, 0.05 * Math.PI, 0.95 * Math.PI); ctx.stroke();
    }

    // on top
    var tp = def.top;
    if (tp === 'leaf' || tp === 'sprout') {
      ctx.beginPath(); ctx.ellipse(9, ty - 6, 13, 6.5, -0.6 + Math.sin(o.t * 3) * 0.08, 0, TAU); fillStroke('#7ad66a', '#2f7a34', 2.6);
      if (tp === 'sprout') { ctx.beginPath(); ctx.ellipse(-9, ty - 6, 13, 6.5, 0.6, 0, TAU); fillStroke('#7ad66a', '#2f7a34', 2.6); }
    } else if (tp === 'tuft') {
      ctx.strokeStyle = out; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, ty + 4); ctx.quadraticCurveTo(-8, ty - 12, -2, ty - 16); ctx.moveTo(0, ty + 4); ctx.quadraticCurveTo(10, ty - 8, 9, ty - 14); ctx.stroke();
      ctx.strokeStyle = def.c; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, ty + 4); ctx.quadraticCurveTo(-8, ty - 12, -2, ty - 16); ctx.moveTo(0, ty + 4); ctx.quadraticCurveTo(10, ty - 8, 9, ty - 14); ctx.stroke();
    } else if (tp === 'orange') {
      ctx.beginPath(); ctx.arc(0, ty - 4, 13, 0, TAU); fillStroke('#ffa53c', '#b8601c', 2.8);
      ctx.beginPath(); ctx.ellipse(6, ty - 18, 7, 3.5, -0.5, 0, TAU); fillStroke('#7ad66a', '#2f7a34', 2.2);
      ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(-4.5, ty - 8, 3, 0, TAU); ctx.fill();
    } else if (tp === 'cherry') {
      ctx.strokeStyle = '#2f7a34'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, ty + 2); ctx.quadraticCurveTo(4, ty - 16, 14, ty - 20); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, ty + 2, 10, 0, TAU); fillStroke('#ff4a6a', '#8a1630', 2.6);
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.arc(-3.5, ty - 1.5, 2.6, 0, TAU); ctx.fill();
    } else if (tp === 'horn') {
      ctx.beginPath(); ctx.moveTo(-9, ty + 6); ctx.lineTo(0, ty - 34); ctx.lineTo(9, ty + 6); ctx.closePath(); fillStroke('#ffd86a', '#b8781c', 2.8);
      ctx.strokeStyle = '#ff9ac8'; ctx.lineWidth = 2.6;
      for (i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-7 + i * 1.8, ty - 2 - i * 10); ctx.lineTo(6 - i * 1.6, ty - 8 - i * 10); ctx.stroke(); }
    } else if (tp === 'crown') {
      ctx.beginPath(); ctx.moveTo(-24, ty + 8); ctx.lineTo(-28, ty - 22); ctx.lineTo(-12, ty - 8); ctx.lineTo(0, ty - 28); ctx.lineTo(12, ty - 8); ctx.lineTo(28, ty - 22); ctx.lineTo(24, ty + 8); ctx.closePath();
      fillStroke('#ffe27a', '#a8641c', 3);
      ctx.fillStyle = '#ff5a8a'; ctx.beginPath(); ctx.arc(0, ty - 4, 4.2, 0, TAU); ctx.fill();
      ctx.fillStyle = '#6ac8ff'; ctx.beginPath(); ctx.arc(-15, ty, 3, 0, TAU); ctx.arc(15, ty, 3, 0, TAU); ctx.fill();
    } else if (tp === 'bow') {
      ctx.beginPath(); ctx.moveTo(0, ty + 2); ctx.lineTo(-20, ty - 12); ctx.lineTo(-20, ty + 14); ctx.closePath();
      ctx.moveTo(0, ty + 2); ctx.lineTo(20, ty - 12); ctx.lineTo(20, ty + 14); ctx.closePath(); fillStroke('#ff7ab0', '#a82a5a', 2.8);
      ctx.beginPath(); ctx.arc(0, ty + 2, 5.5, 0, TAU); fillStroke('#ff9ac8', '#a82a5a', 2.6);
    } else if (tp === 'halo') {
      ctx.strokeStyle = '#b8781c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, ty - 14 + Math.sin(o.t * 3) * 2, 24, 7, 0, 0, TAU); ctx.stroke();
      ctx.strokeStyle = '#ffe27a'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.ellipse(0, ty - 14 + Math.sin(o.t * 3) * 2, 24, 7, 0, 0, TAU); ctx.stroke();
    } else if (tp === 'cream') {
      ctx.beginPath(); ctx.arc(-12, ty + 6, 11, 0, TAU); ctx.moveTo(23, ty + 6); ctx.arc(12, ty + 6, 11, 0, TAU);
      ctx.moveTo(12, ty - 6); ctx.arc(0, ty - 6, 12, 0, TAU); fillStroke('#ffffff', '#c8b8a0', 2.6);
      ctx.beginPath(); ctx.arc(0, ty - 19, 6, 0, TAU); fillStroke('#ff4a6a', '#8a1630', 2.4);
    }
    ctx.restore();
  }

  function drawBag(x, y, r, o, gold) {            // blind bag (free) or lucky bag (rewarded ad)
    var sc = r / 50, sq = o.sq || 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc * (1 + sq), sc / (1 + sq * 0.9)); ctx.rotate(Math.sin(o.t * 5) * 0.05);
    ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-40, -78);
    for (var i = 0; i < 8; i++) ctx.lineTo(-40 + (i + 0.5) * 10, i % 2 ? -78 : -86);
    ctx.lineTo(40, -78); ctx.lineTo(44, -8); ctx.quadraticCurveTo(44, 0, 34, 0); ctx.lineTo(-34, 0); ctx.quadraticCurveTo(-44, 0, -44, -8); ctx.closePath();
    fillStroke(gold ? '#ffd86a' : '#ffb8d6', gold ? '#a8641c' : '#b85a8a', 3.5);
    ctx.fillStyle = gold ? '#fff0a8' : '#ffd9ea'; ctx.fillRect(-41, -66, 82, 9);
    ctx.restore();
    txt('?', x, y - r * 0.72, r * 0.95, '#ffffff', 'center', gold ? '#a8641c' : '#b85a8a');
  }

  function drawCoin(x, y, r) {
    ctx.fillStyle = '#c8861c'; circ(x, y + r * 0.1, r); ctx.fill();
    ctx.fillStyle = '#ffd23c'; circ(x, y, r); ctx.fill();
    ctx.fillStyle = '#fff0a0'; circ(x - r * 0.25, y - r * 0.28, r * 0.42); ctx.fill();
    ctx.fillStyle = '#ffd23c'; circ(x - r * 0.12, y - r * 0.12, r * 0.42); ctx.fill();
  }
  function drawAdBadge(x, y, s) {                 // marks everything that starts a rewarded ad
    ctx.fillStyle = '#ffffff'; rr(x, y, 38 * s, 28 * s, 7 * s); ctx.fill();
    ctx.strokeStyle = '#3a2630'; ctx.lineWidth = 2.5 * s; ctx.stroke();
    ctx.fillStyle = '#e2483c';
    ctx.beginPath(); ctx.moveTo(x + 14 * s, y + 7 * s); ctx.lineTo(x + 27 * s, y + 14 * s); ctx.lineTo(x + 14 * s, y + 21 * s); ctx.closePath(); ctx.fill();
  }

  /* ================= Scene ================= */
  // Three worlds, each with its own play mat. The mats are mid-tone on purpose: many squishies are
  // white or cream, so they need colour behind them.
  var WORLDS = [
    { a: '#ff9fc2', b: '#ffc79e', t1: '#ffcfe0', t2: '#ffe6bd', rim: '#ef6f9f', rimL: '#ffe0ec', pat: 'gingham', c1: 'rgba(255,255,255,0.30)', c2: 'rgba(255,105,155,0.14)', deco: '#ff7fae', vig: 'rgba(150,40,80,0.16)', sh: 'rgba(120,40,70,0.20)' },
    { a: '#6fd3ae', b: '#c5ee9e', t1: '#bdeed6', t2: '#eef7b8', rim: '#38a882', rimL: '#e0f9ec', pat: 'dots', c1: 'rgba(255,255,255,0.45)', c2: 'rgba(40,160,110,0.12)', deco: '#43b98a', vig: 'rgba(20,100,70,0.16)', sh: 'rgba(20,90,60,0.20)' },
    { a: '#24165c', b: '#6a38a6', t1: '#41338c', t2: '#8456ca', rim: '#b79aff', rimL: '#efe6ff', pat: 'stars', c1: 'rgba(255,255,255,0.9)', c2: 'rgba(255,140,220,0.24)', deco: '#9fe6ff', vig: 'rgba(10,0,40,0.38)', sh: 'rgba(10,0,40,0.34)' }
  ];
  function heartShape(x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 10, s / 10);
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.bezierCurveTo(-12, -1, -7, -10, 0, -4); ctx.bezierCurveTo(7, -10, 12, -1, 0, 8); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function flowerShape(x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    for (var k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(Math.cos(k * TAU / 5) * s * 0.55, Math.sin(k * TAU / 5) * s * 0.55, s * 0.42, s * 0.42, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  // The mat is painted once into an off-screen canvas and reused until the size or the world changes.
  var trayCv = null, trayKey = '';
  function trayImage(wi) {
    var key = wi + '|' + Math.round(bw) + '|' + Math.round(bh) + '|' + DPR + '|' + q.toFixed(3);
    if (trayCv && key === trayKey) return trayCv;
    if (!trayCv) trayCv = document.createElement('canvas');
    trayCv.width = Math.max(1, Math.round(bw * DPR)); trayCv.height = Math.max(1, Math.round(bh * DPR));
    var main = ctx, w = WORLDS[wi], i, j, x, y, r;
    ctx = trayCv.getContext('2d');
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var g = ctx.createLinearGradient(0, 0, 0, bh);
    g.addColorStop(0, w.t1); g.addColorStop(1, w.t2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, bw, bh);
    if (w.pat === 'gingham') {                    // picnic blanket
      var cs = 46 * q, nx = Math.ceil(bw / cs) + 1, ny = Math.ceil(bh / cs) + 1, ox = (bw - nx * cs) / 2;
      for (j = 0; j < ny; j++) {
        for (i = 0; i < nx; i++) { ctx.fillStyle = (i + j) % 2 ? w.c1 : w.c2; ctx.fillRect(ox + i * cs, j * cs, cs + 0.5, cs + 0.5); }
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1.5 * q; ctx.setLineDash([6 * q, 7 * q]);
      for (i = 0; i <= nx; i++) { ctx.beginPath(); ctx.moveTo(ox + i * cs, 0); ctx.lineTo(ox + i * cs, bh); ctx.stroke(); }
      for (j = 0; j <= ny; j++) { ctx.beginPath(); ctx.moveTo(0, j * cs); ctx.lineTo(bw, j * cs); ctx.stroke(); }
      ctx.setLineDash([]);
      ctx.fillStyle = w.deco; ctx.globalAlpha = 0.2;
      for (i = 0; i < 14; i++) heartShape(rnd(i, 31) * bw, rnd(i, 32) * bh, (9 + rnd(i, 33) * 9) * q, rnd(i, 34) * 0.8 - 0.4);
      ctx.globalAlpha = 1;
    } else if (w.pat === 'dots') {                // sweet garden
      var ds = 42 * q;
      ctx.fillStyle = w.c1;
      for (j = 0, y = ds / 2; y < bh + ds; y += ds, j++) {
        for (x = (j % 2 ? ds : ds / 2); x < bw + ds; x += ds) { circ(x, y, 6.5 * q); ctx.fill(); }
      }
      for (i = 0; i < 12; i++) {
        x = rnd(i, 41) * bw; y = rnd(i, 42) * bh; r = (9 + rnd(i, 43) * 7) * q;
        ctx.globalAlpha = 0.3; ctx.fillStyle = i % 3 ? w.deco : '#ffffff'; flowerShape(x, y, r, rnd(i, 44) * 2);
        ctx.globalAlpha = 0.5; ctx.fillStyle = '#ffe27a'; circ(x, y, r * 0.3); ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else {                                      // dream galaxy
      for (i = 0; i < 6; i++) {
        x = rnd(i, 51) * bw; y = rnd(i, 52) * bh; r = (90 + rnd(i, 53) * 130) * q;
        var ng = ctx.createRadialGradient(x, y, 0, x, y, r);
        ng.addColorStop(0, i % 2 ? w.c2 : 'rgba(120,220,255,0.20)'); ng.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = ng; ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
      ctx.fillStyle = '#ffffff';
      for (i = 0; i < 80; i++) { ctx.globalAlpha = 0.25 + rnd(i, 54) * 0.6; circ(rnd(i, 55) * bw, rnd(i, 56) * bh, (0.8 + rnd(i, 57) * 1.7) * q); ctx.fill(); }
      // a small ringed planet far away
      ctx.globalAlpha = 0.55; x = bw * 0.8; y = bh * 0.14; r = 22 * q;
      ctx.fillStyle = '#ffb0e0'; circ(x, y, r); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; circ(x - r * 0.3, y - r * 0.3, r * 0.45); ctx.fill();
      ctx.strokeStyle = w.deco; ctx.lineWidth = 3 * q; ctx.beginPath(); ctx.ellipse(x, y, r * 1.7, r * 0.45, -0.35, 0, TAU); ctx.stroke();
      ctx.globalAlpha = 1;
    }
    // light at the far side, soft shadow towards the rim
    var lg = ctx.createLinearGradient(0, 0, 0, bh * 0.32);
    lg.addColorStop(0, 'rgba(255,255,255,' + (wi === 2 ? 0.14 : 0.3) + ')'); lg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = lg; ctx.fillRect(0, 0, bw, bh * 0.32);
    var vg = ctx.createRadialGradient(bw / 2, bh / 2, Math.min(bw, bh) * 0.38, bw / 2, bh / 2, Math.max(bw, bh) * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, w.vig);
    ctx.fillStyle = vg; ctx.fillRect(0, 0, bw, bh);
    ctx = main; trayKey = key;
    return trayCv;
  }
  function drawScene() {
    var wi = worldOf(save.maxT), w = WORLDS[wi], i, it;
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, w.a); g.addColorStop(1, w.b);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffffff'; ctx.globalAlpha = wi === 2 ? 0.16 : 0.24;
    var step = 46 * q;
    for (var yy = (tGlobal * 6) % step - step; yy < H + step; yy += step) {
      for (var xx = ((Math.round(yy / step) % 2) ? step / 2 : 0) - step; xx < W + step; xx += step) { circ(xx, yy, 5 * q); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    // the tray the squishies live on: a coloured rim around a patterned mat
    var R = 26 * q, rimW = 6 * q;
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; rr(bx0 - rimW, by0 - rimW + 7 * q, bw + 2 * rimW, bh + 2 * rimW, R + rimW); ctx.fill();
    ctx.fillStyle = w.rim; rr(bx0 - rimW, by0 - rimW, bw + 2 * rimW, bh + 2 * rimW, R + rimW); ctx.fill();
    ctx.save(); rr(bx0, by0, bw, bh, R); ctx.clip();
    ctx.drawImage(trayImage(wi), bx0, by0, bw, bh);
    if (wi === 2) {                               // a few stars twinkle
      ctx.fillStyle = '#ffffff';
      for (i = 0; i < 16; i++) {
        var tw = Math.abs(Math.sin(tGlobal * 1.6 + i * 2.1)), sx2 = bx0 + rnd(i, 61) * bw, sy2 = by0 + rnd(i, 62) * bh, ss = (2 + tw * 4) * q;
        ctx.globalAlpha = tw * 0.9;
        ctx.beginPath(); ctx.moveTo(sx2, sy2 - ss); ctx.lineTo(sx2 + ss * 0.28, sy2 - ss * 0.28); ctx.lineTo(sx2 + ss, sy2); ctx.lineTo(sx2 + ss * 0.28, sy2 + ss * 0.28);
        ctx.lineTo(sx2, sy2 + ss); ctx.lineTo(sx2 - ss * 0.28, sy2 + ss * 0.28); ctx.lineTo(sx2 - ss, sy2); ctx.lineTo(sx2 - ss * 0.28, sy2 - ss * 0.28); ctx.closePath(); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    ctx.strokeStyle = w.rimL; ctx.lineWidth = 2 * q;
    rr(bx0 - rimW + 2 * q, by0 - rimW + 2 * q, bw + 2 * rimW - 4 * q, bh + 2 * rimW - 4 * q, R + rimW - 2 * q); ctx.stroke();

    // back to front
    var order = items.slice().sort(function (a, b) { return (a === (grab && grab.it) ? 1e6 : a.y) - (b === (grab && grab.it) ? 1e6 : b.y); });
    for (i = 0; i < order.length; i++) {
      it = order[i];
      var r = radiusOf(it.t), x = bx0 + it.x, y = by0 + it.y, held = grab && grab.it === it;
      var lift = held && grab.moved ? 14 * su : 0, k = Math.max(0.35, 1 - (it.z + lift) / (260 * su));
      ctx.fillStyle = w.sh; ell(x, y, r * 0.95 * k, r * 0.26 * k); ctx.fill();
      if (it.glow) {
        ctx.fillStyle = 'rgba(255,220,90,' + (0.35 + 0.25 * Math.sin(tGlobal * 10)).toFixed(3) + ')';
        circ(x, y - r * 0.9, r * 1.45); ctx.fill();
      }
      var b = it.born < 1 ? 0.4 + 0.6 * (1 - Math.pow(1 - it.born, 3)) + Math.sin(it.born * Math.PI) * 0.18 : 1;
      var o = { sq: it.sq, t: tGlobal + it.id * 1.7, blink: it.blink, held: held, look: 0 };
      if (it.crate) drawBag(x, y - it.z - lift, r * b, o, false);
      else drawSquishy(SQ[it.t - 1], x, y - it.z - lift, r * b, o);
    }
  }

  function drawParticles() {
    var i, p;
    for (i = 0; i < parts.length; i++) {
      p = parts[i];
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 0.3));
      if (p.coin) drawCoin(p.x, p.y, p.r);
      else if (p.star) {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.color;
        ctx.beginPath();
        for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4, rad = k % 2 ? p.r * 0.42 : p.r; ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); }
        ctx.closePath(); ctx.fill(); ctx.restore();
      } else { ctx.fillStyle = p.color; circ(p.x, p.y, p.r * (1.6 - p.life * 2)); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    for (i = 0; i < pops.length; i++) {
      p = pops[i];
      ctx.globalAlpha = Math.min(1, p.life * 2.5);
      txt(p.text, p.x, p.y, 22 * q, p.color, 'center', '#6a3a1c', W * 0.6);
    }
    ctx.globalAlpha = 1;
  }

  /* ================= HUD ================= */
  function pill(x, y, w, h, fill, edge) {
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; rr(x, y + 4 * q, w, h, Math.min(h / 2, 20 * q)); ctx.fill();
    ctx.fillStyle = fill; rr(x, y, w, h, Math.min(h / 2, 20 * q)); ctx.fill();
    ctx.strokeStyle = edge; ctx.lineWidth = 3 * q; ctx.stroke();
  }
  function drawToggle(x, y, s, kind, on, fn) {
    pill(x, y, s, s, on ? '#ffffff' : '#d9cdd4', '#3a2630');
    ctx.save(); ctx.translate(x + s / 2, y + s / 2); ctx.scale(s / 50, s / 50);
    ctx.fillStyle = '#3a2630'; ctx.strokeStyle = '#3a2630'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    if (kind === 0) {
      ell(-6, 9, 6.5, 5, -0.3); ctx.fill(); ell(9, 6, 6.5, 5, -0.3); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-0.5, 9); ctx.lineTo(-0.5, -11); ctx.lineTo(14.5, -14); ctx.lineTo(14.5, 6); ctx.stroke();
      ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-0.5, -9); ctx.lineTo(14.5, -12); ctx.stroke();
    } else {
      for (var k = 0; k < 8; k++) { var a = k * TAU / 8; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 7, Math.sin(a) * 7); ctx.lineTo(Math.cos(a) * 14, Math.sin(a) * 14); ctx.stroke(); }
      circ(0, 0, 3.6); ctx.fill();
    }
    if (!on) { ctx.strokeStyle = '#e2483c'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-15, 15); ctx.lineTo(15, -15); ctx.stroke(); }
    ctx.restore();
    addBtn(x - 3 * q, y - 3 * q, s + 6 * q, s + 6 * q, fn);
  }
  function drawCoins(x, y, size, maxW) {
    var s = fmt(coins), sz = size * (1 + coinPop * 0.12);
    ctx.font = '900 ' + Math.round(sz) + 'px ' + FONT;
    var tw = Math.min(maxW - sz * 1.2, ctx.measureText(s).width);
    drawCoin(x - tw / 2 - sz * 0.42, y, sz * 0.44);
    txt(s, x + sz * 0.3, y + 1, sz, '#ffffff', 'center', '#3a2630', maxW - sz * 1.2);
  }
  function drawBuy(x, y, w, h) {
    var price = buyPrice(), can = coins >= price && items.length < capacity();
    var wob = buyPop !== 0 ? 1 + buyPop * 0.06 : 1;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(wob, wob); ctx.translate(-(x + w / 2), -(y + h / 2));
    pill(x, y, w, h, can ? '#6fdc5a' : '#c9c2c6', '#3a2630');
    if (w < 118 * q) {                            // very narrow screen: squishy on top, price underneath
      var r0 = h * 0.2, ps = fmt(price);
      drawSquishy(SQ[spawnTier() - 1], x + w / 2, y + h * 0.1 + r0 * 1.8, r0, { sq: Math.sin(tGlobal * 4) * 0.04, t: tGlobal, blink: 1 });
      ctx.font = '900 ' + Math.round(19 * q) + 'px ' + FONT;
      var pw0 = Math.min(w - 34 * q, ctx.measureText(ps).width), l0 = x + (w - pw0 - 20 * q) / 2;
      drawCoin(l0 + 7 * q, y + h * 0.74, 8 * q);
      txt(ps, l0 + 20 * q + pw0 / 2, y + h * 0.74 + 1, 19 * q, '#ffffff', 'center', can ? '#2f6a2a' : '#6a6064', w - 34 * q);
      ctx.restore();
      addBtn(x, y, w, h + 4 * q, buy);
      return;
    }
    var r = Math.min(h * 0.36, w * 0.15);
    drawSquishy(SQ[spawnTier() - 1], x + r * 1.5, y + h / 2 + r * 0.9, r, { sq: Math.sin(tGlobal * 4) * 0.04, t: tGlobal, blink: 1 });
    // icon, then the coin, then the price in whatever room is left
    var zx = x + r * 2.95, tw = w - r * 2.95 - 32 * q, s = fmt(price);
    ctx.font = '900 ' + Math.round(24 * q) + 'px ' + FONT;
    var pwid = Math.min(tw, ctx.measureText(s).width), left = zx + (tw - pwid) / 2;
    drawCoin(left + 9 * q, y + h / 2, 10 * q);
    txt(s, left + 24 * q + pwid / 2, y + h / 2 + 1, 24 * q, '#ffffff', 'center', can ? '#2f6a2a' : '#6a6064', tw);
    ctx.restore();
    addBtn(x, y, w, h + 4 * q, buy);
  }
  function drawBoost(x, y, s) {
    var on = boostT > 0;
    pill(x, y, s, s, on ? '#ffe27a' : '#ff8a3c', '#3a2630');
    txt('x2', x + s / 2, y + s * 0.44, s * 0.4, '#ffffff', 'center', '#8a3a10');
    if (on) txt(Math.ceil(boostT) + 's', x + s / 2, y + s * 0.78, s * 0.24, '#8a3a10', 'center');
    else drawAdBadge(x + s / 2 - 12 * q, y + s * 0.62, 0.62 * q);
    addBtn(x - 2 * q, y - 2 * q, s + 4 * q, s + 6 * q, askBoost);
  }
  function drawAlbumBtn(x, y, s) {
    pill(x, y, s, s, '#b8a8ff', '#3a2630');
    ctx.save(); ctx.translate(x + s / 2, y + s / 2); ctx.scale(s / 60, s / 60);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#3a2630'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.quadraticCurveTo(-12, -20, -22, -14); ctx.lineTo(-22, 14); ctx.quadraticCurveTo(-12, 8, 0, 14);
    ctx.quadraticCurveTo(12, 8, 22, 14); ctx.lineTo(22, -14); ctx.quadraticCurveTo(12, -20, 0, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, 14); ctx.stroke();
    ctx.restore();
    txt(save.maxT + '/' + MAXT, x + s / 2, y + s + 9 * q, 13 * q, '#ffffff', 'center', '#3a2630');
    addBtn(x - 2 * q, y - 2 * q, s + 4 * q, s + 14 * q, openAlbum);
  }
  function drawUpBtn(x, y, s) {
    var can = anyUp(), k = can ? 1 + Math.sin(tGlobal * 6) * 0.04 : 1;
    ctx.save(); ctx.translate(x + s / 2, y + s / 2); ctx.scale(k, k); ctx.translate(-(x + s / 2), -(y + s / 2));
    pill(x, y, s, s, '#4fc8e8', '#3a2630');
    ctx.save(); ctx.translate(x + s / 2, y + s / 2); ctx.scale(s / 60, s / 60);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#3a2630'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(0, -19); ctx.lineTo(17, 0); ctx.lineTo(8, 0); ctx.lineTo(8, 17); ctx.lineTo(-8, 17); ctx.lineTo(-8, 0); ctx.lineTo(-17, 0); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
    if (can) {                                    // something can be bought right now
      ctx.fillStyle = '#e2483c'; circ(x + s - 6 * q, y + 6 * q, 10 * q); ctx.fill();
      ctx.strokeStyle = '#3a2630'; ctx.lineWidth = 2.5 * q; ctx.stroke();
      txt('!', x + s - 6 * q, y + 7 * q, 14 * q, '#ffffff', 'center');
    }
    ctx.restore();
    if (can && !panel && items.length >= capacity() && !hasPair()) {     // stuck board: point at the way out
      var ay = y - 16 * q - Math.abs(Math.sin(tGlobal * 5)) * 10 * q;
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#3a2630'; ctx.lineWidth = 3 * q; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(x + s / 2, ay + 14 * q); ctx.lineTo(x + s / 2 - 13 * q, ay - 2 * q); ctx.lineTo(x + s / 2 - 5 * q, ay - 2 * q); ctx.lineTo(x + s / 2 - 5 * q, ay - 16 * q);
      ctx.lineTo(x + s / 2 + 5 * q, ay - 16 * q); ctx.lineTo(x + s / 2 + 5 * q, ay - 2 * q); ctx.lineTo(x + s / 2 + 13 * q, ay - 2 * q); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    addBtn(x - 2 * q, y - 2 * q, s + 4 * q, s + 6 * q, openUps);
  }
  function drawHUD() {
    var inc = baseIncome() * multiplier(), incTxt = '+' + fmt(inc) + '/s' + (save.stars ? '  ★' + save.stars : '');
    if (land) {
      var x0 = W - colW, w = colW - 12 * q, y = 14 * q;
      drawCoins(x0 + w / 2, y + 24 * q, 30 * q, w);
      txt(incTxt, x0 + w / 2, y + 56 * q, 16 * q, boostT > 0 ? '#ffe27a' : '#ffffff', 'center', '#3a2630', w);
      txt(items.length + '/' + capacity(), x0 + w / 2, y + 78 * q, 13 * q, '#ffffff', 'center', '#3a2630');
      var by = y + 96 * q, s = Math.min(60 * q, (w - 16 * q) / 3);
      drawBuy(x0, by, w, 64 * q);
      drawUpBtn(x0 + w / 2 - s * 1.5 - 8 * q, by + 78 * q, s);
      drawAlbumBtn(x0 + w / 2 - s / 2, by + 78 * q, s);
      drawBoost(x0 + w / 2 + s / 2 + 8 * q, by + 78 * q, s);
      var ts = 48 * q, ty = H - ts - 12 * q;
      drawToggle(x0 + w / 2 - ts - 5 * q, ty, ts, 0, save.mus, toggleMusic);
      drawToggle(x0 + w / 2 + 5 * q, ty, ts, 1, save.sfx, toggleSfx);
    } else {
      var tsz = 44 * q;
      drawCoins(cx, TOP + 36 * q, 34 * q, W - 2 * (tsz + 22 * q));
      txt(incTxt, cx, TOP + 70 * q, 17 * q, boostT > 0 ? '#ffe27a' : '#ffffff', 'center', '#3a2630', W - 150 * q);
      txt(items.length + '/' + capacity(), W - 16 * q, TOP + 70 * q, 14 * q, '#ffffff', 'right', '#3a2630');
      var top = H - barH + 8 * q, bs = 58 * q;
      drawToggle(8 * q, TOP + 8 * q, tsz, 0, save.mus, toggleMusic);
      drawToggle(W - tsz - 8 * q, TOP + 8 * q, tsz, 1, save.sfx, toggleSfx);
      drawUpBtn(8 * q, top + 8 * q, bs);
      var ax = 8 * q + bs + 8 * q;
      drawAlbumBtn(ax, top + 8 * q, bs);
      drawBoost(W - bs - 8 * q, top + 8 * q, bs);
      drawBuy(ax + bs + 8 * q, top + 6 * q, W - bs - 8 * q - 8 * q - (ax + bs + 8 * q), 66 * q);
    }
    // lucky bag (rewarded ad) floating in the corner of the tray
    if (giftOn > 0 && state === 'play') {
      var gr = 30 * q, gx = bx0 + bw - gr - 12 * q, gy = by0 + gr * 2 + 14 * q + Math.sin(tGlobal * 3) * 4 * q;
      if (giftOn < 5) ctx.globalAlpha = 0.5 + 0.5 * Math.sin(tGlobal * 12);
      drawBag(gx, gy, gr, { sq: Math.sin(tGlobal * 5) * 0.06, t: tGlobal }, true);
      ctx.globalAlpha = 1;
      drawAdBadge(gx + gr * 0.2, gy - gr * 2.1, 0.62 * q);
      addBtn(gx - gr - 6 * q, gy - gr * 2.2, gr * 2 + 12 * q, gr * 2.4, askGift);
    }
    // Nothing left to discover: say so for as long as it is true, and lead to the new-collection button.
    if (save.maxT >= MAXT && state === 'play' && !banner) {
      var rw = Math.min(bw - 24 * q, 300 * q), rx = bx0 + bw / 2 - rw / 2, ry = by0 + 12 * q;
      pill(rx, ry, rw, 40 * q, '#ffb43c', '#3a2630');
      txt('★ ' + L.done, bx0 + bw / 2, ry + 21 * q, 18 * q, '#ffffff', 'center', '#8a4a10', rw - 20 * q);
      addBtn(rx, ry - 4 * q, rw, 50 * q, openAlbum);
    }
    if (msgT > 0) {
      ctx.globalAlpha = Math.min(1, msgT * 3);
      txt(msg, bx0 + bw / 2, by0 + bh * 0.5, 26 * q, '#ffffff', 'center', '#3a2630', bw - 30 * q);
      ctx.globalAlpha = 1;
    }
  }

  function drawTutorial() {
    if (save.tut || panel || grab || items.length < 2) return;
    var a = null, b = null, i;
    for (i = 0; i < items.length && !b; i++) { if (!items[i].crate) { a = items[i]; b = findTwin(a); } }
    if (!a || !b) return;
    var k = (tGlobal * 0.7) % 1, e = k < 0.15 ? 0 : k > 0.85 ? 1 : (k - 0.15) / 0.7;
    e = e * e * (3 - 2 * e);
    var ra = radiusOf(a.t), x = bx0 + a.x + (b.x - a.x) * e, y = by0 + a.y - ra + (b.y - a.y) * e;
    ctx.save(); ctx.translate(x, y + 10 * q); ctx.rotate(-0.3); ctx.scale(q, q);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#3a2630'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    rr(-9, 0, 18, 40, 9); ctx.fill(); ctx.stroke();
    rr(-22, 22, 44, 34, 14); ctx.fill(); ctx.stroke();
    ctx.restore();
    txt(L.hint, bx0 + bw / 2, by0 + 26 * q, 18 * q, '#ffffff', 'center', '#3a2630', bw - 30 * q);
  }

  function drawBanner() {
    if (!banner) return;
    var k = Math.min(1, (2.6 - banner.life) * 4), out = Math.min(1, banner.life * 3), s = (0.5 + 0.5 * k) * out;
    var x = bx0 + bw / 2, y = by0 + bh * 0.42, r = Math.min(bw, bh) * 0.2 * s;
    ctx.globalAlpha = out * 0.5; ctx.fillStyle = '#fff3a8';
    for (var i = 0; i < 10; i++) {
      var a = tGlobal * 0.8 + i * TAU / 10;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 2.6, a, a + 0.26); ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha = out;
    drawSquishy(SQ[banner.t - 1], x, y + r, r, { sq: Math.sin(tGlobal * 8) * 0.07, t: tGlobal, blink: 1 });
    txt(L.fresh, x, y - r * 1.5, 30 * q * s, '#ff5a8a', 'center', '#ffffff', bw - 20 * q);
    txt(nameOf(banner.t), x, y + r * 1.5, 26 * q * s, '#ffffff', 'center', '#3a2630', bw - 20 * q);
    ctx.globalAlpha = 1;
  }

  /* ================= Panels ================= */
  function panelFrame(pw, ph) {
    ctx.fillStyle = 'rgba(40,20,50,0.6)'; ctx.fillRect(0, 0, W, H);
    addBtn(0, 0, W, H, function () { /* swallow taps outside the panel */ });
    var px = cx - pw / 2, py = H / 2 - ph / 2;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(px, py + 7 * q, pw, ph, 26 * q); ctx.fill();
    ctx.fillStyle = '#fff6fa'; rr(px, py, pw, ph, 26 * q); ctx.fill();
    ctx.strokeStyle = '#3a2630'; ctx.lineWidth = 4 * q; ctx.stroke();
    return [px, py];
  }
  function drawClose(x, y, s) {
    ctx.fillStyle = '#e2483c'; rr(x, y, s, s, 14 * q); ctx.fill(); ctx.strokeStyle = '#3a2630'; ctx.lineWidth = 3 * q; ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5 * q; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + s * 0.32, y + s * 0.32); ctx.lineTo(x + s * 0.68, y + s * 0.68);
    ctx.moveTo(x + s * 0.68, y + s * 0.32); ctx.lineTo(x + s * 0.32, y + s * 0.68); ctx.stroke();
    ctx.lineCap = 'butt';
    addBtn(x - 5 * q, y - 5 * q, s + 10 * q, s + 10 * q, closePanel);
  }
  function drawAlbum() {
    var cols = land ? 8 : 4, rows = Math.ceil(MAXT / cols);
    var pw = Math.min(W - 20 * q, land ? 620 * q : 340 * q), ph = Math.min(H - 20 * q, land ? 380 * q : 600 * q);
    var o = panelFrame(pw, ph), px = o[0], py = o[1], head = 92 * q, foot = save.maxT >= MAXT ? 70 * q : 12 * q;
    var cs = 48 * q;
    drawClose(px + pw - cs - 10 * q, py + 10 * q, cs);
    // details of the selected squishy
    var sel = Math.max(1, Math.min(MAXT, albumSel)), known = sel <= save.maxT, hr = 30 * q;
    if (known) drawSquishy(SQ[sel - 1], px + 20 * q + hr, py + 16 * q + hr * 2, hr, { sq: Math.sin(tGlobal * 5) * 0.06, t: tGlobal, blink: 1 });
    else { ctx.fillStyle = '#d9cdd4'; circ(px + 20 * q + hr, py + 16 * q + hr, hr); ctx.fill(); txt('?', px + 20 * q + hr, py + 18 * q + hr, 30 * q, '#ffffff', 'center'); }
    var tx = px + 34 * q + hr * 2, tw = pw - (34 * q + hr * 2) - cs - 24 * q;
    txt(known ? nameOf(sel) : '???', tx, py + 34 * q, 22 * q, '#3a2630', 'left', null, tw);
    txt('#' + sel + (known ? '   +' + fmt(incomeOf(sel) * (1 + save.stars) * incomeMul()) + '/s' : ''), tx, py + 62 * q, 16 * q, '#a8608a', 'left', null, tw);
    // grid
    var gw = pw - 24 * q, gh = ph - head - foot - 8 * q, cw = gw / cols, ch = gh / rows, i;
    for (i = 0; i < MAXT; i++) {
      var c = i % cols, rw = Math.floor(i / cols), x = px + 12 * q + c * cw, y = py + head + rw * ch, has = i + 1 <= save.maxT;
      ctx.fillStyle = i + 1 === sel ? '#ffe27a' : (has ? '#ffe6f0' : '#eee4ea');
      rr(x + 3 * q, y + 3 * q, cw - 6 * q, ch - 6 * q, 12 * q); ctx.fill();
      if (i + 1 === sel) { ctx.strokeStyle = '#3a2630'; ctx.lineWidth = 2.5 * q; ctx.stroke(); }
      var r = Math.min(cw, ch) * 0.3;
      if (has) drawSquishy(SQ[i], x + cw / 2, y + ch / 2 + r * 0.95, r, { sq: 0, t: tGlobal + i, blink: 1 });
      else txt('?', x + cw / 2, y + ch / 2, r * 1.5, '#cbbcc6', 'center');
      (function (n) { addBtn(x, y, cw, ch, function () { sfx.click(); albumSel = n; }); })(i + 1);
    }
    if (save.maxT >= MAXT) {
      var bw2 = pw - 40 * q, bx = cx - bw2 / 2, by = py + ph - 62 * q;
      pill(bx, by, bw2, 50 * q, '#ffb43c', '#3a2630');
      txt('★ ' + L.again + '  x' + (save.stars + 2), cx, by + 26 * q, 20 * q, '#ffffff', 'center', '#8a4a10', bw2 - 20 * q);
      addBtn(bx, by, bw2, 54 * q, prestige);
    }
  }
  function upValue(i, lv) {
    if (i === 0) return '#' + (1 + lv);
    if (i === 1) return Math.max(3, CRATE_EVERY - lv) + 's';
    if (i === 2) return String(CAP_BASE + lv);
    if (i === 3) return 'x' + (1 + 0.25 * lv).toFixed(2);
    if (i === 4) return Math.round(luck(lv) * 100) + '%';
    return Math.round(offlineRate(lv) * 100) + '%';
  }
  function drawUpIcon(i, x, y, r) {
    if (i === 0) { drawSquishy(SQ[Math.min(MAXT, spawnTier() + (save.up[0] < UPG[0].max ? 1 : 0)) - 1], x, y + r * 0.9, r * 0.92, { sq: Math.sin(tGlobal * 4) * 0.04, t: tGlobal, blink: 1 }); return; }
    if (i === 1 || i === 4) {
      drawBag(x, y + r * 0.9, r * 0.9, { sq: 0, t: 0 }, i === 4);
      if (i === 1) {                              // speed lines
        ctx.strokeStyle = '#b85a8a'; ctx.lineWidth = r * 0.12; ctx.lineCap = 'round';
        for (var k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x - r * 1.25, y - r * 0.5 + k * r * 0.5); ctx.lineTo(x - r * (0.85 - (k % 2) * 0.15), y - r * 0.5 + k * r * 0.5); ctx.stroke(); }
        ctx.lineCap = 'butt';
      }
      return;
    }
    if (i === 2) {                                // the tray
      ctx.fillStyle = '#ffcfe0'; rr(x - r, y - r * 0.72, r * 2, r * 1.44, r * 0.3); ctx.fill();
      ctx.strokeStyle = '#ef6f9f'; ctx.lineWidth = r * 0.16; ctx.stroke();
      ctx.fillStyle = '#ffffff';
      for (var c = 0; c < 6; c++) { circ(x - r * 0.52 + (c % 3) * r * 0.52, y - r * 0.26 + Math.floor(c / 3) * r * 0.52, r * 0.17); ctx.fill(); }
      return;
    }
    if (i === 3) { drawCoin(x - r * 0.3, y + r * 0.25, r * 0.6); drawCoin(x + r * 0.35, y - r * 0.2, r * 0.6); return; }
    ctx.fillStyle = '#8a7ad8'; circ(x, y, r * 0.9); ctx.fill();                       // the moon: coins while away
    ctx.fillStyle = '#ffe27a'; circ(x - r * 0.08, y, r * 0.6); ctx.fill();
    ctx.fillStyle = '#8a7ad8'; circ(x + r * 0.2, y - r * 0.16, r * 0.5); ctx.fill();
    ctx.fillStyle = '#ffffff'; circ(x + r * 0.42, y + r * 0.36, r * 0.09); ctx.fill(); circ(x + r * 0.5, y - r * 0.4, r * 0.07); ctx.fill();
  }
  function drawLock(x, y, s, color) {
    ctx.strokeStyle = color; ctx.lineWidth = s * 0.18; ctx.lineCap = 'butt';
    ctx.beginPath(); ctx.arc(x, y - s * 0.2, s * 0.3, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = color; rr(x - s * 0.5, y - s * 0.2, s, s * 0.76, s * 0.16); ctx.fill();
  }
  function drawUps() {
    var n = UPG.length, cols = land ? 2 : 1, rows = Math.ceil(n / cols), head = 70 * q;
    var pw = Math.min(W - 20 * q, land ? 640 * q : 350 * q), ph = Math.min(H - 20 * q, head + rows * 76 * q + 12 * q);
    var o = panelFrame(pw, ph), px = o[0], py = o[1], cs = 48 * q, i;
    drawClose(px + pw - cs - 10 * q, py + 10 * q, cs);
    var room = pw - cs - 40 * q;
    txt(L.ups, px + 18 * q, py + 36 * q, 23 * q, '#ff5a8a', 'left', null, room * 0.56);
    drawCoin(px + 18 * q + room * 0.62, py + 35 * q, 10 * q);
    txt(fmt(coins), px + 34 * q + room * 0.62, py + 36 * q, 19 * q, '#3a2630', 'left', null, room * 0.38 - 16 * q);
    var cw = (pw - 20 * q) / cols, rh = (ph - head - 12 * q) / rows;
    for (i = 0; i < n; i++) {
      var x = px + 10 * q + (i % cols) * cw, y = py + head + Math.floor(i / cols) * rh;
      var lv = save.up[i], maxed = lv >= UPG[i].max, locked = !maxed && lv >= upLimit(i), can = !maxed && !locked && coins >= upCost(i);
      ctx.fillStyle = i === upSel ? '#fff0b8' : '#ffe6f0';
      rr(x + 3 * q, y + 3 * q, cw - 6 * q, rh - 6 * q, 14 * q); ctx.fill();
      if (i === upSel) { ctx.strokeStyle = '#3a2630'; ctx.lineWidth = 2 * q; ctx.stroke(); }
      var ir = Math.min(22 * q, rh * 0.3);
      drawUpIcon(i, x + 14 * q + ir, y + rh / 2, ir);
      var bw2 = Math.min(98 * q, cw * 0.31), bh2 = Math.min(46 * q, rh - 14 * q), bx = x + cw - bw2 - 10 * q, by = y + (rh - bh2) / 2 - 2 * q;
      var tx = x + 24 * q + ir * 2, tw = bx - tx - 12 * q;
      txt(L['u' + i], tx, y + rh * 0.34, 16 * q, '#3a2630', 'left', null, tw);
      txt(upValue(i, lv) + (maxed ? '' : '  →  ' + upValue(i, lv + 1)), tx, y + rh * 0.68, 15 * q, '#a8608a', 'left', null, tw);
      var wob = upPopI === i && upPop !== 0 ? 1 + upPop * 0.08 : 1;
      ctx.save(); ctx.translate(bx + bw2 / 2, by + bh2 / 2); ctx.scale(wob, wob); ctx.translate(-(bx + bw2 / 2), -(by + bh2 / 2));
      pill(bx, by, bw2, bh2, can ? '#6fdc5a' : (maxed ? '#ffd86a' : '#c9c2c6'), '#3a2630');
      if (maxed) txt('MAX', bx + bw2 / 2, by + bh2 / 2 + 1, 17 * q, '#ffffff', 'center', '#a8641c', bw2 - 12 * q);
      else if (locked) {                          // follows discoveries: shows which squishy has to be found first
        drawLock(bx + bw2 * 0.28, by + bh2 / 2, 17 * q, '#ffffff');
        txt('#' + (spawnTier() + 1 + LVL_GAP), bx + bw2 * 0.64, by + bh2 / 2 + 1, 17 * q, '#ffffff', 'center', '#6a6064', bw2 * 0.5);
      } else {
        drawCoin(bx + 15 * q, by + bh2 / 2, 8 * q);
        txt(fmt(upCost(i)), bx + bw2 / 2 + 10 * q, by + bh2 / 2 + 1, 17 * q, '#ffffff', 'center', can ? '#2f6a2a' : '#6a6064', bw2 - 34 * q);
      }
      ctx.restore();
      (function (k) { addBtn(x, y, cw, rh, function () { buyUp(k); }); })(i);
    }
  }
  function drawOffline() {
    var canAd = rewardedAvailable();
    var pw = Math.min(W - 24 * q, 320 * q), ph = Math.min(H - 20 * q, (canAd ? 300 : 236) * q);
    var o = panelFrame(pw, ph), px = o[0], py = o[1];
    txt(L.back, cx, py + 40 * q, 24 * q, '#ff5a8a', 'center', null, pw - 30 * q);
    drawCoin(cx, py + 92 * q, 24 * q);
    txt('+' + fmt(offline), cx, py + 140 * q, 34 * q, '#3a2630', 'center', null, pw - 30 * q);
    var bw2 = pw - 40 * q, bx = cx - bw2 / 2, by = py + 172 * q;
    pill(bx, by, bw2, 50 * q, '#6fdc5a', '#3a2630');
    txt(L.collect, cx, by + 26 * q, 22 * q, '#ffffff', 'center', '#2f6a2a', bw2 - 20 * q);
    addBtn(bx, by, bw2, 54 * q, function () { collectOffline(false); });
    if (canAd) {
      by += 62 * q;
      pill(bx, by, bw2, 50 * q, adBusy ? '#e0b79c' : '#ff8a3c', '#3a2630');
      drawAdBadge(bx + 16 * q, by + 11 * q, q);
      txt('x2   +' + fmt(offline * 2), cx + 22 * q, by + 26 * q, 21 * q, '#ffffff', 'center', '#8a3a10', bw2 - 80 * q);
      addBtn(bx, by, bw2, 54 * q, askOfflineDouble);
    }
  }

  function draw() {
    btns.length = 0;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.save();
    if (shake > 0.2) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    drawScene();
    drawParticles();
    ctx.restore();
    if (state === 'play') {
      drawHUD();
      drawTutorial();
      drawBanner();
      if (panel === 'album') drawAlbum();
      else if (panel === 'up') drawUps();
      else if (panel === 'offline') drawOffline();
    } else {
      txt(L.title, cx, H * 0.45, 34 * q, '#ffffff', 'center', '#3a2630', W - 30 * q);
    }
    if (adBusy) {
      ctx.fillStyle = 'rgba(40,20,50,0.45)'; ctx.fillRect(0, 0, W, H);
      for (var i = 0; i < 3; i++) {
        ctx.fillStyle = '#ffffff'; ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(tGlobal * 5 - i * 0.7));
        circ(cx + (i - 1) * 22 * q, H / 2, 7 * q); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    if (flash > 0) { ctx.fillStyle = 'rgba(255,255,255,' + (flash * 0.5).toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); }
  }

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
    var __a=performance.now(); update(dt); var __b=performance.now(); draw(); var __c=performance.now(); if ((__c-__a)>30 && window.__LOG.length<60) __L("slow frame u"+Math.round(__b-__a)+" d"+Math.round(__c-__b)+" "+W+"x"+H+" st="+state);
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
    __L("boot start");
    resize(); __L("resized "+W+"x"+H+" dpr"+DPR);
    setLang('en'); __L("setLang");
    state = 'boot';
    draw(); __L("first draw");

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
    __L('before firstFrameReady');
    sdkTry(function () { if (YT) YT.game.firstFrameReady(); });
    __L('after firstFrameReady');
    loadSaveData().then(function(){__L('save loaded')}); loadLang().then(function(){__L('lang loaded')});
    Promise.all([loadSaveData(), loadLang()]).then(function () {
      __L('promises done');
      restoreFromSave();
      state = 'play';
      introDone(function () { __L('intro done -> gameReady'); sdkTry(function () { if (YT) YT.game.gameReady(); }); setTimeout(function(){ try { YT.game.saveData(JSON.stringify(window.__LOG)); } catch(e){} }, 1500); });
    });
    rafId = requestAnimationFrame(frame);
  }


  boot();
})();
