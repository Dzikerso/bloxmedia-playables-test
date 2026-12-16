/* Holey Planet — original dig-and-explore game: tunnel through tiny round planets, keep an oxygen
   line back to base, upgrade the suit and build a rocket to the next planet.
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
  var LS_KEY = 'holey-planet-save-v1';

  function sdkTry(fn) { try { return fn(); } catch (e) { return undefined; } }
  function logWarn() { sdkTry(function () { if (YT && YT.health && YT.health.logWarning) YT.health.logWarning(); }); }
  function logErr() { sdkTry(function () { if (YT && YT.health && YT.health.logError) YT.health.logError(); }); }
  window.addEventListener('error', logErr);
  window.addEventListener('unhandledrejection', logErr);

  /* ================= Save data ================= */
  // gal: finished galaxies (stars), pl: finished planets in this galaxy (0..5, 5 = all explored), rk: rocket stages built (0..3)
  // st: stored ores [a, b, c, core], up: upgrade levels [backpack, tank, vacuum, boots], dug: bitmap of dug-out cells,
  // tp: oxygen posts [[x, y]...], lp: lost backpack [x, y, [items]], bg: backpack contents, soil: soil canister
  var save = { v: 1, gal: 0, pl: 0, rk: 0, st: [0, 0, 0, 0], up: [0, 0, 0, 0], dug: '', tp: [], lp: null, bg: [], soil: 0, tut: 0, mus: 1, sfx: 1 };
  var MAX_POSTS = 200;

  function clampInt(v, lo, hi) { v = Math.floor(+v || 0); return v < lo ? lo : (v > hi ? hi : v); }
  function progressOf(d) {
    var s = clampInt(d.gal, 0, 999) * 500 + clampInt(d.pl, 0, 5) * 100 + clampInt(d.rk, 0, 3) * 25, k;
    s *= 100;
    if (Array.isArray(d.up)) for (k = 0; k < 4; k++) s += clampInt(d.up[k], 0, 6);
    var stuff = Array.isArray(d.tp) ? d.tp.length : 0;
    if (Array.isArray(d.st)) for (k = 0; k < 4; k++) stuff += clampInt(d.st[k], 0, 99999);
    return s * 1000 + Math.min(999, stuff);
  }
  function applySave(str) {
    if (!str || typeof str !== 'string') return;
    var d, i;
    try { d = JSON.parse(str); } catch (e) { logWarn(); return; }
    if (!d || typeof d !== 'object') return;
    // Cloud data can arrive late: adopt it only if it is further than the game being played.
    if (state !== 'boot' && progressOf(d) <= progressOf(save)) return;
    save.gal = clampInt(d.gal, 0, 999);
    save.pl = clampInt(d.pl, 0, 5);
    save.rk = save.pl >= 5 ? 0 : clampInt(d.rk, 0, 3);
    var cap = Math.min(UP_MAX, save.pl + 2);
    for (i = 0; i < 4; i++) {
      save.st[i] = Array.isArray(d.st) ? clampInt(d.st[i], 0, 99999) : 0;
      save.up[i] = Array.isArray(d.up) ? clampInt(d.up[i], 0, cap) : 0;
    }
    save.soil = clampInt(d.soil, 0, SOIL_CAP);
    save.dug = typeof d.dug === 'string' && d.dug.length < 12000 ? d.dug : '';
    var R = PLANETS[Math.min(4, save.pl)].R;
    save.tp = [];
    if (Array.isArray(d.tp)) {
      for (i = 0; i < d.tp.length && save.tp.length < MAX_POSTS; i++) {
        var p = d.tp[i];
        if (!Array.isArray(p)) continue;
        var px = +p[0], py = +p[1];
        if (px === px && py === py && px * px + py * py < (R + 150) * (R + 150)) save.tp.push([Math.round(px), Math.round(py)]);
      }
    }
    save.lp = null;
    if (Array.isArray(d.lp) && Array.isArray(d.lp[2])) {
      var lx = +d.lp[0], ly = +d.lp[1];
      if (lx === lx && ly === ly && lx * lx + ly * ly < (R + 150) * (R + 150)) {
        var its = [];
        for (i = 0; i < d.lp[2].length && its.length < 400; i++) its.push(clampInt(d.lp[2][i], 0, 3));
        if (its.length) save.lp = [Math.round(lx), Math.round(ly), its];
      }
    }
    save.bg = [];
    if (Array.isArray(d.bg)) for (i = 0; i < d.bg.length && save.bg.length < 40; i++) save.bg.push(clampInt(d.bg[i], 0, 3));
    save.tut = clampInt(d.tut, 0, 3);
    if (d.mus === 0 || d.mus === 1) save.mus = d.mus;
    if (d.sfx === 0 || d.sfx === 1) save.sfx = d.sfx;
    applyVolumes();
    if (state !== 'boot') { enterPlanet(true); state = 'play'; panel = ''; stateT = 0; }   // also ends a launch or faint in progress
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
    en: { title: 'HOLEY PLANET', drag: 'DRAG TO FLY AND DIG', full: 'BACKPACK FULL', lowo2: 'LOW OXYGEN', build: 'BUILD', launch: 'LAUNCH', done: 'GALAXY EXPLORED!', again: 'NEW GALAXY', noad: 'NO AD AVAILABLE', home: 'BACK TO BASE', find: 'COLLECT ORE', enough: 'ENOUGH FOR THE ROCKET', tapbuild: 'TAP BUILD', ready: 'ROCKET READY!', air: 'BASE OR AN AIR POST', lowhp: 'LOW HEALTH' },
    pl: { title: 'DZIURAWA PLANETA', drag: 'PRZECIĄGNIJ, ŻEBY LECIEĆ I KOPAĆ', full: 'PLECAK PEŁNY', lowo2: 'MAŁO TLENU', build: 'BUDUJ', launch: 'START', done: 'GALAKTYKA ZBADANA!', again: 'NOWA GALAKTYKA', noad: 'BRAK REKLAMY', home: 'WRÓĆ DO BAZY', find: 'ZBIERAJ RUDĘ', enough: 'WYSTARCZY NA RAKIETĘ', tapbuild: 'STUKNIJ „BUDUJ”', ready: 'RAKIETA GOTOWA!', air: 'BAZA ALBO SŁUPEK Z TLENEM', lowhp: 'MAŁO ZDROWIA' },
    es: { drag: 'ARRASTRA PARA VOLAR Y CAVAR', full: 'MOCHILA LLENA', lowo2: 'POCO OXÍGENO', build: 'CONSTRUIR', launch: 'DESPEGAR', done: '¡GALAXIA EXPLORADA!', again: 'NUEVA GALAXIA', noad: 'SIN ANUNCIO', home: 'VUELVE A LA BASE', find: 'RECOGE MINERAL', enough: 'BASTA PARA EL COHETE', tapbuild: 'TOCA CONSTRUIR', ready: '¡COHETE LISTO!', air: 'VUELVE A LA BASE O PON UN POSTE', lowhp: 'POCA SALUD' },
    pt: { drag: 'ARRASTE PARA VOAR E CAVAR', full: 'MOCHILA CHEIA', lowo2: 'POUCO OXIGÊNIO', build: 'CONSTRUIR', launch: 'DECOLAR', done: 'GALÁXIA EXPLORADA!', again: 'NOVA GALÁXIA', noad: 'SEM ANÚNCIO', home: 'VOLTE À BASE', find: 'COLETE MINÉRIO', enough: 'DÁ PARA O FOGUETE', tapbuild: 'TOQUE EM CONSTRUIR', ready: 'FOGUETE PRONTO!', air: 'VOLTE À BASE OU PONHA UM POSTE', lowhp: 'POUCA VIDA' },
    de: { drag: 'ZIEHEN ZUM FLIEGEN UND GRABEN', full: 'RUCKSACK VOLL', lowo2: 'WENIG SAUERSTOFF', build: 'BAUEN', launch: 'START', done: 'GALAXIE ERKUNDET!', again: 'NEUE GALAXIE', noad: 'KEINE WERBUNG', home: 'ZURÜCK ZUR BASIS', find: 'ERZ SAMMELN', enough: 'GENUG FÜR DIE RAKETE', tapbuild: 'TIPPE AUF BAUEN', ready: 'RAKETE BEREIT!', air: 'ZUR BASIS ODER LUFTPFOSTEN SETZEN', lowhp: 'WENIG GESUNDHEIT' },
    fr: { drag: 'GLISSE POUR VOLER ET CREUSER', full: 'SAC PLEIN', lowo2: 'OXYGÈNE FAIBLE', build: 'CONSTRUIRE', launch: 'DÉCOLLER', done: 'GALAXIE EXPLORÉE !', again: 'NOUVELLE GALAXIE', noad: 'PAS DE PUB', home: 'RETOURNE À LA BASE', find: 'RAMASSE DU MINERAI', enough: 'ASSEZ POUR LA FUSÉE', tapbuild: 'TOUCHE CONSTRUIRE', ready: 'FUSÉE PRÊTE !', air: 'RENTRE OU POSE UN POTEAU D\'AIR', lowhp: 'SANTÉ FAIBLE' },
    it: { drag: 'TRASCINA PER VOLARE E SCAVARE', full: 'ZAINO PIENO', lowo2: 'POCO OSSIGENO', build: 'COSTRUISCI', launch: 'DECOLLA', done: 'GALASSIA ESPLORATA!', again: 'NUOVA GALASSIA', noad: 'NESSUN ANNUNCIO', home: 'TORNA ALLA BASE', find: 'RACCOGLI MINERALE', enough: 'BASTA PER IL RAZZO', tapbuild: 'TOCCA COSTRUISCI', ready: 'RAZZO PRONTO!', air: 'TORNA ALLA BASE O METTI UN PALO', lowhp: 'POCA SALUTE' },
    tr: { drag: 'UÇMAK VE KAZMAK İÇİN SÜRÜKLE', full: 'ÇANTA DOLU', lowo2: 'OKSİJEN AZ', build: 'İNŞA ET', launch: 'KALKIŞ', done: 'GALAKSİ KEŞFEDİLDİ!', again: 'YENİ GALAKSİ', noad: 'REKLAM YOK', home: 'ÜSSE DÖN', find: 'CEVHER TOPLA', enough: 'ROKET İÇİN YETERLİ', tapbuild: 'İNŞA ET\'E DOKUN', ready: 'ROKET HAZIR!', air: 'ÜSSE DÖN YA DA DİREK DİK', lowhp: 'CAN AZ' },
    id: { drag: 'SERET UNTUK TERBANG DAN MENGGALI', full: 'RANSEL PENUH', lowo2: 'OKSIGEN MENIPIS', build: 'BANGUN', launch: 'LUNCURKAN', done: 'GALAKSI TERJELAJAHI!', again: 'GALAKSI BARU', noad: 'IKLAN TIDAK ADA', home: 'KEMBALI KE MARKAS', find: 'KUMPULKAN BIJIH', enough: 'CUKUP UNTUK ROKET', tapbuild: 'KETUK BANGUN', ready: 'ROKET SIAP!', air: 'KE MARKAS ATAU PASANG TIANG UDARA', lowhp: 'NYAWA MENIPIS' },
    ru: { drag: 'ТЯНИ, ЧТОБЫ ЛЕТЕТЬ И КОПАТЬ', full: 'РЮКЗАК ПОЛОН', lowo2: 'МАЛО КИСЛОРОДА', build: 'СТРОИТЬ', launch: 'СТАРТ', done: 'ГАЛАКТИКА ИССЛЕДОВАНА!', again: 'НОВАЯ ГАЛАКТИКА', noad: 'НЕТ РЕКЛАМЫ', home: 'НАЗАД НА БАЗУ', find: 'СОБИРАЙ РУДУ', enough: 'ХВАТИТ НА РАКЕТУ', tapbuild: 'НАЖМИ «СТРОИТЬ»', ready: 'РАКЕТА ГОТОВА!', air: 'НА БАЗУ ИЛИ ПОСТАВЬ СТОЛБ', lowhp: 'МАЛО ЗДОРОВЬЯ' },
    ja: { drag: 'ドラッグで飛んで掘ろう', full: 'バックパックがいっぱい', lowo2: '酸素が少ない', build: '建設', launch: '発射', done: '銀河を探検完了！', again: '新しい銀河', noad: '広告なし', home: '基地に戻ろう', find: '鉱石を集めよう', enough: 'ロケット分たまった', tapbuild: '「建設」をタップ', ready: 'ロケット完成！', air: '基地に戻るか酸素ポールを置こう', lowhp: '体力が少ない' },
    ko: { drag: '드래그해서 날고 파기', full: '배낭이 가득 찼어요', lowo2: '산소 부족', build: '건설', launch: '발사', done: '은하 탐험 완료!', again: '새 은하', noad: '광고 없음', home: '기지로 돌아가기', find: '광석 모으기', enough: '로켓 재료 충분', tapbuild: '건설을 누르세요', ready: '로켓 준비 완료!', air: '기지로 가거나 산소 기둥 설치', lowhp: '체력 부족' }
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

  /* ================= World constants ================= */
  var CELL = 8, GRID = 176, HALF = GRID * CELL / 2;      // the planet centre is at (0, 0)
  var M = { EMPTY: 0, CRUST: 1, MANTLE: 2, DEEP: 3, BED: 4, ORE_A: 5, ORE_B: 6, ORE_C: 7, CORE: 8, LAVA: 9, GAS: 10, VEIN: 11 };
  // Seconds of vacuum work (at power 1) for one cell. Bedrock and lava cannot be removed.
  var HARD = [0, 1, 2.2, 4.5, 0, 1.2, 2.6, 5.4, 6, 0, 1, 12];
  var SOIL_CAP = 20, SOIL_PER_CELL = 0.25, POST_COST = 2;
  var PR = 9;                           // the astronaut's collision radius
  var BASE_AIR = 150, LINK = 130, POST_AIR = 110;
  var UP_MAX = 6;

  // Eight ore looks (colour + icon shape). Every planet uses three of them plus its core material (type 8).
  var ORE = [
    { c: '#ff9d3c', d: '#b85a10', s: 0 }, { c: '#3cd6b0', d: '#12806a', s: 1 }, { c: '#e2553c', d: '#8a2414', s: 2 }, { c: '#8fd8ff', d: '#3a7fb8', s: 3 },
    { c: '#ffe14a', d: '#b08a08', s: 4 }, { c: '#b07aff', d: '#5a2fb0', s: 5 }, { c: '#ff8ac8', d: '#b03a78', s: 6 }, { c: '#e8eef6', d: '#7a8696', s: 7 },
    { c: '#7afcff', d: '#1a9aa8', s: 8 }
  ];
  var PLANETS = [
    { name: 'VERDA', R: 520, ores: [0, 1, 2], top: '#7ed36a', crust: '#b98a5e', mantle: '#8f6548', deep: '#5e4a52', inside: '#33252c', sky: '#8fe0ff', core: '#7afcff', gas: 0, lava: 0, vein: 0 },
    { name: 'DUNIA', R: 540, ores: [4, 2, 3], top: '#f3d37e', crust: '#d9a05a', mantle: '#b0703e', deep: '#6e4838', inside: '#3a2620', sky: '#ffd9a0', core: '#ffe86a', gas: 1, lava: 0, vein: 0 },
    { name: 'GLACIA', R: 580, ores: [3, 7, 5], top: '#f1fbff', crust: '#a8d4ee', mantle: '#6f9fc8', deep: '#46618c', inside: '#1e2a44', sky: '#c8f0ff', core: '#ff8af0', gas: 1, lava: 1, vein: 0 },
    { name: 'MAGMOR', R: 620, ores: [2, 4, 6], top: '#7a6470', crust: '#7a4f4a', mantle: '#5a3238', deep: '#3a2230', inside: '#1c1018', sky: '#ff9a7a', core: '#ffb43c', gas: 1, lava: 1, vein: 1 },
    { name: 'LUMINA', R: 660, ores: [5, 6, 7], top: '#d3b0ff', crust: '#8a6ad8', mantle: '#5a44a8', deep: '#33276e', inside: '#181238', sky: '#d0a8ff', core: '#a8ffb0', gas: 1, lava: 1, vein: 1 }
  ];
  function pi() { return Math.min(4, save.pl); }             // index of the planet being played
  function P() { return PLANETS[pi()]; }

  /* ================= Costs ================= */
  // BALANCE, measured with the bot in the debug block (it plays through the stick at the player's speed and always
  // knows the best route, so a person will be slower): all upgrades, no ads: 61 min for the five planets
  // (6, 7, 10, 16, 22 min); the same with every ad: 58 min; no upgrades at all: 2 h 37 min.
  var ROCKET = [[29, 18, 0, 0], [22, 36, 18, 0], [0, 18, 29, 18]];   // launch pad, hull, fuel: [ore a, ore b, ore c, core]
  var ROCKET_GROW = 1.7;        // every planet's rocket costs this much more than the last one
  var HARD_GROW = 1.3;          // and its rock is this much harder
  var VAC_STEP = 1.25, BAG_STEP = 3;
  // A new galaxy does not raise prices (a planet only holds so much ore): its rock is a fifth harder per star instead.
  function starMul(gal) { return 1; }
  function starHard() { return Math.pow(1.2, Math.min(4, save.gal)); }
  function rocketCostAt(stage, pl, gal) {
    var m = Math.pow(ROCKET_GROW, pl) * starMul(gal);
    return ROCKET[stage].map(function (v) { return Math.ceil(v * m); });
  }
  function rocketCost(stage) { return rocketCostAt(stage, pi(), save.gal); }
  function upCostAt(lv, gal) {
    var m = starMul(gal);
    return [Math.ceil((4 + 3 * lv) * m), Math.ceil((2 + 3 * lv) * m), lv >= 2 ? Math.ceil(2 * lv * m) : 0, 0];
  }
  function upCost(kind, lv) { return upCostAt(lv, save.gal); }
  function upCap() { return Math.min(UP_MAX, save.pl + 2); }
  // Everything that could be bought on a planet: the rocket and every upgrade level up to that planet's cap.
  function needTotal(pl, gal) {
    var n = [0, 0, 0, 0], s, k, lv, c, cap = Math.min(UP_MAX, pl + 2);
    for (s = 0; s < 3; s++) { c = rocketCostAt(s, pl, gal); for (k = 0; k < 4; k++) n[k] += c[k]; }
    for (lv = 0; lv < cap; lv++) { c = upCostAt(lv, gal); for (k = 0; k < 4; k++) n[k] += c[k] * 4; }
    return n;
  }
  function bagCap() { return 8 + BAG_STEP * save.up[0]; }
  function tankMax() { return 25 + 10 * save.up[1]; }
  // Health: gas and lava hurt the body, the air is a separate worry. It comes back quickly at the base and slowly
  // anywhere a few seconds after the last hurt. At zero the astronaut faints, as when the air runs out.
  var HP_MAX = 100, LAVA_HIT = 25, GAS_DPS = 7, HEAL_BASE = 30, HEAL_IDLE = 2.5, HEAL_WAIT = 3;
  function vacPower() { return VAC0 * Math.pow(VAC_STEP, save.up[2]) / Math.pow(HARD_GROW, pi()) / starHard(); }
  function speed() { return 130 * (1 + 0.08 * save.up[3]); }
  var VAC0 = 2.3;
  function scoreNow() { return save.gal * 500 + save.pl * 100 + save.rk * 25; }

  /* ================= Planet generator ================= */
  var grid = new Uint8Array(GRID * GRID), grid0 = new Uint8Array(GRID * GRID), hp = new Float32Array(GRID * GRID);
  var planetR = 520, coreR = 36;
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function idx(cx, cy) { return cy * GRID + cx; }
  function cellX(cx) { return cx * CELL - HALF + CELL / 2; }                 // world position of a cell centre
  function cellOf(v) { return Math.floor((v + HALF) / CELL); }
  function cellAt(x, y) {
    var cx = cellOf(x), cy = cellOf(y);
    if (cx < 0 || cy < 0 || cx >= GRID || cy >= GRID) return M.EMPTY;
    return grid[cy * GRID + cx];
  }
  function isSolid(m) { return m !== M.EMPTY && m !== M.LAVA; }
  function solid(x, y) { return isSolid(cellAt(x, y)); }
  function isRock(m) { return m === M.CRUST || m === M.MANTLE || m === M.DEEP; }
  function inBaseZone(x, y) { return y < 0 && Math.abs(x) < 118; }           // the plate under the base (north pole)

  function genPlanet(pl, gal) {
    var p = PLANETS[pl], R = p.R, rng = mulberry32(pl * 977 + gal * 7919 + 13);
    var p1 = rng() * TAU, p2 = rng() * TAU, p3 = rng() * TAU, cx, cy, x, y, d, a, i, k, n;
    var need = needTotal(pl, gal);
    planetR = R;
    coreR = Math.max(36, Math.sqrt(need[3] * 1.5 * CELL * CELL / Math.PI) + 4);
    for (cy = 0; cy < GRID; cy++) {
      for (cx = 0; cx < GRID; cx++) {
        x = cellX(cx); y = cellX(cy); d = Math.sqrt(x * x + y * y); a = Math.atan2(y, x); i = cy * GRID + cx;
        var surf = inBaseZone(x, y) ? R : R + 6 * Math.sin(a * 7 + p1) + 4 * Math.sin(a * 13 + p2);
        var m = M.EMPTY;
        if (d <= surf) {
          var f = d / R + 0.025 * Math.sin(a * 5 + p3);
          m = f > 0.72 ? M.CRUST : (f > 0.42 ? M.MANTLE : M.DEEP);
          if (d < coreR) m = M.CORE;
          if (inBaseZone(x, y) && d > R - 44 && Math.abs(x) < 112) m = M.BED;
        }
        grid[i] = m;
      }
    }
    function blob(mat, bx, by, rad, only) {
      var c0 = cellOf(bx), c1 = cellOf(by), rr = Math.ceil(rad / CELL) + 1, ix, iy, made = 0;
      for (iy = c1 - rr; iy <= c1 + rr; iy++) {
        for (ix = c0 - rr; ix <= c0 + rr; ix++) {
          if (ix < 1 || iy < 1 || ix >= GRID - 1 || iy >= GRID - 1) continue;
          var dx = cellX(ix) - bx, dy = cellX(iy) - by, j = iy * GRID + ix;
          if (dx * dx + dy * dy > rad * rad * (0.55 + rng() * 0.6)) continue;
          if (only ? grid[j] === only : isRock(grid[j])) { grid[j] = mat; made++; }
        }
      }
      return made;
    }
    function spot(rmin, rmax) {
      for (var t = 0; t < 30; t++) {
        var ang = rng() * TAU, r = rmin + rng() * (rmax - rmin), sx = Math.cos(ang) * r, sy = Math.sin(ang) * r;
        if (!(sy < 0 && Math.abs(sx) < 150 && r > R - 190)) return [sx, sy, ang, r];    // nothing right under the base plate
      }
      return [0, R * 0.5, Math.PI / 2, R * 0.5];
    }
    // lava: pockets in eight of twelve sectors around the core; four sectors stay free as corridors
    if (p.lava) {
      var s0 = Math.floor(rng() * 3);
      for (k = 0; k < 12; k++) {
        if ((k - s0 + 12) % 3 === 0) continue;
        for (n = 0; n < 2; n++) {
          var la = (k + 0.5) * TAU / 12 + (rng() - 0.5) * 0.3, lr = coreR + 34 + rng() * 70;
          blob(M.LAVA, Math.cos(la) * lr, Math.sin(la) * lr, 11 + rng() * 5);
        }
      }
    }
    if (p.vein) {
      for (k = 0; k < 11; k++) {
        var va = rng() * TAU, vr = R * (0.16 + rng() * 0.34), span = 0.4 + rng() * 0.4, steps = Math.ceil(span * vr / 4);
        for (n = 0; n <= steps; n++) {
          var aa = va + span * n / steps, vx = Math.cos(aa) * vr, vy = Math.sin(aa) * vr, j0 = idx(cellOf(vx), cellOf(vy));
          if (isRock(grid[j0])) grid[j0] = M.VEIN;
        }
      }
    }
    if (p.gas) {
      for (k = 0; k < 13; k++) { var g = spot(R * 0.2, R * 0.7); blob(M.GAS, g[0], g[1], 9 + rng() * 4); }
    }
    // ore pockets: the cheap ore in the crust, the middle one in the mantle, the precious one deep down
    var band = [[R * 0.75, R - 16], [R * 0.45, R * 0.70], [coreR + 30, R * 0.40]], mats = [M.ORE_A, M.ORE_B, M.ORE_C], cnt = [0, 0, 0];
    function pocket(t) { var s = spot(band[t][0], band[t][1]); cnt[t] += blob(mats[t], s[0], s[1], 12 + rng() * 6); }
    for (k = 0; k < 3; k++) {
      var minPockets = [9, 8, 7][k], tries = 0;
      for (n = 0; n < minPockets; n++) pocket(k);
      while (cnt[k] < need[k] * 1.5 + 4 && tries++ < 900) pocket(k);
    }
    for (i = 0; i < grid.length; i++) { grid0[i] = grid[i]; hp[i] = 1; }
  }
  function oreCount() {
    var c = [0, 0, 0, 0], i, m;
    for (i = 0; i < grid.length; i++) { m = grid[i]; if (m >= M.ORE_A && m <= M.CORE) c[m - M.ORE_A]++; }
    return c;
  }

  // Dug-out cells as a bitmap (one bit per cell, base64), relative to the freshly generated planet.
  function packDug() {
    var bytes = new Uint8Array(Math.ceil(grid.length / 8)), i, s = '', any = false;
    for (i = 0; i < grid.length; i++) if (grid0[i] !== M.EMPTY && grid[i] === M.EMPTY) { bytes[i >> 3] |= 1 << (i & 7); any = true; }
    if (!any) return '';
    for (i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    try { return window.btoa(s); } catch (e) { return ''; }
  }
  function unpackDug(str) {
    if (!str) return false;
    var s, i;
    try { s = window.atob(str); } catch (e) { return false; }
    if (s.length !== Math.ceil(grid.length / 8)) return false;
    for (i = 0; i < grid.length; i++) {
      if ((s.charCodeAt(i >> 3) >> (i & 7)) & 1) { if (HARD[grid[i]] > 0) grid[i] = M.EMPTY; }
    }
    return true;
  }

  /* ================= Layout ================= */
  var W = 0, H = 0, DPR = 1, u = 1, q = 1, cx0 = 0, cy0 = 0;
  var cam = { x: 0, y: -520, ang: 0, scale: 1 };
  function resize() {
    var w = Math.max(1, window.innerWidth || document.documentElement.clientWidth || 1);
    var h = Math.max(1, window.innerHeight || document.documentElement.clientHeight || 1);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w === W && h === H && dpr === DPR) return;
    W = w; H = h; DPR = dpr;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    u = Math.min(W / 400, H / 680);
    q = Math.max(u, Math.min(0.9, H / 420, W / 300));
    cx0 = W / 2; cy0 = H * 0.5;
    cam.scale = Math.max(Math.min(W, H) / 300, Math.max(W, H) / 900);    // short side shows 300 world units
  }

  /* ================= Game state ================= */
  var state = 'boot';            // boot | play | faint | launch
  var panel = '';                // '' | build
  var paused = false;
  var tGlobal = 0, lastT = 0, rafId = 0, frameNo = 0;
  var player = { x: 0, y: -532, vx: 0, vy: 0, face: 1, o2: 25, hp: 100, calmT: 0, bag: [], soil: 0, digging: false, ground: false, dirx: 0, diry: 1, moved: 0, hurtT: 0, walk: 0 };
  var hurtFlash = 0;
  var frac = [0, 0, 0, 0];       // part-units of ore sucked up so far
  var tethers = [], lostPack = null, clouds = [], parts = [], pops = [], btns = [];
  var stateT = 0, msg = '', msgT = 0, banner = null, flash = 0, shake = 0;
  var dirty = false, saveT = 0, beepT = 0, hintT = 0, hints = [], postPulse = 0;
  var adBusy = false, adGuard = 0, adSettle = null, supplyT = 150, supplyOn = 0;
  var stick = { on: false, pid: null, x0: 0, y0: 0, dx: 0, dy: 0 };
  var keys = {}, botStick = null;

  function say(text) { msg = text; msgT = 1.6; }
  function baseX() { return 0; }
  function baseY() { return -planetR; }
  function nearBase(r) { var dx = player.x - baseX(), dy = player.y - (baseY() - 12); return dx * dx + dy * dy < r * r; }

  function enterPlanet(fromSave) {
    var i;
    genPlanet(pi(), save.gal);
    tethers = []; lostPack = null; clouds = []; parts = []; pops = []; flyers = [];
    player.bag = []; player.soil = 0; frac = [0, 0, 0, 0];
    if (fromSave) {
      unpackDug(save.dug);
      for (i = 0; i < save.tp.length; i++) tethers.push({ x: save.tp[i][0], y: save.tp[i][1], on: false });
      if (save.lp) lostPack = { x: save.lp[0], y: save.lp[1], items: save.lp[2].slice() };
      player.bag = save.bg.slice(0, bagCap());
      player.soil = save.soil;
    } else {
      save.dug = ''; save.tp = []; save.lp = null; save.bg = []; save.soil = 0;
    }
    player.x = 0; player.y = -planetR - PR - 1; player.vx = player.vy = 0; player.o2 = tankMax(); player.hurtT = 0; player.hp = HP_MAX; player.calmT = 0;
    cam.x = player.x; cam.y = player.y; cam.ang = 0;
    relink(); dirtyAll(); hintT = 0; hints = [];
    clearInput();
  }
  function snapshot() {
    var i;
    save.dug = packDug();
    save.tp = [];
    for (i = 0; i < tethers.length; i++) save.tp.push([Math.round(tethers[i].x), Math.round(tethers[i].y)]);
    save.lp = lostPack && lostPack.items.length ? [Math.round(lostPack.x), Math.round(lostPack.y), lostPack.items.slice()] : null;
    save.bg = player.bag.slice();
    save.soil = Math.floor(player.soil);
  }
  function saveNow() { snapshot(); dirty = false; saveT = 0; persist(); }

  /* ================= Particles ================= */
  function spark(x, y, n, color, sp) {
    for (var i = 0; i < n && parts.length < 160; i++) {
      var a = Math.random() * TAU, v = (sp || 60) * (0.4 + Math.random());
      parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 2 + Math.random() * 2.5, life: 0.35 + Math.random() * 0.3, color: color, home: false });
    }
  }
  function suck(x, y, color) {               // a crumb that flies into the nozzle
    if (parts.length < 160) parts.push({ x: x + (Math.random() - 0.5) * 6, y: y + (Math.random() - 0.5) * 6, vx: 0, vy: 0, r: 2.2 + Math.random() * 2, life: 0.5, color: color, home: true });
  }
  function addPop(x, y, text, color) { if (pops.length < 14) pops.push({ x: x, y: y, text: text, life: 1, color: color }); }
  // Ore that flies on screen: from where it was dug into its place in the backpack (k 0), and from the
  // backpack into the base when unloading (k 1). Only a picture: the bag and the store change at once,
  // the HUD just shows the counts the flying pieces have not reached yet.
  var flyers = [], bagBounce = 0, basePulse = 0, stFlash = [0, 0, 0, 0], hudL = { x: 10, y: 60, ps: 13, per: 8 };
  function flyIn(t, x, y) {
    var sp = toScreen(x, y);
    if (flyers.length < 40) flyers.push({ k: 0, t: t, x0: sp[0], y0: sp[1], slot: player.bag.length - 1, age: 0, dur: 0.5, delay: 0 });
  }
  function flyOut() {
    var i, n = player.bag.length;
    for (i = flyers.length - 1; i >= 0; i--) if (flyers[i].k === 0) flyers.splice(i, 1);
    for (i = 0; i < n && flyers.length < 60; i++) flyers.push({ k: 1, t: player.bag[i], slot: i, age: 0, dur: 0.55, delay: i * Math.min(0.08, 0.9 / n) });
  }
  function flying(k, t) { var n = 0; for (var i = 0; i < flyers.length; i++) if (flyers[i].k === k && (t == null || flyers[i].t === t)) n++; return n; }
  function tickFlyers(dt) {
    bagBounce = Math.max(0, bagBounce - dt * 4); basePulse = Math.max(0, basePulse - dt * 3);
    for (var k = 0; k < 4; k++) stFlash[k] = Math.max(0, stFlash[k] - dt * 2.5);
    for (var i = flyers.length - 1; i >= 0; i--) {
      var f = flyers[i]; f.age += dt;
      if (f.age >= f.delay + f.dur) {
        if (f.k === 0) bagBounce = 1; else { basePulse = 1; stFlash[f.t] = 1; }
        flyers.splice(i, 1);
      }
    }
  }
  function hudSlot(i) { var b = hudL; return [b.x + (i % b.per) * b.ps + b.ps / 2, b.y + Math.floor(i / b.per) * b.ps + b.ps / 2]; }

  /* ================= Digging ================= */
  function matColor(m) {
    var p = P();
    if (m === M.CRUST) return p.crust; if (m === M.MANTLE) return p.mantle; if (m === M.DEEP) return p.deep;
    if (m >= M.ORE_A && m <= M.ORE_C) return ORE[p.ores[m - M.ORE_A]].c;
    if (m === M.CORE) return p.core; if (m === M.GAS) return '#9be36a'; if (m === M.VEIN) return '#8ea0b8';
    return '#888888';
  }
  function digCell(i) {
    var m = grid[i], cx = i % GRID, cy = (i / GRID) | 0, x = cellX(cx), y = cellX(cy);
    grid[i] = M.EMPTY; hp[i] = 1;
    markDirty(cx, cy);
    dirty = true;
    suck(x, y, matColor(m));
    if (m >= M.ORE_A && m <= M.CORE) {
      var t = m - M.ORE_A;
      frac[t] += 1;
      while (frac[t] >= 1 && player.bag.length < bagCap()) { frac[t] -= 1; player.bag.push(t); sfx.pick(t); addPop(x, y, '+1', matColor(m)); flyIn(t, x, y); }
    } else {
      player.soil = Math.min(SOIL_CAP, player.soil + SOIL_PER_CELL);
      if (m === M.GAS) { clouds.push({ x: x, y: y, r: 70, life: 6 }); sfx.hiss(); }
    }
  }
  // The vacuum eats the cells in front of the astronaut. Moving sideways leaves the floor alone,
  // so walking on the surface does not cut a trench and side tunnels get a flat floor.
  function vacuum(dx, dy, dt, ux, uy) {
    var nx = player.x + dx * 10, ny = player.y + dy * 10, rad = 10.5, down = -(dx * ux + dy * uy);
    var c0 = cellOf(nx - rad), c1 = cellOf(nx + rad), r0 = cellOf(ny - rad), r1 = cellOf(ny + rad), cx, cy, any = false, blocked = false;
    var pw = vacPower() * dt;
    for (cy = r0; cy <= r1; cy++) {
      for (cx = c0; cx <= c1; cx++) {
        if (cx < 0 || cy < 0 || cx >= GRID || cy >= GRID) continue;
        var i = cy * GRID + cx, m = grid[i], h = HARD[m];
        if (!(h > 0)) continue;
        var x = cellX(cx), y = cellX(cy);
        var qx = Math.max(x - 4, Math.min(nx, x + 4)), qy = Math.max(y - 4, Math.min(ny, y + 4));
        if ((qx - nx) * (qx - nx) + (qy - ny) * (qy - ny) > rad * rad) continue;
        var rx = x - player.x, ry = y - player.y;
        if (rx * dx + ry * dy < 1) continue;                                  // behind the nozzle
        if (down < 0.3 && -(rx * ux + ry * uy) > PR + 1) continue;             // the floor under the feet
        if (m >= M.ORE_A && m <= M.CORE && player.bag.length >= bagCap()) { blocked = true; continue; }
        hp[i] -= pw / h; any = true;
        if (hp[i] <= 0) digCell(i);
        else if (Math.random() < dt * 6) suck(x, y, matColor(m));
      }
    }
    if (blocked && !any && msgT <= 0) { say(L.full); sfx.nope(); }
    return any;
  }

  /* ================= Astronaut ================= */
  function inputVec() {
    var x = 0, y = 0;
    if (botStick) { x = botStick[0]; y = botStick[1]; }
    else if (stick.on) { x = stick.dx; y = stick.dy; }
    else {
      if (keys.left) x -= 1; if (keys.right) x += 1; if (keys.up) y -= 1; if (keys.down) y += 1;
    }
    var l = Math.sqrt(x * x + y * y);
    if (l > 1) { x /= l; y /= l; }
    return [x, y];
  }
  function collide() {
    var pass, cx, cy, hit = false;
    for (pass = 0; pass < 2; pass++) {
      var c0 = cellOf(player.x - PR), c1 = cellOf(player.x + PR), r0 = cellOf(player.y - PR), r1 = cellOf(player.y + PR);
      for (cy = r0; cy <= r1; cy++) {
        for (cx = c0; cx <= c1; cx++) {
          if (cx < 0 || cy < 0 || cx >= GRID || cy >= GRID || !isSolid(grid[cy * GRID + cx])) continue;
          var x = cellX(cx), y = cellX(cy);
          var qx = Math.max(x - 4, Math.min(player.x, x + 4)), qy = Math.max(y - 4, Math.min(player.y, y + 4));
          var dx = player.x - qx, dy = player.y - qy, d2 = dx * dx + dy * dy;
          if (d2 >= PR * PR) continue;
          var d = Math.sqrt(d2), nx, ny;
          if (d > 0.01) { nx = dx / d; ny = dy / d; }
          else { nx = player.x - x; ny = player.y - y; var l = Math.sqrt(nx * nx + ny * ny) || 1; nx /= l; ny /= l; d = 0; }
          player.x += nx * (PR - d); player.y += ny * (PR - d);
          var vn = player.vx * nx + player.vy * ny;
          if (vn < 0) { player.vx -= nx * vn; player.vy -= ny * vn; }
          hit = true;
        }
      }
    }
    return hit;
  }
  function movePlayer(dt) {
    var r = Math.sqrt(player.x * player.x + player.y * player.y), ux = 0, uy = -1;
    if (r > 1) { ux = player.x / r; uy = player.y / r; }
    var inp = inputVec(), mag = Math.sqrt(inp[0] * inp[0] + inp[1] * inp[1]);
    // the stick is in screen space; the camera turns the world so that "down" is towards the planet's centre
    var ca = Math.cos(-cam.ang), sa = Math.sin(-cam.ang);
    var wx = inp[0] * ca - inp[1] * sa, wy = inp[0] * sa + inp[1] * ca;
    player.digging = false;
    if (mag > 0.15) {
      var dx = wx / mag, dy = wy / mag, sp = speed() * Math.min(1, 0.35 + mag * 0.75);
      player.dirx = dx; player.diry = dy;
      player.vx = dx * sp; player.vy = dy * sp;
      if (dx * ux + dy * uy < 0.25 && r > 40) { player.vx -= ux * 40; player.vy -= uy * 40; }   // hug the ground unless flying up
      if (Math.abs(inp[0]) > 0.2) player.face = inp[0] > 0 ? 1 : -1;
      player.digging = vacuum(dx, dy, dt, ux, uy);
      player.walk += dt * 9;
    } else {
      var vt = -player.vx * uy + player.vy * ux, vr = player.vx * ux + player.vy * uy;
      vt *= Math.max(0, 1 - 8 * dt);
      if (r > 40) vr = Math.max(-260, vr - 220 * dt); else vr *= Math.max(0, 1 - 4 * dt);
      player.vx = -uy * vt + ux * vr; player.vy = ux * vt + uy * vr;
    }
    var dist = Math.sqrt(player.vx * player.vx + player.vy * player.vy) * dt, steps = Math.max(1, Math.ceil(dist / 4)), i;
    var ox = player.x, oy = player.y;
    for (i = 0; i < steps; i++) {
      player.x += player.vx * dt / steps; player.y += player.vy * dt / steps;
      collide();
    }
    r = Math.sqrt(player.x * player.x + player.y * player.y);
    var top = planetR + 150;
    if (r > top) { player.x *= top / r; player.y *= top / r; }
    if (!(player.x === player.x) || !(player.y === player.y)) { player.x = ox; player.y = oy; player.vx = player.vy = 0; }
    player.moved += Math.sqrt((player.x - ox) * (player.x - ox) + (player.y - oy) * (player.y - oy));
    player.ground = r > 1 && solid(player.x - ux * (PR + 2.5), player.y - uy * (PR + 2.5));
    // camera: follow, and keep "up" on top; near the centre "up" is undefined, so the angle is kept
    cam.x += (player.x - cam.x) * Math.min(1, dt * 10); cam.y += (player.y - cam.y) * Math.min(1, dt * 10);
    if (r > 60) {
      var want = -Math.PI / 2 - Math.atan2(player.y, player.x), da = want - cam.ang;
      while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU;
      var maxTurn = (r > 120 ? 3.5 : 1.2) * dt;
      cam.ang += Math.max(-maxTurn, Math.min(maxTurn, da * Math.min(1, dt * 6)));
    }
  }

  /* ================= Oxygen, posts, fainting ================= */
  // Posts form a chain from the base. A post gives air only if the chain reaches the base.
  function relink() {
    var i, j, queue = [], bx = baseX(), by = baseY() - 10;
    for (i = 0; i < tethers.length; i++) {
      var t = tethers[i], dx = t.x - bx, dy = t.y - by;
      t.on = dx * dx + dy * dy < BASE_AIR * BASE_AIR; t.from = -1;
      if (t.on) queue.push(i);
    }
    while (queue.length) {
      var a = tethers[queue.shift()];
      for (j = 0; j < tethers.length; j++) {
        var b = tethers[j];
        if (b.on) continue;
        if ((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) < LINK * LINK) { b.on = true; b.from = tethers.indexOf(a); queue.push(j); }
      }
    }
  }
  function airSource() {                  // nearest thing that feeds the tank: the base or a connected post
    var best = null, bd = 1e9, i, dx = player.x - baseX(), dy = player.y - (baseY() - 10), d = dx * dx + dy * dy;
    if (d < BASE_AIR * BASE_AIR) { best = { x: baseX(), y: baseY() - 10 }; bd = d; }
    for (i = 0; i < tethers.length; i++) {
      var t = tethers[i];
      if (!t.on) continue;
      dx = player.x - t.x; dy = player.y - t.y; d = dx * dx + dy * dy;
      if (d < POST_AIR * POST_AIR && d < bd) { bd = d; best = t; }
    }
    return best;
  }
  function supplied() { return !!airSource(); }
  function inCloud() {
    for (var i = 0; i < clouds.length; i++) {
      var c = clouds[i], dx = player.x - c.x, dy = player.y - c.y;
      if (dx * dx + dy * dy < c.r * c.r) return true;
    }
    return false;
  }
  function placeTether() {
    if (state !== 'play') return false;
    if (player.soil < POST_COST || tethers.length >= MAX_POSTS) { sfx.nope(); postPulse = -1; return false; }
    for (var i = 0; i < tethers.length; i++) {
      var t = tethers[i];
      if ((t.x - player.x) * (t.x - player.x) + (t.y - player.y) * (t.y - player.y) < 30 * 30) { sfx.nope(); postPulse = -1; return false; }
    }
    player.soil -= POST_COST;
    tethers.push({ x: player.x, y: player.y, on: false, from: -1 });
    relink();
    sfx.post(); postPulse = 1; dirty = true;
    if (!(save.tut & 2)) save.tut |= 2;
    return true;
  }
  function faint() {
    if (state !== 'play') return;
    state = 'faint'; stateT = 1.2;
    if (player.bag.length) {
      if (lostPack && lostPack.items.length) lostPack.items = lostPack.items.concat(player.bag);   // one pack on the map: things add up
      else lostPack = { x: player.x, y: player.y, items: player.bag.slice() };
    }
    player.bag = [];
    clearInput(); sfx.faint();
  }
  function respawn() {
    player.x = 0; player.y = -planetR - PR - 1; player.vx = player.vy = 0; player.o2 = tankMax(); player.hp = HP_MAX; player.calmT = 0;
    cam.x = player.x; cam.y = player.y; cam.ang = 0;
    state = 'play'; flash = 0.6;
    saveNow();
  }
  function oxygen(dt) {
    var src = airSource(), cloud = inCloud();
    if (src && !cloud) player.o2 = Math.min(tankMax(), player.o2 + 8 * dt);
    else player.o2 -= dt;                                  // gas does not eat the air any more: it hurts (below)
    if (player.hurtT > 0) player.hurtT -= dt;
    if (cloud) hurt(GAS_DPS * dt);
    else {
      player.calmT += dt;
      if (nearBase(70)) player.hp = Math.min(HP_MAX, player.hp + HEAL_BASE * dt);
      else if (player.calmT > HEAL_WAIT) player.hp = Math.min(HP_MAX, player.hp + HEAL_IDLE * dt);
    }
    if (player.o2 <= 0) { player.o2 = 0; faint(); }
    else if (player.hp <= 0) { player.hp = 0; faint(); }
  }
  function hurt(n) { player.hp = Math.max(0, player.hp - n); player.calmT = 0; hurtFlash = Math.min(1, hurtFlash + (n >= 5 ? 1 : n * 0.12)); }
  function takePack() {
    if (!lostPack) return;
    var dx = player.x - lostPack.x, dy = player.y - lostPack.y;
    if (dx * dx + dy * dy > 22 * 22) return;
    var took = 0;
    while (lostPack.items.length && player.bag.length < bagCap()) { player.bag.push(lostPack.items.shift()); took++; }
    if (took) { sfx.pick(0); dirty = true; }
    if (!lostPack.items.length) lostPack = null;
  }

  /* ================= Base, upgrades, rocket ================= */
  function canPay(c) { for (var k = 0; k < 4; k++) if (save.st[k] < c[k]) return false; return true; }
  function pay(c) { for (var k = 0; k < 4; k++) save.st[k] -= c[k]; }
  function deposit() {
    if (!player.bag.length || !nearBase(70)) return false;
    for (var i = 0; i < player.bag.length; i++) save.st[player.bag[i]]++;
    flyOut();
    addPop(baseX(), baseY() - 60, '+' + player.bag.length, '#ffffff');
    player.bag = [];
    sfx.drop(); dirty = true;
    return true;
  }
  function buyUp(kind) {
    var lv = save.up[kind];
    if (lv >= upCap() || !canPay(upCost(kind, lv))) { sfx.nope(); return false; }
    pay(upCost(kind, lv)); save.up[kind]++;
    if (kind === 1) player.o2 = tankMax();
    sfx.build(); flash = 0.3; saveNow();
    return true;
  }
  function buildStage() {
    if (save.pl >= 5 || save.rk >= 3 || !canPay(rocketCost(save.rk))) { sfx.nope(); return false; }
    pay(rocketCost(save.rk)); save.rk++;
    sfx.build(); flash = 0.4; shake = 6;
    sendScore(scoreNow()); saveNow();
    return true;
  }
  function launch() {
    if (save.pl >= 5 || save.rk < 3 || state !== 'play') return false;
    panel = ''; state = 'launch'; stateT = 3.2; clearInput(); sfx.launch();
    return true;
  }
  function land() {                       // the rocket has left: next planet (the store stays behind, upgrades come along)
    save.pl++; save.rk = 0; save.st = [0, 0, 0, 0];
    enterPlanet(false);
    state = 'play'; flash = 1;
    banner = { life: 3.2 };
    supplyT = 150; supplyOn = 0;
    sendScore(scoreNow()); saveNow();
  }
  function newGalaxy() {
    if (save.pl < 5) return false;
    save.gal++; save.pl = 0; save.rk = 0; save.st = [0, 0, 0, 0]; save.up = [0, 0, 0, 0];
    enterPlanet(false);
    panel = ''; state = 'play'; flash = 1; banner = { life: 3.2 };
    sfx.build(); sendScore(scoreNow()); saveNow();
    return true;
  }
  // Ore types still missing for the next rocket stage (indices into the store).
  function neededTypes() {
    var out = [], k;
    if (save.pl >= 5 || save.rk >= 3) return out;
    var c = rocketCost(save.rk);
    for (k = 0; k < 4; k++) if (c[k] > save.st[k]) out.push(k);
    return out;
  }
  function nearestOre(type, skip) {
    var want = M.ORE_A + type, best = null, bd = 1e12, i;
    for (i = 0; i < grid.length; i++) {
      if (grid[i] !== want) continue;
      var x = cellX(i % GRID), y = cellX((i / GRID) | 0), d = (x - player.x) * (x - player.x) + (y - player.y) * (y - player.y);
      if (d < bd && !(skip && skip(x, y))) { bd = d; best = { x: x, y: y, d: Math.sqrt(d), type: type }; }
    }
    return best;
  }

  /* ================= Hazards ================= */
  function hazards(dt) {
    var i;
    for (i = clouds.length - 1; i >= 0; i--) { clouds[i].life -= dt; if (clouds[i].life <= 0) clouds.splice(i, 1); }
    if (lavaNear()) {
      if (player.hurtT <= 0) {
        var cx = cellX(cellOf(lavaHit[0])), cy = cellX(cellOf(lavaHit[1])), dx = player.x - cx, dy = player.y - cy, l = Math.sqrt(dx * dx + dy * dy) || 1;
        player.vx = dx / l * 160; player.vy = dy / l * 160; player.x += dx / l * 6; player.y += dy / l * 6;
        hurt(LAVA_HIT); player.hurtT = 0.6;
        if (player.hp <= 0) faint();
        spark(player.x, player.y, 8, '#ffb43c', 90); sfx.burn(); shake = 5;
      }
    }
  }
  var lavaHit = [0, 0];
  function lavaNear() {                    // lava is not solid: touching it with the body is enough
    var k, a;
    if (cellAt(player.x, player.y) === M.LAVA) { lavaHit[0] = player.x; lavaHit[1] = player.y; return true; }
    for (k = 0; k < 6; k++) {
      a = k * TAU / 6;
      var x = player.x + Math.cos(a) * (PR - 2), y = player.y + Math.sin(a) * (PR - 2);
      if (cellAt(x, y) === M.LAVA) { lavaHit[0] = x; lavaHit[1] = y; return true; }
    }
    return false;
  }

  /* ================= Rewarded ads (all opt-in) ================= */
  // While an ad request is open the simulation stands still (see update), so nobody runs out of air waiting for an ad.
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
  function rescueOffered() { return state === 'play' && !supplied() && player.o2 < tankMax() * 0.35; }
  function grantRescue() { player.o2 = tankMax(); flash = 0.4; sfx.build(); }     // harmless even after a respawn at the base
  function askRescue() {
    if (adBusy || !rescueOffered()) return;
    if (!rewardedAvailable()) { say(L.noad); sfx.nope(); return; }
    sfx.click();
    adFlow('oxygen-rescue', function (earned) {
      if (!earned) { say(L.noad); sfx.nope(); return; }
      grantRescue();
    });
  }
  function grantSupply() {                 // eight pieces of the ore the next rocket stage lacks most, straight into the store
    var t = 0, k, lack = -1;
    if (save.pl < 5 && save.rk < 3) {
      var c = rocketCost(save.rk);
      for (k = 0; k < 4; k++) if (c[k] - save.st[k] > lack) { lack = c[k] - save.st[k]; t = k; }
    }
    save.st[t] += 8; supplyOn = 0; supplyT = 150;
    addPop(player.x, player.y - 30, '+8', '#ffffff'); flash = 0.4; sfx.build(); dirty = true;
  }
  function askSupply() {
    if (adBusy || supplyOn <= 0 || state !== 'play' || save.pl >= 5 || save.rk >= 3) return;
    if (!rewardedAvailable()) { say(L.noad); sfx.nope(); return; }
    sfx.click();
    adFlow('supply-drop', function (earned) {
      if (!earned) { say(L.noad); sfx.nope(); return; }
      grantSupply();
    });
  }

  /* ================= Input ================= */
  function clearInput() { stick.on = false; stick.pid = null; stick.dx = stick.dy = 0; keys = {}; }
  function onDown(px, py, pid) {
    unlockAudio();
    if (!musicOn) setMusic(true);
    if (paused || adBusy || state === 'boot') return;
    for (var i = btns.length - 1; i >= 0; i--) {
      var b = btns[i];
      if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) { b.fn(); return; }
    }
    if (panel || state !== 'play' || stick.on) return;       // a second finger never steals the stick
    stick.on = true; stick.pid = pid; stick.x0 = px; stick.y0 = py; stick.dx = stick.dy = 0;
  }
  function onMove(px, py, pid) {
    if (!stick.on || stick.pid !== pid) return;
    var full = 48 * q, dx = (px - stick.x0) / full, dy = (py - stick.y0) / full, l = Math.sqrt(dx * dx + dy * dy);
    if (l > 1) { dx /= l; dy /= l; stick.x0 = px - dx * full; stick.y0 = py - dy * full; }   // the stick base follows a long drag
    stick.dx = dx; stick.dy = dy;
  }
  function onUp(px, py, pid) {
    if (stick.on && stick.pid === pid) { stick.on = false; stick.pid = null; stick.dx = stick.dy = 0; }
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
    cv.addEventListener('pointerup', function (e) { var p = evPos(e); onUp(p[0], p[1], e.pointerId); });
    cv.addEventListener('pointercancel', function (e) { var p = evPos(e); onUp(p[0], p[1], e.pointerId); });
  } else {
    cv.addEventListener('touchstart', function (e) {
      e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) { var t = e.changedTouches[i], p = evPos(t); onDown(p[0], p[1], t.identifier); }
    }, { passive: false });
    cv.addEventListener('touchmove', function (e) {
      e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) { var p = evPos(e.changedTouches[i]); onMove(p[0], p[1], e.changedTouches[i].identifier); }
    }, { passive: false });
    var touchEnd = function (e) { for (var i = 0; i < e.changedTouches.length; i++) { var p = evPos(e.changedTouches[i]); onUp(p[0], p[1], e.changedTouches[i].identifier); } };
    cv.addEventListener('touchend', touchEnd);
    cv.addEventListener('touchcancel', touchEnd);
    cv.addEventListener('mousedown', function (e) { if (e.button === 0) { var p = evPos(e); onDown(p[0], p[1], -1); } });
    window.addEventListener('mousemove', function (e) { var p = evPos(e); onMove(p[0], p[1], -1); });
    window.addEventListener('mouseup', function (e) { var p = evPos(e); onUp(p[0], p[1], -1); });
  }
  ['gesturestart', 'contextmenu', 'dblclick', 'selectstart', 'dragstart'].forEach(function (n) {
    document.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false });
  });
  window.addEventListener('blur', clearInput);
  var KEYMAP = { ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right', ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down' };
  window.addEventListener('keydown', function (e) {
    if (introOn) return;                    // keys do nothing while the intro covers the game
    var k = e.key || '', used = true;
    if (adBusy || paused || state === 'boot') return;
    if (k === 'Escape') { if (panel) closePanel(); return; }                  // never preventDefault on Esc
    unlockAudio();
    if (!musicOn) setMusic(true);
    if (KEYMAP[k]) { if (!panel) keys[KEYMAP[k]] = true; }
    else if (e.repeat) { /* held key: nothing new */ }
    else if (panel === 'build') {
      if (k >= '1' && k <= '4') buyUp(+k - 1);
      else if (k === '5' || k === 'r' || k === 'R' || k === 'Enter') rocketAction();
      else if (k === 'b' || k === 'B') closePanel();
      else used = false;
    }
    else if (k === ' ' || k === 'Spacebar' || k === 't' || k === 'T') placeTether();
    else if (k === 'b' || k === 'B' || k === 'Enter') { if (nearBase(120)) openBuild(); else used = false; }
    else used = false;
    if (used && !e.ctrlKey && !e.metaKey && !e.altKey) e.preventDefault();
  });
  window.addEventListener('keyup', function (e) { var k = e.key || ''; if (KEYMAP[k]) keys[KEYMAP[k]] = false; });
  function openBuild() { if (state !== 'play') return; sfx.click(); panel = 'build'; clearInput(); }
  function closePanel() { sfx.click(); panel = ''; }
  function rocketAction() { if (save.pl >= 5) newGalaxy(); else if (save.rk >= 3) launch(); else buildStage(); }
  function toggleMusic() { save.mus = save.mus ? 0 : 1; applyVolumes(); sfx.click(); saveNow(); }
  function toggleSfx() { save.sfx = save.sfx ? 0 : 1; applyVolumes(); sfx.click(); saveNow(); }

  /* ================= Pause / resume (driven only by the Playables SDK) ================= */
  function setPaused(p) {
    if (p === paused) return;
    paused = p;
    if (paused) {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      clearTimeout(adGuard);
      clearInput();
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
    tGlobal += dt; frameNo++;
    if (shake > 0) shake = Math.max(0, shake - dt * 30);
    if (flash > 0) flash = Math.max(0, flash - dt * 2.2);
    if (msgT > 0) msgT -= dt;
    if (postPulse > 0) postPulse = Math.max(0, postPulse - dt * 5); else if (postPulse < 0) postPulse = Math.min(0, postPulse + dt * 5);
    if (banner) { banner.life -= dt; if (banner.life <= 0) banner = null; }
    tickFlyers(dt);
    if (hurtFlash > 0) hurtFlash = Math.max(0, hurtFlash - dt * 2.5);
    var i, p;
    if (!adBusy) {                         // the world stands still while an ad request is open
      if (state === 'play') {
        if (!panel) movePlayer(dt); else player.digging = false;
        oxygen(dt);
        if (state === 'play') {
          hazards(dt); if (state === 'play') takePack();      // fainting in lava drops the pack: do not pick it up in the same frame
          if (nearBase(70)) deposit();
          if (save.pl < 5 && save.rk < 3) {
            if (supplyOn > 0) { supplyOn -= dt; if (supplyOn <= 0) supplyT = 150; }
            else { supplyT -= dt; if (supplyT <= 0) supplyOn = 25; }
          } else if (supplyOn > 0) { supplyOn = 0; supplyT = 150; }          // nothing left to supply: withdraw the offer
          hintT -= dt;
          if (hintT <= 0) {
            hintT = 0.5; hints = [];
            var need = neededTypes();
            for (i = 0; i < need.length; i++) { var o = nearestOre(need[i]); if (o && o.d < 520) hints.push(o); }
            hints.sort(function (a, b) { return a.d - b.d; });
            hints.length = Math.min(2, hints.length);
          }
          if (!supplied() && player.o2 < tankMax() * 0.35) { beepT -= dt; if (beepT <= 0) { beepT = 0.8; sfx.beep(); } }
          saveT += dt;
          if ((dirty && saveT > 15) || saveT > 60) saveNow();
        }
      } else if (state === 'faint') {
        stateT -= dt; if (stateT <= 0) respawn();
      } else if (state === 'launch') {
        stateT -= dt; if (stateT <= 0) land();
      }
    }
    for (i = parts.length - 1; i >= 0; i--) {
      p = parts[i];
      if (p.home) {
        var dx = player.x - p.x, dy = player.y - p.y, d = Math.sqrt(dx * dx + dy * dy) || 1, sp = 260;
        if (d < 8) { parts.splice(i, 1); continue; }
        p.x += dx / d * sp * dt; p.y += dy / d * sp * dt;
      } else { p.x += p.vx * dt; p.y += p.vy * dt; }
      p.life -= dt;
      if (p.life <= 0) parts.splice(i, 1);
    }
    for (i = pops.length - 1; i >= 0; i--) { pops[i].life -= dt; if (pops[i].life <= 0) pops.splice(i, 1); }
    vacSound(player.digging && state === 'play' && !adBusy);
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
  // Ore icon: every ore has its own colour and its own shape. type 0..7 = ore, 8 = core material.
  function drawOre(type, x, y, s, color) {
    var o = ORE[type], c = color || o.c, k;
    ctx.save(); ctx.translate(x, y); ctx.scale(s / 10, s / 10);
    ctx.lineJoin = 'round'; ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.fillStyle = c;
    ctx.beginPath();
    if (o.s === 0) ctx.arc(0, 0, 8.5, 0, TAU);
    else if (o.s === 1) { ctx.moveTo(0, -10); ctx.lineTo(8.5, 0); ctx.lineTo(0, 10); ctx.lineTo(-8.5, 0); }
    else if (o.s === 2) { ctx.moveTo(0, -10); ctx.lineTo(9.5, 8); ctx.lineTo(-9.5, 8); }
    else if (o.s === 3) for (k = 0; k < 6; k++) ctx.lineTo(Math.cos(k * TAU / 6) * 9.5, Math.sin(k * TAU / 6) * 9.5);
    else if (o.s === 4) ctx.rect(-7.5, -7.5, 15, 15);
    else if (o.s === 5) { ctx.moveTo(0, -11); ctx.lineTo(6.5, -4); ctx.lineTo(6.5, 6); ctx.lineTo(0, 11); ctx.lineTo(-6.5, 6); ctx.lineTo(-6.5, -4); }
    else if (o.s === 6) { ctx.moveTo(0, -11); ctx.quadraticCurveTo(10, 2, 0, 9.5); ctx.quadraticCurveTo(-10, 2, 0, -11); }
    else if (o.s === 7) for (k = 0; k < 8; k++) { var rad = k % 2 ? 4.5 : 10.5; ctx.lineTo(Math.cos(k * TAU / 8 - Math.PI / 2) * rad, Math.sin(k * TAU / 8 - Math.PI / 2) * rad); }
    else { ctx.arc(0, 0, 8, 0, TAU); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; circ(-2.6, -3, 2.3); ctx.fill();
    if (o.s === 8) { ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1.6; circ(0, 0, 11.5); ctx.stroke(); }
    ctx.restore();
  }
  function storeOre(k) { return k < 3 ? P().ores[k] : 8; }
  function storeColor(k) { return k < 3 ? null : P().core; }
  function drawAdBadge(x, y, s) {                 // marks everything that starts a rewarded ad
    ctx.fillStyle = '#ffffff'; rr(x, y, 38 * s, 28 * s, 7 * s); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * s; ctx.stroke();
    ctx.fillStyle = '#e2483c';
    ctx.beginPath(); ctx.moveTo(x + 14 * s, y + 7 * s); ctx.lineTo(x + 27 * s, y + 14 * s); ctx.lineTo(x + 14 * s, y + 21 * s); ctx.closePath(); ctx.fill();
  }

  /* ================= Terrain (cached in tiles of 16 x 16 cells) ================= */
  var CH = 16, CHN = GRID / CH, PXU = 1.6, CPAD = 1.5, CPX = Math.ceil((CH * CELL + CPAD * 2) * PXU);
  var chunks = {}, chunkCount = 0;
  function dirtyAll() { for (var k in chunks) chunks[k].dirty = true; }
  function markDirty(cx, cy) {
    var a0 = Math.floor((cx - 1) / CH), a1 = Math.floor((cx + 1) / CH), b0 = Math.floor((cy - 1) / CH), b1 = Math.floor((cy + 1) / CH), a, b;
    for (b = b0; b <= b1; b++) for (a = a0; a <= a1; a++) { var c = chunks[b * CHN + a]; if (c) c.dirty = true; }
  }
  function rockAt(x, y) {                  // the layer an embedded ore or gas pocket sits in
    var f = Math.sqrt(x * x + y * y) / planetR;
    return f > 0.72 ? M.CRUST : (f > 0.42 ? M.MANTLE : M.DEEP);
  }
  function renderChunk(ci, cj, c) {
    var g = c.cv.getContext('2d'), p = P(), cx, cy, x, y, m, i, key, col;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CPX, CPX);
    g.setTransform(PXU, 0, 0, PXU, CPAD * PXU, CPAD * PXU);
    var x0 = ci * CH, y0 = cj * CH, list = [], buckets = {};
    for (cy = y0 - 1; cy <= y0 + CH; cy++) {
      for (cx = x0 - 1; cx <= x0 + CH; cx++) {
        if (cx < 0 || cy < 0 || cx >= GRID || cy >= GRID) continue;
        m = grid[cy * GRID + cx];
        if (m === M.EMPTY) continue;
        list.push(cx, cy, m);
      }
    }
    g.fillStyle = INK; g.beginPath();                        // pass 1: the dark outline
    for (i = 0; i < list.length; i += 3) {
      x = (list[i] - x0) * CELL + 4; y = (list[i + 1] - y0) * CELL + 4;
      g.moveTo(x + 7.5, y); g.arc(x, y, 7.5, 0, TAU);
    }
    g.fill();
    for (i = 0; i < list.length; i += 3) {                   // pass 2: the rock itself, grouped by colour
      cx = list[i]; cy = list[i + 1]; m = list[i + 2];
      var wx = cellX(cx), wy = cellX(cy), base = m;
      if (m >= M.ORE_A && m <= M.ORE_C || m === M.GAS) base = rockAt(wx, wy);
      if (base === M.CRUST) col = (wx * wx + wy * wy > (planetR - 13) * (planetR - 13)) ? p.top : p.crust;
      else if (base === M.MANTLE) col = p.mantle;
      else if (base === M.DEEP) col = p.deep;
      else if (base === M.BED) col = '#7c879c';
      else if (base === M.CORE) col = p.core;
      else if (base === M.LAVA) col = '#ff6a1c';
      else col = '#4a5670';
      key = col + ((((cx * 73856093) ^ (cy * 19349663)) >>> 0) % 6 === 0 ? '+' : '');
      (buckets[key] || (buckets[key] = [])).push((cx - x0) * CELL + 4, (cy - y0) * CELL + 4);
    }
    for (key in buckets) {
      var plus = key.charAt(key.length - 1) === '+', hex = plus ? key.slice(0, -1) : key, arr = buckets[key];
      g.fillStyle = plus ? shade(hex, 0.09) : hex; g.beginPath();
      for (i = 0; i < arr.length; i += 2) { g.moveTo(arr[i] + 6.1, arr[i + 1]); g.arc(arr[i], arr[i + 1], 6.1, 0, TAU); }
      g.fill();
    }
    for (i = 0; i < list.length; i += 3) {                   // pass 3: what is inside the rock
      m = list[i + 2]; x = (list[i] - x0) * CELL + 4; y = (list[i + 1] - y0) * CELL + 4;
      var h = (((list[i] * 83492791) ^ (list[i + 1] * 2971215073)) >>> 0) % 7;
      if (m >= M.ORE_A && m <= M.ORE_C) {
        var o = ORE[p.ores[m - M.ORE_A]];
        g.fillStyle = o.d; g.beginPath(); g.arc(x, y, 4.3, 0, TAU); g.fill();
        g.fillStyle = o.c; g.beginPath(); g.arc(x, y - 0.4, 3.3, 0, TAU); g.fill();
        g.fillStyle = 'rgba(255,255,255,0.75)'; g.beginPath(); g.arc(x - 1.1, y - 1.5, 1.1, 0, TAU); g.fill();
      } else if (m === M.CORE) {
        g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.arc(x + (h - 3) * 0.5, y, 2.2, 0, TAU); g.fill();
      } else if (m === M.LAVA) {
        g.fillStyle = '#ffd23c'; g.beginPath(); g.arc(x + (h - 3) * 0.4, y + (h % 3 - 1), 2.8, 0, TAU); g.fill();
      } else if (m === M.GAS) {
        g.fillStyle = '#9be36a'; g.beginPath(); g.arc(x - 2, y + 1, 1.6, 0, TAU); g.arc(x + 2, y - 2, 1.2, 0, TAU); g.fill();
      } else if (m === M.VEIN) {
        g.strokeStyle = '#aebad0'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x - 3, y + 2); g.lineTo(x + 3, y - 2); g.stroke();
      } else if (m === M.BED) {
        g.fillStyle = '#56607a'; g.beginPath(); g.arc(x, y, 1.1, 0, TAU); g.fill();
      } else if (h === 0) {
        g.fillStyle = 'rgba(0,0,0,0.10)'; g.beginPath(); g.arc(x + 1, y + 1, 1.8, 0, TAU); g.fill();
      }
    }
    c.dirty = false;
  }
  function drawTerrain() {
    var s = cam.scale, viewR = Math.sqrt(W * W + H * H) / 2 / s + 8, size = CH * CELL, ci, cj, lim = planetR + 30 + size * 0.75;
    for (cj = 0; cj < CHN; cj++) {
      for (ci = 0; ci < CHN; ci++) {
        var mx = (ci + 0.5) * size - HALF, my = (cj + 0.5) * size - HALF;
        if (mx * mx + my * my > lim * lim) continue;
        var dx = mx - cam.x, dy = my - cam.y;
        if (dx * dx + dy * dy > (viewR + size * 0.72) * (viewR + size * 0.72)) continue;
        var key = cj * CHN + ci, c = chunks[key];
        if (!c) {
          c = chunks[key] = { cv: document.createElement('canvas'), dirty: true, used: 0 };
          c.cv.width = c.cv.height = CPX; chunkCount++;
        }
        if (c.dirty) renderChunk(ci, cj, c);
        c.used = frameNo;
        ctx.drawImage(c.cv, ci * size - HALF - CPAD, cj * size - HALF - CPAD, CPX / PXU, CPX / PXU);
      }
    }
    if (chunkCount > 72) {                                    // forget tiles that have not been on screen for a while
      for (var k in chunks) if (chunks[k].used < frameNo - 40) { delete chunks[k]; chunkCount--; }
    }
  }

  /* ================= World drawing ================= */
  function upright(x, y) { ctx.translate(x, y); ctx.rotate(Math.atan2(y, x) + Math.PI / 2); }
  function drawBase() {
    var by = baseY(), p = P(), blink = Math.sin(tGlobal * 4) > 0;
    // the air bubble of the base
    ctx.fillStyle = 'rgba(122,216,255,0.05)'; circ(0, by - 10, BASE_AIR); ctx.fill();
    ctx.strokeStyle = 'rgba(122,216,255,0.22)'; ctx.lineWidth = 1.5; ctx.setLineDash([6, 8]); ctx.stroke(); ctx.setLineDash([]);
    ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    // habitat
    ctx.fillStyle = '#eef2fa'; ctx.beginPath(); ctx.arc(-58, by, 25, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff8a3c'; ctx.fillRect(-83, by - 7, 50, 5); ctx.strokeRect(-83, by - 7, 50, 5);
    ctx.fillStyle = '#7ad8ff'; circ(-64, by - 13, 5.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#56607a'; rr(-48, by - 14, 9, 14, 3); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-58, by - 25); ctx.lineTo(-58, by - 42); ctx.stroke();
    ctx.fillStyle = blink ? '#ff5a5a' : '#7a2a2a'; circ(-58, by - 44, 3); ctx.fill(); ctx.stroke();
    // store: a crate that shows what has been delivered
    ctx.fillStyle = '#c9a27a'; rr(-22, by - 16, 22, 16, 3); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-22, by - 8); ctx.lineTo(0, by - 8); ctx.stroke();
    // flag with the galaxy stars
    ctx.beginPath(); ctx.moveTo(-98, by); ctx.lineTo(-98, by - 30); ctx.stroke();
    ctx.fillStyle = p.core; ctx.beginPath(); ctx.moveTo(-98, by - 30); ctx.lineTo(-82, by - 25); ctx.lineTo(-98, by - 20); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  function drawRocket() {
    var by = baseY(), x = 66, rk = save.pl >= 5 ? 3 : save.rk, lift = 0, k;
    if (state === 'launch') { var t = 3.2 - stateT; lift = t < 0.7 ? Math.sin(t * 60) * 0.8 : Math.pow(t - 0.7, 2.4) * 46; }
    ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    if (rk === 0) {                         // a marked building site
      ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.strokeRect(x - 20, by - 60, 40, 60); ctx.setLineDash([]);
      return;
    }
    ctx.fillStyle = '#8a94a8'; rr(x - 26, by - 7, 52, 7, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd23c';
    for (k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x - 22 + k * 12, by - 7); ctx.lineTo(x - 17 + k * 12, by - 7); ctx.lineTo(x - 21 + k * 12, by); ctx.lineTo(x - 26 + k * 12, by); ctx.closePath(); ctx.fill(); }
    if (rk < 2) return;
    ctx.save(); ctx.translate(x, by - 7 - lift);
    if (state === 'launch') {               // flame
      var fl = 16 + Math.random() * 14 + Math.min(30, lift * 0.2);
      ctx.fillStyle = '#ff8a3c'; ctx.beginPath(); ctx.moveTo(-9, 0); ctx.quadraticCurveTo(0, fl * 2, 9, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffe86a'; ctx.beginPath(); ctx.moveTo(-5, 0); ctx.quadraticCurveTo(0, fl, 5, 0); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = '#e2483c';              // fins
    ctx.beginPath(); ctx.moveTo(-11, -22); ctx.lineTo(-22, 0); ctx.lineTo(-11, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(11, -22); ctx.lineTo(22, 0); ctx.lineTo(11, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f4f6fb';              // hull
    ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-12, -44); ctx.quadraticCurveTo(-12, -66, 0, -78); ctx.quadraticCurveTo(12, -66, 12, -44); ctx.lineTo(12, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7ad8ff'; circ(0, -46, 6); ctx.fill(); ctx.stroke();
    if (rk >= 3) {                          // fuelled: red nose, lit engine band
      ctx.fillStyle = '#e2483c'; ctx.beginPath(); ctx.moveTo(-9.5, -60); ctx.quadraticCurveTo(-6, -72, 0, -78); ctx.quadraticCurveTo(6, -72, 9.5, -60); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = Math.sin(tGlobal * 6) > 0 ? '#8aff9a' : '#2f8a4a'; ctx.fillRect(-12, -12, 24, 5); ctx.strokeRect(-12, -12, 24, 5);
    }
    ctx.restore();
  }
  function drawPosts() {
    var i, t, bx = baseX(), by = baseY() - 10;
    ctx.lineCap = 'round';
    for (i = 0; i < tethers.length; i++) {                  // the glowing line of the chain
      t = tethers[i];
      if (!t.on) continue;
      var fx = t.from >= 0 && tethers[t.from] ? tethers[t.from].x : bx, fy = t.from >= 0 && tethers[t.from] ? tethers[t.from].y : by;
      ctx.strokeStyle = 'rgba(122,216,255,0.28)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(t.x, t.y); ctx.stroke();
      ctx.strokeStyle = '#c8f2ff'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(t.x, t.y); ctx.stroke();
    }
    var src = state === 'play' ? airSource() : null;
    if (src) {                              // the hose to the astronaut
      ctx.strokeStyle = 'rgba(200,242,255,0.75)'; ctx.lineWidth = 1.3; ctx.setLineDash([4, 5]); ctx.lineDashOffset = -tGlobal * 20;
      ctx.beginPath(); ctx.moveTo(src.x, src.y); ctx.lineTo(player.x, player.y); ctx.stroke(); ctx.setLineDash([]);
    }
    for (i = 0; i < tethers.length; i++) {
      t = tethers[i];
      if (t.on) { ctx.strokeStyle = 'rgba(122,216,255,0.16)'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 9]); circ(t.x, t.y, POST_AIR); ctx.stroke(); ctx.setLineDash([]); }
      ctx.save(); upright(t.x, t.y);
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.fillStyle = '#8a94a8';
      ctx.beginPath(); ctx.moveTo(0, 7); ctx.lineTo(0, -5); ctx.stroke();
      ctx.fillStyle = t.on ? 'rgba(122,216,255,0.3)' : 'rgba(0,0,0,0)'; circ(0, -8, 8 + Math.sin(tGlobal * 3 + i) * 1.2); ctx.fill();
      ctx.fillStyle = t.on ? '#7ad8ff' : '#5a6070'; circ(0, -8, 4.2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    ctx.lineCap = 'butt';
  }
  function drawAstronaut() {
    var inp = inputVec(), active = Math.sqrt(inp[0] * inp[0] + inp[1] * inp[1]) > 0.15 && state === 'play' && !panel;
    ctx.save(); ctx.translate(player.x, player.y); ctx.rotate(-cam.ang);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    var f = player.face, bob = player.ground && active ? Math.sin(player.walk) * 1.2 : 0;
    if (player.hurtT > 0 && Math.sin(tGlobal * 40) > 0) ctx.globalAlpha = 0.45;
    if (state === 'faint') ctx.rotate((1.2 - stateT) * 1.2);
    if (!player.ground && state === 'play') {               // jet puff
      ctx.fillStyle = '#ffb43c'; ctx.beginPath(); ctx.moveTo(-f * 8 - 3, 4); ctx.quadraticCurveTo(-f * 8, 12 + Math.random() * 6, -f * 8 + 3, 4); ctx.closePath(); ctx.fill();
    }
    var bk = Math.min(1, player.bag.length / bagCap()), bw2 = 7 + bk * 3, bh2 = 11 + bk * 4, bxx = -f * (10 + bk * 1.5) - bw2 / 2;   // backpack, bulging as it fills
    ctx.fillStyle = bk >= 1 ? '#ffb43c' : '#8a94a8'; rr(bxx, -6 - bk * 4, bw2, bh2, 2.5); ctx.fill(); ctx.stroke();
    for (var bi = 0; bi < Math.min(3, player.bag.length); bi++) {
      ctx.fillStyle = storeColor(player.bag[player.bag.length - 1 - bi]) || ORE[storeOre(player.bag[player.bag.length - 1 - bi])].c;
      circ(bxx + bw2 * (0.25 + bi * 0.25), -7 - bk * 4, 1.8); ctx.fill(); ctx.lineWidth = 1; ctx.stroke(); ctx.lineWidth = 1.8;
    }
    ctx.fillStyle = '#56607a';                                                                              // legs
    rr(-5, 3 + bob, 4.2, 6, 1.8); ctx.fill(); ctx.stroke(); rr(1, 3 - bob, 4.2, 6, 1.8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff8a3c'; rr(-6, -6, 12, 11, 4); ctx.fill(); ctx.stroke();                            // suit
    ctx.fillStyle = '#ffffff'; circ(0, -11, 7.2); ctx.fill(); ctx.stroke();                                // helmet
    ctx.fillStyle = '#2b3a67'; ctx.beginPath(); ctx.ellipse(f * 1.8, -11, 4.6, 3.8, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.7)'; circ(f * 3, -12.5, 1.2); ctx.fill();
    if (active) {                           // the vacuum nozzle points where the astronaut is heading
      var a = Math.atan2(inp[1], inp[0]);
      ctx.save(); ctx.translate(0, -2); ctx.rotate(a);
      ctx.strokeStyle = INK; ctx.lineWidth = 4.4; ctx.beginPath(); ctx.moveTo(3, 0); ctx.lineTo(11, 0); ctx.stroke();
      ctx.strokeStyle = '#c8ccd6'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(3, 0); ctx.lineTo(11, 0); ctx.stroke();
      ctx.fillStyle = '#ffd23c'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(10, -2.2); ctx.lineTo(16, -5.5); ctx.lineTo(16, 5.5); ctx.lineTo(10, 2.2); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (player.digging) {
        ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.2;
        for (var k = 0; k < 3; k++) { var ph = (tGlobal * 3 + k / 3) % 1; ctx.beginPath(); ctx.arc(17 + (1 - ph) * 9, 0, 3 + (1 - ph) * 5, -0.9, 0.9); ctx.stroke(); }
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  function drawWorld() {
    var p = P(), i, s = cam.scale;
    ctx.fillStyle = '#0e0b1e'; ctx.fillRect(0, 0, W, H);
    // stars turn with the camera
    ctx.save(); ctx.translate(cx0, cy0); ctx.rotate(cam.ang);
    var span = Math.max(W, H) * 0.9;
    for (i = 0; i < 70; i++) {
      var sx = (rnd(i, 1) * 2 - 1) * span, sy = (rnd(i, 2) * 2 - 1) * span, tw = 0.5 + 0.5 * Math.sin(tGlobal * (1 + rnd(i, 3) * 2) + i);
      ctx.fillStyle = 'rgba(255,255,255,' + (0.25 + 0.6 * tw * rnd(i, 4)).toFixed(2) + ')';
      ctx.fillRect(sx, sy, 1.5 + rnd(i, 5) * 1.8, 1.5 + rnd(i, 5) * 1.8);
    }
    ctx.restore();
    ctx.save();
    if (shake > 0.2) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    ctx.translate(cx0, cy0); ctx.scale(s, s); ctx.rotate(cam.ang); ctx.translate(-cam.x, -cam.y);
    var g = ctx.createRadialGradient(0, 0, planetR - 30, 0, 0, planetR + 120);       // atmosphere
    g.addColorStop(0, p.sky); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.5; ctx.fillStyle = g; circ(0, 0, planetR + 120); ctx.fill(); ctx.globalAlpha = 1;
    ctx.fillStyle = p.inside; circ(0, 0, planetR - 14); ctx.fill();                   // what is left where rock was dug out
    drawTerrain();
    var cg = ctx.createRadialGradient(0, 0, 4, 0, 0, coreR + 46);                      // the core glows through the rock
    cg.addColorStop(0, p.core); cg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.28 + 0.08 * Math.sin(tGlobal * 2); ctx.fillStyle = cg; circ(0, 0, coreR + 46); ctx.fill(); ctx.globalAlpha = 1;
    drawBase(); drawRocket(); drawPosts();
    for (i = 0; i < clouds.length; i++) {
      var c = clouds[i];
      ctx.globalAlpha = Math.min(0.4, c.life * 0.3); ctx.fillStyle = '#9be36a';
      circ(c.x, c.y, c.r * (0.9 + 0.06 * Math.sin(tGlobal * 5 + i))); ctx.fill();
      circ(c.x + 18, c.y - 12, c.r * 0.6); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (lostPack) {
      ctx.save(); ctx.translate(lostPack.x, lostPack.y); ctx.rotate(-cam.ang); ctx.translate(0, Math.sin(tGlobal * 4) * 2);
      ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.fillStyle = '#ff8a3c'; rr(-7, -8, 14, 16, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd23c'; rr(-4, -2, 8, 6, 2); ctx.fill(); ctx.stroke();
      txt('!', 0, -17, 12, '#ffffff', 'center', INK);
      ctx.restore();
    }
    for (i = 0; i < parts.length; i++) {
      var pt = parts[i];
      ctx.globalAlpha = Math.min(1, pt.life * 4); ctx.fillStyle = pt.color; circ(pt.x, pt.y, pt.r); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (state !== 'launch') drawAstronaut();
    for (i = 0; i < pops.length; i++) {
      var po = pops[i];
      ctx.save(); ctx.translate(po.x, po.y); ctx.rotate(-cam.ang); ctx.globalAlpha = Math.min(1, po.life * 2);
      txt(po.text, 0, -14 - (1 - po.life) * 22, 11, po.color, 'center', INK);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  function toScreen(x, y) {
    var dx = x - cam.x, dy = y - cam.y, c = Math.cos(cam.ang), s = Math.sin(cam.ang);
    return [cx0 + (dx * c - dy * s) * cam.scale, cy0 + (dx * s + dy * c) * cam.scale];
  }

  /* ================= HUD ================= */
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
  function drawPostIcon(x, y, s, on) {
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y + 12 * s); ctx.lineTo(x, y - 2 * s); ctx.stroke();
    ctx.fillStyle = on ? '#7ad8ff' : '#8a8f9c'; circ(x, y - 7 * s, 6.5 * s); ctx.fill(); ctx.stroke(); ctx.lineCap = 'butt';
  }
  function drawUpIcon(kind, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s / 20, s / 20); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    if (kind === 0) {                       // backpack
      ctx.fillStyle = '#ff8a3c'; rr(-12, -12, 24, 27, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd23c'; rr(-7, 0, 14, 9, 3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -12, 6, Math.PI, 0); ctx.stroke();
    } else if (kind === 1) {                // oxygen tank
      ctx.fillStyle = '#7ad8ff'; rr(-8, -10, 16, 26, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#c8ccd6'; rr(-4, -16, 8, 7, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.7)'; rr(-4, -5, 3.5, 12, 1.6); ctx.fill();
    } else if (kind === 2) {                // vacuum
      ctx.lineWidth = 6.5; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(-14, 10); ctx.lineTo(0, -2); ctx.stroke();
      ctx.lineWidth = 3.4; ctx.strokeStyle = '#c8ccd6'; ctx.beginPath(); ctx.moveTo(-14, 10); ctx.lineTo(0, -2); ctx.stroke();
      ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.fillStyle = '#ffd23c';
      ctx.beginPath(); ctx.moveTo(-3, -5); ctx.lineTo(7, -16); ctx.lineTo(16, -6); ctx.lineTo(4, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {                                // boots
      ctx.fillStyle = '#56607a';
      ctx.beginPath(); ctx.moveTo(-8, -14); ctx.lineTo(1, -14); ctx.lineTo(1, 2); ctx.lineTo(13, 6); ctx.lineTo(13, 13); ctx.lineTo(-8, 13); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ffd23c'; ctx.beginPath(); ctx.moveTo(-16, -4); ctx.lineTo(-11, -4); ctx.moveTo(-17, 4); ctx.lineTo(-11, 4); ctx.stroke();
    }
    ctx.restore();
  }
  function drawRocketIcon(x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s / 20, s / 20); ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    ctx.fillStyle = '#e2483c'; ctx.beginPath(); ctx.moveTo(-6, 2); ctx.lineTo(-14, 14); ctx.lineTo(-6, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, 2); ctx.lineTo(14, 14); ctx.lineTo(6, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f4f6fb'; ctx.beginPath(); ctx.moveTo(-7, 13); ctx.lineTo(-7, -4); ctx.quadraticCurveTo(-7, -13, 0, -18); ctx.quadraticCurveTo(7, -13, 7, -4); ctx.lineTo(7, 13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7ad8ff'; circ(0, -3, 3.6); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function costRow(c, x, y, size, maxW) {     // icons with "have/need"; red when the store is short
    var k, n = 0, step;
    for (k = 0; k < 4; k++) if (c[k] > 0) n++;
    step = Math.min(size * 4.4, maxW / Math.max(1, n));
    for (k = 0, n = 0; k < 4; k++) {
      if (!(c[k] > 0)) continue;
      var px = x + n * step;
      drawOre(storeOre(k), px + size * 0.6, y, size * 0.55, storeColor(k));
      txt(c[k], px + size * 1.35, y + 1, size, save.st[k] >= c[k] ? '#2f6a2a' : '#c2382c', 'left', null, step - size * 1.5);
      n++;
    }
  }
  function anyAffordable() {
    var k;
    if (save.pl >= 5) return true;
    if (save.rk >= 3 || canPay(rocketCost(save.rk))) return true;
    for (k = 0; k < 4; k++) if (save.up[k] < upCap() && canPay(upCost(k, save.up[k]))) return true;
    return false;
  }
  function edgeArrow(tx, ty, draw) {          // a marker on the screen edge that points at something off screen
    var sp = toScreen(tx, ty), m = 34 * q;
    if (sp[0] > m && sp[0] < W - m && sp[1] > m + 70 * q && sp[1] < H - m - 60 * q) return;
    var dx = sp[0] - cx0, dy = sp[1] - cy0, l = Math.sqrt(dx * dx + dy * dy) || 1, k = Math.min((W / 2 - m) / Math.abs(dx || 0.001), (H / 2 - m - 60 * q) / Math.abs(dy || 0.001));
    var x = cx0 + dx * k, y = cy0 + dy * k, a = Math.atan2(dy, dx);
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; ctx.lineJoin = 'round';
    ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(26 * q, 0); ctx.lineTo(13 * q, -9 * q); ctx.lineTo(13 * q, 9 * q); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    circ(0, 0, 15 * q); ctx.fill(); ctx.stroke();
    draw(0, 0);
    ctx.restore();
  }
  // What to do now, as one line under the top of the screen.
  function enoughWithBag() {
    if (save.pl >= 5 || save.rk >= 3) return false;
    var c = rocketCost(save.rk), have = save.st.slice(), i;
    for (i = 0; i < player.bag.length; i++) have[player.bag[i]]++;
    for (i = 0; i < 4; i++) if (have[i] < c[i]) return false;
    return true;
  }
  function objective() {
    if (state !== 'play' || panel || save.pl >= 5 || !(save.tut & 1)) return null;
    var home = nearBase(120);
    if (!supplied() && player.o2 < tankMax() * 0.35) return { k: 'air', t: L.lowo2, s: L.air, c: '#ff6a6a' };
    if (player.hp < HP_MAX * 0.35 && !home) return { k: 'home', t: L.lowhp, s: L.home, c: '#ff5a7a' };
    if (save.rk >= 3) return { k: home ? 'build' : 'home', t: L.ready, s: home ? L.tapbuild : L.home, c: '#6fdc5a' };
    if (home && anyAffordable()) return { k: 'build', t: L.tapbuild, c: '#6fdc5a' };
    if (player.bag.length >= bagCap()) return { k: 'home', t: L.full, s: L.home, c: '#ff8a3c' };
    if (!home && player.bag.length && enoughWithBag()) return { k: 'home', t: L.enough, s: L.home, c: '#ffd23c' };
    return { k: 'dig', t: L.find, c: '#7ad8ff', ores: neededTypes() };
  }
  function downArrow(x, y, s2, col) {
    var ay = y - Math.abs(Math.sin(tGlobal * 5)) * 9 * q;
    ctx.fillStyle = col || '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x, ay + 14 * s2); ctx.lineTo(x - 13 * s2, ay - 2 * s2); ctx.lineTo(x - 5 * s2, ay - 2 * s2); ctx.lineTo(x - 5 * s2, ay - 16 * s2);
    ctx.lineTo(x + 5 * s2, ay - 16 * s2); ctx.lineTo(x + 5 * s2, ay - 2 * s2); ctx.lineTo(x + 13 * s2, ay - 2 * s2); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  function drawHUD() {
    var i, k, pad = 10 * q, o2k = Math.max(0, player.o2 / tankMax()), low = o2k < 0.35 && !supplied();
    var lw = Math.min(176 * q, W * 0.47), gw = Math.min(150 * q, W * 0.41), obj = objective();
    // ---- left card: oxygen and the backpack
    var cap = bagCap(), per = cap > 12 ? Math.ceil(cap / 2) : cap, rowsB = Math.ceil(cap / per), barX = pad + 34 * q, barW = lw - 44 * q;
    var ps = Math.min(15 * q, (lw - 52 * q) / per), hr = 22 * q, lh = hr + 38 * q + rowsB * ps + 12 * q;
    ctx.fillStyle = 'rgba(10,8,24,0.62)'; rr(pad, pad, lw, lh, 14 * q); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.5 * q; ctx.stroke();
    // health
    var hpk = Math.max(0, player.hp / HP_MAX), lowHp = hpk < 0.35, hy = pad + 9 * q, hbe = 1 + hurtFlash * 0.25;
    ctx.save(); ctx.translate(pad + 18 * q, hy + 8 * q); ctx.scale(hbe, hbe);
    ctx.fillStyle = '#ff5a7a'; ctx.strokeStyle = INK; ctx.lineWidth = 2.2 * q; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(0, 7 * q); ctx.bezierCurveTo(-11 * q, -1 * q, -6 * q, -9 * q, 0, -3.5 * q); ctx.bezierCurveTo(6 * q, -9 * q, 11 * q, -1 * q, 0, 7 * q); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; rr(barX, hy, barW, 16 * q, 8 * q); ctx.fill();
    ctx.fillStyle = lowHp ? (Math.sin(tGlobal * 12) > 0 ? '#ff3a5a' : '#ff8a9a') : (hurtFlash > 0.2 ? '#ffffff' : '#ff5a7a');
    if (hpk > 0.02) { rr(barX + 2 * q, hy + 2 * q, (barW - 4 * q) * hpk, 12 * q, 6 * q); ctx.fill(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; rr(barX, hy, barW, 16 * q, 8 * q); ctx.stroke();
    if (player.hp < HP_MAX && !inCloud() && (nearBase(70) || player.calmT > HEAL_WAIT)) txt('+', barX + barW - 10 * q, hy + 8 * q, 14 * q, '#ffffff', 'center', INK);
    // oxygen
    var oy = pad + 9 * q + hr;
    drawUpIcon(1, pad + 18 * q, oy + 10 * q, 10 * q);
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; rr(barX, oy, barW, 20 * q, 10 * q); ctx.fill();
    ctx.fillStyle = low ? (Math.sin(tGlobal * 12) > 0 ? '#ff5a5a' : '#ff9a9a') : (supplied() ? '#8af0ff' : '#7ad8ff');
    if (o2k > 0.02) { rr(barX + 2 * q, oy + 2 * q, (barW - 4 * q) * o2k, 16 * q, 8 * q); ctx.fill(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; rr(barX, oy, barW, 20 * q, 10 * q); ctx.stroke();
    if (supplied()) txt('+', barX + barW - 11 * q, oy + 11 * q, 16 * q, '#ffffff', 'center', INK);
    var bagN = player.bag.length, shownN = Math.max(0, bagN - flying(0)), full = bagN >= cap, by0 = pad + 38 * q + hr;
    ctx.save(); var bsc = 1 + bagBounce * 0.25; ctx.translate(pad + 18 * q, by0 + rowsB * ps / 2); ctx.scale(bsc, bsc);
    drawUpIcon(0, 0, 0, 10 * q); ctx.restore();
    txt(shownN + '/' + cap, pad + 18 * q, by0 + rowsB * ps / 2 + 17 * q, 10 * q, full ? '#ffb43c' : '#ffffff', 'center', INK, 32 * q);
    hudL = { x: barX, y: by0, ps: ps, per: per };
    if (full) { ctx.fillStyle = 'rgba(255,138,60,' + (0.25 + 0.2 * Math.sin(tGlobal * 8)).toFixed(2) + ')'; rr(barX - 3 * q, by0 - 3 * q, per * ps + 6 * q, rowsB * ps + 6 * q, 7 * q); ctx.fill(); }
    for (i = 0; i < cap; i++) {
      var sl = hudSlot(i), outF = null;
      for (k = 0; k < flyers.length; k++) if (flyers[k].k === 1 && flyers[k].slot === i && flyers[k].age < flyers[k].delay) outF = flyers[k];
      if (outF) drawOre(storeOre(outF.t), sl[0], sl[1], ps * 0.42, storeColor(outF.t));
      else if (i < shownN) drawOre(storeOre(player.bag[i]), sl[0], sl[1], ps * 0.42, storeColor(player.bag[i]));
      else { ctx.fillStyle = 'rgba(0,0,0,0.45)'; circ(sl[0], sl[1], ps * 0.34); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1.2 * q; ctx.stroke(); }
    }
    // ---- right card: what the next rocket stage still needs
    var gh = 0;
    if (save.pl < 5) {
      var gx = W - pad - gw, c = save.rk < 3 ? rocketCost(save.rk) : null, rows = 0;
      if (c) for (k = 0; k < 4; k++) if (c[k] > 0) rows++;
      gh = 36 * q + (c ? rows * 21 * q : 24 * q);
      ctx.fillStyle = 'rgba(10,8,24,0.62)'; rr(gx, pad, gw, gh, 14 * q); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.5 * q; ctx.stroke();
      drawRocketIcon(gx + 17 * q, pad + 18 * q, 12 * q);
      for (k = 0; k < 3; k++) {                       // the three stages
        ctx.fillStyle = k < save.rk ? '#6fdc5a' : (k === save.rk ? '#ffffff' : 'rgba(255,255,255,0.25)');
        rr(gx + 34 * q + k * 17 * q, pad + 12 * q, 13 * q, 12 * q, 4 * q); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.6 * q; ctx.stroke();
      }
      if (c) {
        for (k = 0, i = 0; k < 4; k++) {
          if (!(c[k] > 0)) continue;
          var ry = pad + 42 * q + i * 21 * q, have = Math.min(c[k], save.st[k] - flying(1, k)), ok = have >= c[k], bw3 = gw - 74 * q;
          if (stFlash[k] > 0) { ctx.fillStyle = 'rgba(255,255,255,' + (0.3 * stFlash[k]).toFixed(2) + ')'; rr(gx + 4 * q, ry - 9 * q, gw - 8 * q, 18 * q, 6 * q); ctx.fill(); }
          drawOre(storeOre(k), gx + 15 * q, ry, 7.5 * q, storeColor(k));
          ctx.fillStyle = 'rgba(0,0,0,0.45)'; rr(gx + 27 * q, ry - 4 * q, bw3, 8 * q, 4 * q); ctx.fill();
          ctx.fillStyle = ok ? '#6fdc5a' : (k < 3 ? ORE[storeOre(k)].c : P().core);
          if (have > 0) { rr(gx + 27 * q, ry - 4 * q, bw3 * Math.max(0.08, have / c[k]), 8 * q, 4 * q); ctx.fill(); }
          txt(ok ? '\u2713' : have + '/' + c[k], gx + gw - 8 * q, ry + 1, 12 * q, ok ? '#8aff9a' : '#ffffff', 'right', INK, 42 * q);
          i++;
        }
      } else txt(L.launch + '!', gx + gw / 2, pad + 46 * q, 15 * q, '#8aff9a', 'center', INK, gw - 10 * q);
    }
    // ---- what to do now
    if (obj && !banner) {
      var oy = pad + Math.max(lh, gh) + 8 * q, two = !!obj.s, ow = Math.min(W - 2 * pad, 300 * q), oh = two ? 46 * q : 32 * q, ox = cx0 - ow / 2;
      var blink = obj.k === 'air' ? 0.75 + 0.25 * Math.sin(tGlobal * 10) : 1;
      ctx.globalAlpha = blink; ctx.fillStyle = 'rgba(10,8,24,0.72)'; rr(ox, oy, ow, oh, 16 * q); ctx.fill();
      ctx.strokeStyle = obj.c; ctx.lineWidth = 2.5 * q; ctx.stroke(); ctx.globalAlpha = 1;
      var tw2 = ow - 24 * q, nOre = obj.ores ? obj.ores.length : 0;
      if (nOre) {                                     // the ores the rocket waits for, after the text
        var ix = cx0 + ow / 2 - 14 * q - (nOre - 1) * 20 * q;
        txt(obj.t, (ox + 12 * q + ix - 14 * q) / 2, oy + oh / 2 + 1, 15 * q, obj.c, 'center', INK, ix - ox - 30 * q);
        for (k = 0; k < nOre; k++) drawOre(storeOre(obj.ores[k]), ix + k * 20 * q, oy + oh / 2, 7.5 * q, storeColor(obj.ores[k]));
      } else {
        txt(obj.t, cx0, oy + (two ? 15 * q : oh / 2 + 1), 15 * q, obj.c, 'center', INK, tw2);
        if (two) txt(obj.s, cx0, oy + 33 * q, 12 * q, '#ffffff', 'center', INK, tw2);
      }
      if (obj.k === 'home') {                         // the base is on screen: point at it
        var bsp = toScreen(baseX(), baseY() - 30);
        if (bsp[0] > 20 * q && bsp[0] < W - 20 * q && bsp[1] > oy + oh + 30 * q && bsp[1] < H - 70 * q) downArrow(bsp[0], bsp[1] - 26 * q, q, obj.c);
      }
    }
    if (hurtFlash > 0.02) {
      var vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
      vg.addColorStop(0, 'rgba(255,40,60,0)'); vg.addColorStop(1, 'rgba(255,40,60,' + (0.45 * hurtFlash).toFixed(3) + ')');
      ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    }
    // ---- ore in flight: into the backpack, or out of it into the base
    if (flyers.length) {
      var hb = toScreen(baseX(), baseY() - 16);
      for (i = 0; i < flyers.length; i++) {
        var fl = flyers[i], fk = (fl.age - fl.delay) / fl.dur;
        if (fk < 0) continue;
        fk = Math.min(1, fk); var e = fk * fk * (3 - 2 * fk), sx0, sy0, sx1, sy1;
        if (fl.k === 0) { var ts0 = hudSlot(Math.min(fl.slot, bagCap() - 1)); sx0 = fl.x0; sy0 = fl.y0; sx1 = ts0[0]; sy1 = ts0[1]; }
        else { var fs0 = hudSlot(fl.slot); sx0 = fs0[0]; sy0 = fs0[1]; sx1 = hb[0]; sy1 = hb[1]; }
        var mx2 = (sx0 + sx1) / 2 + (fl.k ? 40 : -30) * q, my2 = Math.min(sy0, sy1) - 60 * q;     // a curved path
        var fx = (1 - e) * (1 - e) * sx0 + 2 * (1 - e) * e * mx2 + e * e * sx1, fy = (1 - e) * (1 - e) * sy0 + 2 * (1 - e) * e * my2 + e * e * sy1;
        var fsz = hudL.ps * 0.42 * (1 + Math.sin(fk * Math.PI) * 0.7);
        ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffffff'; circ(fx, fy, fsz * 1.5); ctx.fill(); ctx.globalAlpha = 1;
        drawOre(storeOre(fl.t), fx, fy, fsz, storeColor(fl.t));
      }
    }
    // ---- unloading: a ring at the base
    if (basePulse > 0) {
      var bp = toScreen(baseX(), baseY() - 16);
      ctx.strokeStyle = 'rgba(255,255,255,' + (0.8 * basePulse).toFixed(2) + ')'; ctx.lineWidth = 3 * q;
      circ(bp[0], bp[1], (30 + (1 - basePulse) * 30) * q * Math.max(0.6, cam.scale)); ctx.stroke();
    }
    // markers on the screen edge: the way home and the ores the rocket is waiting for
    if (state === 'play') {
      edgeArrow(baseX(), baseY() - 16, function (x, y) {
        ctx.fillStyle = '#ff8a3c'; ctx.strokeStyle = INK; ctx.lineWidth = 2 * q; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(x, y - 9 * q); ctx.lineTo(x + 9 * q, y - 1 * q); ctx.lineTo(x + 6 * q, y - 1 * q); ctx.lineTo(x + 6 * q, y + 7 * q); ctx.lineTo(x - 6 * q, y + 7 * q); ctx.lineTo(x - 6 * q, y - 1 * q); ctx.lineTo(x - 9 * q, y - 1 * q); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
      for (i = 0; i < hints.length; i++) (function (h) { edgeArrow(h.x, h.y, function (x, y) { drawOre(storeOre(h.type), x, y, 8 * q, storeColor(h.type)); }); })(hints[i]);
      if (lostPack) edgeArrow(lostPack.x, lostPack.y, function (x, y) { txt('!', x, y + 1, 18 * q, '#ff8a3c', 'center', INK); });
    }
    // buttons: sound, oxygen post, build
    var ts = 44 * q, bot = H - pad;
    drawToggle(pad, bot - ts, ts, 0, save.mus, toggleMusic);
    drawToggle(pad + ts + 8 * q, bot - ts, ts, 1, save.sfx, toggleSfx);
    var ps2 = 66 * q, px = W - pad - ps2, py = bot - ps2, can = player.soil >= POST_COST, wob = 1 + postPulse * 0.08, nextK = player.soil >= SOIL_CAP ? 1 : (player.soil % POST_COST) / POST_COST;
    var teach = !(save.tut & 2) && can && !supplied() && player.o2 < tankMax() * 0.6;
    ctx.save(); ctx.translate(px + ps2 / 2, py + ps2 / 2); ctx.scale(wob * (teach ? 1 + Math.sin(tGlobal * 8) * 0.06 : 1), wob); ctx.translate(-(px + ps2 / 2), -(py + ps2 / 2));
    pill(px, py, ps2, ps2, can ? '#3f8fd6' : '#7a7f8c', INK);
    drawPostIcon(px + ps2 / 2, py + ps2 * 0.44, 1.7 * q, can);
    // soil gathered towards the next post: a bar along the bottom of the button
    var pbw = ps2 - 20 * q, pbx = px + 10 * q, pby = py + ps2 - 15 * q, pbh = 7 * q;
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; rr(pbx, pby, pbw, pbh, pbh / 2); ctx.fill();
    if (nextK > 0.02) { ctx.fillStyle = player.soil >= SOIL_CAP ? '#ffd23c' : '#ffffff'; rr(pbx, pby, Math.max(pbh, pbw * nextK), pbh, pbh / 2); ctx.fill(); }
    // how many posts can be placed: a badge on the corner
    var nPost = Math.floor(player.soil / POST_COST), brr = 13 * q, bcx = px + ps2 - 4 * q, bcy = py + 4 * q;
    ctx.fillStyle = nPost > 0 ? '#ffffff' : '#c8ccd6'; circ(bcx, bcy, brr); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * q; ctx.stroke();
    txt(nPost, bcx, bcy + 1 * q, (nPost > 9 ? 13 : 16) * q, nPost > 0 ? '#3f8fd6' : '#6a6f7c', 'center', null, brr * 1.6);
    ctx.restore();
    if (teach) {                            // first time the air runs low: point at the post button
      var ay = py - 20 * q - Math.abs(Math.sin(tGlobal * 5)) * 10 * q, ax = px + ps2 / 2;
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(ax, ay + 14 * q); ctx.lineTo(ax - 13 * q, ay - 2 * q); ctx.lineTo(ax - 5 * q, ay - 2 * q); ctx.lineTo(ax - 5 * q, ay - 16 * q); ctx.lineTo(ax + 5 * q, ay - 16 * q); ctx.lineTo(ax + 5 * q, ay - 2 * q); ctx.lineTo(ax + 13 * q, ay - 2 * q); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    addBtn(px - 4 * q, py - 4 * q, ps2 + 8 * q, ps2 + 8 * q, placeTether);
    if (rescueOffered() && rewardedAvailable()) {             // rewarded ad: emergency oxygen
      var rs = 56 * q, rx = W - pad - rs - 5 * q, ry2 = py - rs - 16 * q, pu = 1 + Math.sin(tGlobal * 9) * 0.05;
      ctx.save(); ctx.translate(rx + rs / 2, ry2 + rs / 2); ctx.scale(pu, pu); ctx.translate(-(rx + rs / 2), -(ry2 + rs / 2));
      pill(rx, ry2, rs, rs, '#ff8a3c', INK);
      txt('O₂+', rx + rs / 2, ry2 + rs * 0.4, 17 * q, '#ffffff', 'center', INK);
      drawAdBadge(rx + rs / 2 - 12 * q, ry2 + rs * 0.62, 0.62 * q);
      ctx.restore();
      addBtn(rx - 4 * q, ry2 - 4 * q, rs + 8 * q, rs + 8 * q, askRescue);
    }
    if (supplyOn > 0 && state === 'play' && rewardedAvailable()) {     // rewarded ad: supply drop
      var ss = 56 * q, sx = pad, sy2 = bot - ts - ss - 18 * q;
      if (supplyOn < 5) ctx.globalAlpha = 0.5 + 0.5 * Math.sin(tGlobal * 12);
      pill(sx, sy2, ss, ss, '#ffd86a', INK);
      ctx.fillStyle = '#c9a27a'; ctx.strokeStyle = INK; ctx.lineWidth = 2.4 * q; rr(sx + ss * 0.24, sy2 + ss * 0.16, ss * 0.52, ss * 0.36, 4 * q); ctx.fill(); ctx.stroke();
      txt('+8', sx + ss / 2, sy2 + ss * 0.34, 13 * q, '#ffffff', 'center', INK);
      drawAdBadge(sx + ss / 2 - 12 * q, sy2 + ss * 0.6, 0.62 * q);
      ctx.globalAlpha = 1;
      addBtn(sx - 4 * q, sy2 - 4 * q, ss + 8 * q, ss + 8 * q, askSupply);
    }
    if (state === 'play' && nearBase(120) && !panel) {
      var gl = pad + ts * 2 + 8 * q + 10 * q, gr = px - 10 * q, gm = (gl + gr) / 2;      // the gap between the toggles and the post button
      var bw = Math.min(170 * q, gr - gl), bh = 54 * q, bx2 = gm - bw / 2, by2 = bot - bh - 4 * q, pk = anyAffordable() ? 1 + Math.sin(tGlobal * 6) * 0.03 : 1;
      if (bw > 84 * q) {
        ctx.save(); ctx.translate(gm, by2 + bh / 2); ctx.scale(pk, pk); ctx.translate(-gm, -(by2 + bh / 2));
        pill(bx2, by2, bw, bh, anyAffordable() ? '#6fdc5a' : '#c8ccd6', INK);
        txt(L.build, gm, by2 + bh / 2 + 1, 22 * q, '#ffffff', 'center', anyAffordable() ? '#2f6a2a' : '#6a6f7c', bw - 24 * q);
        ctx.restore();
        if (obj && obj.k === 'build') downArrow(gm, by2 - 22 * q, q, '#6fdc5a');
        addBtn(bx2, by2 - 4 * q, bw, bh + 10 * q, openBuild);
      } else {                              // very narrow screen: a round button above the post button
        var s3 = 56 * q; bx2 = W - pad - s3 - 5 * q; by2 = py - s3 - 14 * q;
        pill(bx2, by2, s3, s3, anyAffordable() ? '#6fdc5a' : '#c8ccd6', INK);
        drawRocketIcon(bx2 + s3 / 2, by2 + s3 / 2, 16 * q);
        if (obj && obj.k === 'build') downArrow(bx2 + s3 / 2, by2 - 22 * q, q, '#6fdc5a');
        addBtn(bx2 - 4 * q, by2 - 4 * q, s3 + 8 * q, s3 + 8 * q, openBuild);
      }
    }
    // stick
    if (stick.on) {
      ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3 * q; circ(stick.x0, stick.y0, 48 * q); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.45)'; circ(stick.x0 + stick.dx * 48 * q, stick.y0 + stick.dy * 48 * q, 20 * q); ctx.fill();
    }
    // texts
    if (low && state === 'play' && !obj && Math.sin(tGlobal * 8) > -0.3) txt(L.lowo2, cx0, H * 0.24, 24 * q, '#ff7a7a', 'center', INK, W - 40 * q);
    if (msgT > 0) { ctx.globalAlpha = Math.min(1, msgT * 3); txt(msg, cx0, H * 0.32, 24 * q, '#ffffff', 'center', INK, W - 40 * q); ctx.globalAlpha = 1; }
    if (!(save.tut & 1) && state === 'play' && !panel) {       // first steps: drag to fly and dig
      var hk = (tGlobal * 0.6) % 1, hx = cx0 + Math.sin(hk * TAU) * 34 * q, hy = H * 0.72 + Math.sin(hk * TAU * 2) * 8 * q;
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.3); ctx.scale(q, q);
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.lineJoin = 'round';
      rr(-9, 0, 18, 40, 9); ctx.fill(); ctx.stroke(); rr(-22, 22, 44, 34, 14); ctx.fill(); ctx.stroke();
      ctx.restore();
      txt(L.drag, cx0, H * 0.72 - 46 * q, 18 * q, '#ffffff', 'center', INK, W - 30 * q);
      if (player.moved > 80) save.tut |= 1;
    }
    if (banner) {
      var a = Math.min(1, banner.life * 2, (3.2 - banner.life) * 4);
      ctx.globalAlpha = Math.max(0, a);
      txt(P().name, cx0, H * 0.36, 44 * q, '#ffffff', 'center', INK, W - 40 * q);
      txt((pi() + 1) + '/5' + (save.gal ? '   ★' + save.gal : ''), cx0, H * 0.36 + 42 * q, 22 * q, P().core, 'center', INK);
      ctx.globalAlpha = 1;
    }
    // Nothing left to explore: say so for as long as it is true, and lead to the new-galaxy button.
    if (save.pl >= 5 && state === 'play' && !panel) {
      var rw = Math.min(W - 24 * q, 300 * q), rx2 = cx0 - rw / 2, ryy = H * 0.14 + 40 * q;
      pill(rx2, ryy, rw, 42 * q, '#ffb43c', INK);
      txt('★ ' + L.done, cx0, ryy + 22 * q, 18 * q, '#ffffff', 'center', '#8a4a10', rw - 20 * q);
      addBtn(rx2, ryy - 4 * q, rw, 52 * q, function () { sfx.click(); panel = 'build'; });
    }
  }

  /* ================= Build panel ================= */
  function panelFrame(pw, ph) {
    ctx.fillStyle = 'rgba(14,11,30,0.66)'; ctx.fillRect(0, 0, W, H);
    addBtn(0, 0, W, H, function () { /* swallow taps outside the panel */ });
    var px = cx0 - pw / 2, py = H / 2 - ph / 2;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(px, py + 7 * q, pw, ph, 26 * q); ctx.fill();
    ctx.fillStyle = '#f3f1fb'; rr(px, py, pw, ph, 26 * q); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 4 * q; ctx.stroke();
    return [px, py];
  }
  function drawBuild() {
    var land = W > H * 1.15, cols = land ? 2 : 1, n = 5, rows = Math.ceil(n / cols), head = 92 * q;
    var pw = Math.min(W - 20 * q, land ? 660 * q : 350 * q), ph = Math.min(H - 20 * q, head + rows * 78 * q + 12 * q);
    var o = panelFrame(pw, ph), px = o[0], py = o[1], cs = 46 * q, i, k;
    // close
    var clx = px + pw - cs - 10 * q, cly = py + 10 * q;
    ctx.fillStyle = '#e2483c'; rr(clx, cly, cs, cs, 14 * q); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3 * q; ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5 * q; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(clx + cs * 0.32, cly + cs * 0.32); ctx.lineTo(clx + cs * 0.68, cly + cs * 0.68); ctx.moveTo(clx + cs * 0.68, cly + cs * 0.32); ctx.lineTo(clx + cs * 0.32, cly + cs * 0.68); ctx.stroke(); ctx.lineCap = 'butt';
    addBtn(clx - 5 * q, cly - 5 * q, cs + 10 * q, cs + 10 * q, closePanel);
    txt(L.build, px + 18 * q, py + 32 * q, 23 * q, '#3f8fd6', 'left', null, pw - cs - 40 * q);
    // the store
    var sw = (pw - 36 * q) / 4;
    for (k = 0; k < 4; k++) {
      drawOre(storeOre(k), px + 18 * q + k * sw + 12 * q, py + 68 * q, 10 * q, storeColor(k));
      txt(save.st[k], px + 18 * q + k * sw + 28 * q, py + 69 * q, 17 * q, INK, 'left', null, sw - 32 * q);
    }
    var cw = (pw - 20 * q) / cols, rh = (ph - head - 12 * q) / rows;
    for (i = 0; i < n; i++) {
      var x = px + 10 * q + (i % cols) * cw, y = py + head + Math.floor(i / cols) * rh, ir = Math.min(20 * q, rh * 0.28);
      var isRocket = i === 4, cost = null, can = false, label = '', big = '';
      if (!isRocket) {
        var lv = save.up[i];
        label = lv + '/' + upCap();
        if (lv < upCap()) { cost = upCost(i, lv); can = canPay(cost); }
      } else if (save.pl >= 5) { big = '★ ' + L.again; can = true; }
      else if (save.rk >= 3) { big = L.launch; can = true; }
      else { label = (save.rk + 1) + '/3'; cost = rocketCost(save.rk); can = canPay(cost); }
      ctx.fillStyle = can ? '#d9f7d2' : '#e4e1ee'; rr(x + 3 * q, y + 3 * q, cw - 6 * q, rh - 6 * q, 14 * q); ctx.fill();
      ctx.strokeStyle = can ? '#3f9a3a' : '#b9b3c4'; ctx.lineWidth = 2.5 * q; ctx.stroke();
      if (isRocket) drawRocketIcon(x + 16 * q + ir, y + rh / 2, ir); else drawUpIcon(i, x + 16 * q + ir, y + rh / 2, ir);
      var tx = x + 28 * q + ir * 2, tw = cw - (28 * q + ir * 2) - 14 * q;
      if (big) {
        pill(tx, y + rh / 2 - 22 * q, tw, 44 * q, save.pl >= 5 ? '#ffb43c' : '#6fdc5a', INK);
        txt(big, tx + tw / 2, y + rh / 2 + 1, 20 * q, '#ffffff', 'center', save.pl >= 5 ? '#8a4a10' : '#2f6a2a', tw - 20 * q);
      } else {
        txt(label, tx, y + rh * 0.32, 17 * q, INK, 'left', null, tw * 0.4);
        if (!isRocket) {                    // level dots: bought, available on this planet, locked until later planets
          for (k = 0; k < UP_MAX; k++) {
            ctx.fillStyle = k < save.up[i] ? '#3f8fd6' : (k < upCap() ? '#ffffff' : '#c9c4d6');
            circ(tx + tw * 0.44 + k * 11 * q, y + rh * 0.32, 4 * q); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 1.5 * q; ctx.stroke();
          }
        }
        if (cost) costRow(cost, tx, y + rh * 0.7, 14 * q, tw);
        else txt('MAX', tx, y + rh * 0.7, 15 * q, '#8a84a0', 'left');
      }
      (function (j) { addBtn(x, y, cw, rh, function () { if (j === 4) rocketAction(); else buyUp(j); }); })(i);
    }
  }

  function draw() {
    btns.length = 0;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    drawWorld();
    if (state !== 'boot') {
      drawHUD();
      if (panel === 'build') drawBuild();
    } else {
      txt(L.title, cx0, H * 0.45, 34 * q, '#ffffff', 'center', INK, W - 30 * q);
    }
    if (state === 'faint') { ctx.fillStyle = 'rgba(8,6,20,' + Math.min(0.9, (1.2 - stateT) * 1.1).toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); }
    if (state === 'launch' && stateT < 0.8) { ctx.fillStyle = 'rgba(255,255,255,' + Math.min(1, (0.8 - stateT) * 1.6).toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); }
    if (adBusy) {
      ctx.fillStyle = 'rgba(14,11,30,0.55)'; ctx.fillRect(0, 0, W, H);
      for (var i = 0; i < 3; i++) {
        ctx.fillStyle = '#ffffff'; ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(tGlobal * 5 - i * 0.7));
        circ(cx0 + (i - 1) * 22 * q, H / 2, 7 * q); ctx.fill();
      }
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
      var f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 520; f.Q.value = 0.9;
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
  var sfx = {
    pick: function (t) { var p = 1 + (t || 0) * 0.12; tone('sine', 620 * p, 930 * p, 0.08, 0.22); tone('triangle', 1240 * p, 1240 * p, 0.07, 0.1, 0.05); },
    drop: function () { var n = [523, 659, 784]; for (var i = 0; i < n.length; i++) tone('triangle', n[i], n[i], 0.12, 0.18, i * 0.06); },
    post: function () { tone('sine', 440, 660, 0.09, 0.24); tone('sine', 880, 880, 0.14, 0.14, 0.08); },
    beep: function () { tone('square', 880, 880, 0.08, 0.07); },
    faint: function () { tone('sine', 420, 90, 0.9, 0.26); },
    build: function () { var n = [392, 523, 659, 784, 1047]; for (var i = 0; i < n.length; i++) tone('triangle', n[i], n[i], 0.16, 0.2, i * 0.07); },
    launch: function () { noise(3, 0.4, 260, 0.6); tone('sawtooth', 60, 320, 3, 0.12); },
    hiss: function () { noise(0.7, 0.26, 3800, 0.8); },
    burn: function () { noise(0.25, 0.3, 1400, 1.2); tone('square', 180, 90, 0.2, 0.08); },
    click: function () { tone('sine', 660, 880, 0.05, 0.16); },
    nope: function () { tone('square', 160, 120, 0.12, 0.09); }
  };

  /* ---- Music: "Quiet Orbit", 16 slow bars in A minor. Soft pads, a bell with a long echo and a low pulse;
     every second time round a high arpeggio joins in, so the tune repeats exactly only after about 90 seconds. ---- */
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
  var CHORDS = [[45, 1], [41, 0], [48, 0], [43, 0], [45, 1], [41, 0], [50, 1], [52, 1], [41, 0], [43, 0], [45, 1], [45, 1], [41, 0], [43, 0], [45, 1], [45, 1]];
  var MEL = [
    76, 0, 0, 72, 0, 0, 69, 0,   0, 0, 72, 0, 77, 0, 76, 0,   79, 0, 0, 76, 0, 0, 72, 0,   0, 0, 74, 0, 0, 71, 0, 0,
    76, 0, 0, 81, 0, 0, 76, 0,   0, 0, 77, 0, 81, 0, 84, 0,   86, 0, 0, 81, 0, 0, 77, 0,   0, 0, 83, 0, 79, 0, 76, 0,
    81, 0, 0, 0, 84, 0, 0, 0,    83, 0, 0, 0, 86, 0, 0, 0,    88, 0, 0, 84, 0, 0, 81, 0,   0, 0, 0, 0, 76, 0, 0, 0,
    81, 0, 0, 0, 84, 0, 0, 0,    83, 0, 0, 0, 79, 0, 0, 0,    81, 0, 0, 76, 0, 0, 72, 0,   69, 0, 0, 0, 0, 0, 0, 0];
  var STEP_LEN = 0.36;                    // one eighth-note (about 83 bpm)
  function playStep(n, when) {
    var s = n % 8, bar = Math.floor(n / 8) % 16, second = Math.floor(n / 128) % 2 === 1;
    var ch = CHORDS[bar], root = ch[0], third = ch[1] ? 3 : 4, k, m = MEL[bar * 8 + s];
    if (m) {                               // bell
      var f = mtof(m);
      voice('sine', f, when, 0.006, 0.9, 0.17, musicBus).connect(echoBus);
      voice('sine', f * 2, when, 0.006, 0.3, 0.04, musicBus);
      voice('triangle', f * 3, when, 0.004, 0.12, 0.02, musicBus);
    }
    if (s === 0) {                         // pad: the chord swells in and fades over the bar
      var tri = [root + 12, root + 12 + third, root + 19, root + 24];
      for (k = 0; k < 4; k++) voice('triangle', mtof(tri[k]) * (k === 3 ? 1.003 : 1), when, 0.7, STEP_LEN * 7, 0.05, musicBus);
    }
    if (s === 0 || s === 4) {              // low pulse, with an overtone for small speakers
      voice('sine', mtof(root), when, 0.02, 0.9, 0.24, musicBus);
      voice('sine', mtof(root + 12), when, 0.02, 0.5, 0.09, musicBus);
    }
    if (second && s % 2 === 1) {           // second time round: high arpeggio
      var arp = [root + 36, root + 36 + third, root + 43, root + 48][(s - 1) / 2];
      voice('sine', mtof(arp), when, 0.004, 0.2, 0.035, musicBus).connect(echoBus);
    }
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
    enterPlanet(false);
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
      enterPlanet(true);
      state = 'play';
      introDone(function () { banner = { life: 3.2 }; sdkTry(function () { if (YT) YT.game.gameReady(); }); });
    });
    rafId = requestAnimationFrame(frame);
  }


  boot();
})();
