/* Pickaxe Plunge / Kilof w Dół — original dig-and-dodge arcade game.
   Plain Canvas 2D + Web Audio, no engine, no assets, no network requests. */
(function () {
  'use strict';

  var TAU = Math.PI * 2;
  var FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";
  var cv = document.getElementById('c');
  var ctx = cv.getContext('2d', { alpha: false });

  /* ================= YouTube Playables SDK adapter ================= */
  var YT = (typeof window.ytgame === 'object' && window.ytgame) ? window.ytgame : null;
  var IN_YT = !!(YT && YT.IN_PLAYABLES_ENV);
  var LS_KEY = 'pickaxe-plunge-save-v1';

  function sdkTry(fn) { try { return fn(); } catch (e) { return undefined; } }
  function logWarn() { sdkTry(function () { if (YT && YT.health && YT.health.logWarning) YT.health.logWarning(); }); }
  function logErr() { sdkTry(function () { if (YT && YT.health && YT.health.logError) YT.health.logError(); }); }
  window.addEventListener('error', logErr);
  window.addEventListener('unhandledrejection', logErr);

  /* ================= Save data ================= */
  var save = { v: 1, best: 0, gems: 0, owned: [0], skin: 0, plays: 0, total: 0, mus: 1, sfx: 1, pk: 0, pkOwn: [0], pkAds: [0, 0, 0, 0] };

  function applySave(str) {
    if (!str || typeof str !== 'string') return;
    var d;
    try { d = JSON.parse(str); } catch (e) { logWarn(); return; }
    if (!d || typeof d !== 'object') return;
    // Merge (never lose progress if cloud data arrives late).
    save.best = Math.max(save.best, d.best | 0);
    save.gems = Math.max(save.gems, d.gems | 0);
    save.plays = Math.max(save.plays, d.plays | 0);
    save.total = Math.max(save.total, d.total | 0);
    if (Array.isArray(d.owned)) {
      for (var i = 0; i < d.owned.length; i++) {
        var id = d.owned[i] | 0;
        if (id >= 0 && id < SKINS.length && save.owned.indexOf(id) < 0) save.owned.push(id);
      }
    }
    var s = d.skin | 0;
    if (save.owned.indexOf(s) >= 0) save.skin = s;
    // Pickaxe skins (unlocked by watching rewarded ads). Older saves simply have none of these fields.
    var k;
    if (Array.isArray(d.pkAds)) {
      for (k = 1; k < PICKS.length; k++) save.pkAds[k] = Math.min(PICKS[k].ads, Math.max(save.pkAds[k] | 0, d.pkAds[k] | 0));
    }
    if (Array.isArray(d.pkOwn)) {
      for (k = 0; k < d.pkOwn.length; k++) {
        var pid = d.pkOwn[k] | 0;
        if (pid > 0 && pid < PICKS.length && save.pkOwn.indexOf(pid) < 0) save.pkOwn.push(pid);
      }
    }
    for (k = 1; k < PICKS.length; k++) { if (save.pkAds[k] >= PICKS[k].ads && save.pkOwn.indexOf(k) < 0) save.pkOwn.push(k); }
    if (save.pkOwn.indexOf(d.pk | 0) >= 0) save.pk = d.pk | 0;
    if (d.mus === 0 || d.mus === 1) save.mus = d.mus;
    if (d.sfx === 0 || d.sfx === 1) save.sfx = d.sfx;
    applyVolumes();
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
  var STR = {
    en: { title: 'PICKAXE PLUNGE', hint: 'TAP LEFT OR RIGHT', best: 'BEST', record: 'NEW RECORD!', play: 'PLAY AGAIN', frenzy: 'DRILL!', resume: 'TAP TO CONTINUE', revive: 'CONTINUE', noad: 'NO AD AVAILABLE' },
    pl: { title: 'KILOF W DÓŁ', hint: 'STUKAJ W LEWO LUB W PRAWO', best: 'REKORD', record: 'NOWY REKORD!', play: 'JESZCZE RAZ', frenzy: 'WIERTŁO!', resume: 'STUKNIJ, ABY GRAĆ DALEJ', revive: 'GRAJ DALEJ', noad: 'BRAK REKLAMY' },
    es: { hint: 'TOCA IZQUIERDA O DERECHA', best: 'MEJOR', record: '¡NUEVO RÉCORD!', play: 'OTRA VEZ', frenzy: '¡TALADRO!', resume: 'TOCA PARA CONTINUAR', revive: 'CONTINUAR', noad: 'SIN ANUNCIO' },
    pt: { hint: 'TOQUE À ESQUERDA OU À DIREITA', best: 'MELHOR', record: 'NOVO RECORDE!', play: 'DE NOVO', frenzy: 'BROCA!', resume: 'TOQUE PARA CONTINUAR', revive: 'CONTINUAR', noad: 'SEM ANÚNCIO' },
    de: { hint: 'LINKS ODER RECHTS TIPPEN', best: 'BESTWERT', record: 'NEUER REKORD!', play: 'NOCHMAL', frenzy: 'BOHRER!', resume: 'TIPPEN ZUM FORTSETZEN', revive: 'WEITER', noad: 'KEINE WERBUNG' },
    fr: { hint: 'TOUCHE À GAUCHE OU À DROITE', best: 'RECORD', record: 'NOUVEAU RECORD !', play: 'REJOUER', frenzy: 'FOREUSE !', resume: 'TOUCHE POUR CONTINUER', revive: 'CONTINUER', noad: 'PAS DE PUB' },
    it: { hint: 'TOCCA A SINISTRA O A DESTRA', best: 'RECORD', record: 'NUOVO RECORD!', play: 'ANCORA', frenzy: 'TRIVELLA!', resume: 'TOCCA PER CONTINUARE', revive: 'CONTINUA', noad: 'NESSUN ANNUNCIO' },
    tr: { hint: 'SOLA VEYA SAĞA DOKUN', best: 'EN İYİ', record: 'YENİ REKOR!', play: 'TEKRAR OYNA', frenzy: 'MATKAP!', resume: 'DEVAM ETMEK İÇİN DOKUN', revive: 'DEVAM ET', noad: 'REKLAM YOK' },
    id: { hint: 'KETUK KIRI ATAU KANAN', best: 'TERBAIK', record: 'REKOR BARU!', play: 'MAIN LAGI', frenzy: 'BOR!', resume: 'KETUK UNTUK LANJUT', revive: 'LANJUT', noad: 'IKLAN TIDAK ADA' },
    ru: { hint: 'ЖМИ ВЛЕВО ИЛИ ВПРАВО', best: 'РЕКОРД', record: 'НОВЫЙ РЕКОРД!', play: 'ЕЩЁ РАЗ', frenzy: 'БУР!', resume: 'НАЖМИ, ЧТОБЫ ПРОДОЛЖИТЬ', revive: 'ПРОДОЛЖИТЬ', noad: 'НЕТ РЕКЛАМЫ' },
    ja: { hint: '左か右をタップ', best: 'ベスト', record: '新記録！', play: 'もう一度', frenzy: 'ドリル！', resume: 'タップして再開', revive: 'コンティニュー', noad: '広告なし' },
    ko: { hint: '왼쪽 또는 오른쪽을 탭', best: '최고 기록', record: '신기록!', play: '다시 하기', frenzy: '드릴!', resume: '탭하여 계속하기', revive: '이어하기', noad: '광고 없음' }
  };
  var L = STR.en;
  function setLang(code) {
    var base = String(code || 'en').toLowerCase().split(/[-_]/)[0];
    var d = STR[base] || STR.en;
    L = {};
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

  /* ================= Skins ================= */
  var SKINS = [
    { price: 0, helmet: '#ffc93c', suit: '#3f7fd6', tone: '#f2c29a', acc: 'none' },
    { price: 25, helmet: '#e2483c', suit: '#3a8f4a', tone: '#f2c29a', acc: 'beard' },
    { price: 60, helmet: '#8fd0ff', suit: '#7a5cc8', tone: '#c98a5c', acc: 'goggles' },
    { price: 120, helmet: '#6a6a78', suit: '#8a6a4a', tone: '#7a5a48', acc: 'mole' },
    { price: 200, helmet: '#c9d2dc', suit: '#98a4b2', tone: '#dfe6ee', acc: 'robot' },
    { price: 350, helmet: '#ffe27a', suit: '#e8b83c', tone: '#f2c29a', acc: 'crown' }
  ];

  // Pickaxe skins: cosmetic only, unlocked by watching the given number of rewarded ads.
  // Each one has its own head, handle, swing trail and the sparks it throws when a block breaks.
  var PICKS = [
    { ads: 0, style: 0, head: '#c2cad6', handle: '#9a6a34', glow: '', trail: '', fx: null },
    { ads: 3, style: 1, head: '#ffd23c', handle: '#5a3418', glow: 'rgba(255,210,60,0.4)', trail: 'rgba(255,226,122,0.9)', fx: { n: 5, shape: 'star', c: ['#ffe27a', '#fff6c8'], g: 0.5 } },
    { ads: 5, style: 2, head: '#ff7ab0', handle: '#3a2a44', glow: 'rgba(255,90,160,0.4)', trail: 'rgba(255,140,190,0.9)', fx: { n: 6, shape: 'shard', c: ['#ff7ab0', '#ffc2dc', '#c86aff'], g: 0.8 } },
    { ads: 10, style: 3, head: '#5ae6ff', handle: '#1e2a52', glow: 'rgba(90,230,255,0.5)', trail: 'rgba(120,240,255,0.95)', fx: { n: 8, shape: 'spark', c: ['#5ae6ff', '#ffffff'], g: 0.15 } }
  ];

  /* ================= Depth layers ================= */
  var BIOMES = [
    { bg: [52, 36, 26], dirt: [156, 104, 62], dirtD: [122, 80, 46], dirtL: [184, 130, 84], rock: [156, 156, 164], rockD: [112, 112, 124], wall: [88, 60, 42] },
    { bg: [58, 32, 28], dirt: [182, 100, 72], dirtD: [146, 74, 54], dirtL: [210, 130, 96], rock: [168, 146, 136], rockD: [124, 104, 98], wall: [98, 52, 44] },
    { bg: [26, 32, 48], dirt: [100, 116, 146], dirtD: [74, 88, 116], dirtL: [130, 146, 176], rock: [72, 80, 102], rockD: [50, 56, 76], wall: [46, 54, 76] },
    { bg: [34, 22, 50], dirt: [132, 92, 166], dirtD: [102, 68, 134], dirtL: [164, 124, 196], rock: [90, 62, 116], rockD: [64, 42, 88], wall: [60, 38, 84] },
    { bg: [40, 14, 14], dirt: [156, 74, 56], dirtD: [122, 50, 40], dirtL: [190, 102, 76], rock: [88, 54, 54], rockD: [60, 36, 38], wall: [74, 28, 26] }
  ];
  var BIOME_EVERY = 40;
  var DRILL_LEN = 4.5;
  var GAP_MAX = 3.6;            // the cave-in never lags further than this many rows behind
  var COLS = 5;
  var T_DIRT = 0, T_ROCK = 1, T_TNT = 2, T_GOLD = 3, T_DIAMOND = 4, T_DRILL = 5;
  var pal = {};
  function mixPal(a, b, k) {
    for (var key in a) {
      var va = a[key], vb = b[key];
      pal[key] = 'rgb(' + Math.round(va[0] + (vb[0] - va[0]) * k) + ',' +
        Math.round(va[1] + (vb[1] - va[1]) * k) + ',' + Math.round(va[2] + (vb[2] - va[2]) * k) + ')';
    }
  }

  /* ================= Layout ================= */
  var W = 0, H = 0, DPR = 1, u = 1, q = 1, cx = 0, TOP = 0, BW = 0, BH = 0, PW = 0, minerY = 0;
  function resize() {
    var w = Math.max(1, window.innerWidth || document.documentElement.clientWidth || 1);
    var h = Math.max(1, window.innerHeight || document.documentElement.clientHeight || 1);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w === W && h === H && dpr === DPR) return;
    W = w; H = h; DPR = dpr;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    u = Math.min(W / 400, H / 680);
    // UI unit: never shrinks below what keeps tap targets ~48px, even on short landscape screens.
    q = Math.max(u, Math.min(0.9, H / 420, W / 300));
    cx = W / 2;
    BW = 74 * u; BH = 62 * u; PW = BW * COLS;
    minerY = Math.round(H * 0.36);
    TOP = 0;
  }

  /* ================= Audio (Web Audio, synthesised) ================= */
  var AC = null, master = null, sfxBus = null, musicBus = null, noiseBuf = null;
  var audioOn = true, unlocked = false;
  var musicOn = false, nextNoteT = 0, step = 0;

  function initAudio() {
    if (AC) return;
    var A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    try {
      AC = new A();
      master = AC.createGain(); master.gain.value = audioOn ? 1 : 0; master.connect(AC.destination);
      sfxBus = AC.createGain(); sfxBus.gain.value = save.sfx ? 0.9 : 0; sfxBus.connect(master);
      musicBus = AC.createGain(); musicBus.gain.value = 0.0001; musicBus.connect(master);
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
      musicBus.gain.setTargetAtTime(musicOn && save.mus ? 0.32 : 0.0001, t, 0.06);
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
    dig: function (k) {
      var p = 1 + Math.min(k, 12) * 0.025 + (Math.random() - 0.5) * 0.08;
      noise(0.08, 0.5, 900 * p, 0.9);
      tone('triangle', 130 * p, 70 * p, 0.08, 0.22);
    },
    clang: function () { tone('square', 1250, 900, 0.06, 0.1); tone('triangle', 2100, 1700, 0.09, 0.1); noise(0.05, 0.3, 3200, 2); },
    bonk: function () { tone('square', 180, 120, 0.09, 0.12); },
    gem: function () { tone('sine', 988, 988, 0.07, 0.22); tone('sine', 1480, 1480, 0.12, 0.22, 0.07); },
    boom: function () { noise(0.55, 0.9, 180, 0.5); tone('sawtooth', 160, 35, 0.5, 0.3); noise(0.2, 0.5, 1200, 0.7); },
    die: function () { tone('sawtooth', 300, 55, 0.5, 0.22); noise(0.35, 0.8, 220, 0.6); },
    power: function () { var n = [392, 523, 659, 784, 1047]; for (var i = 0; i < n.length; i++) tone('square', n[i], n[i], 0.09, 0.13, i * 0.06); },
    record: function () { var n = [659, 784, 988, 1319]; for (var i = 0; i < n.length; i++) tone('triangle', n[i], n[i], 0.16, 0.24, 0.25 + i * 0.11); },
    click: function () { tone('sine', 660, 880, 0.05, 0.18); },
    buy: function () { tone('sine', 784, 784, 0.08, 0.22); tone('sine', 1047, 1047, 0.08, 0.22, 0.08); tone('sine', 1568, 1568, 0.16, 0.22, 0.16); },
    nope: function () { tone('square', 160, 120, 0.12, 0.12); }
  };

  // Tiny procedural music loop (A minor pentatonic), scheduled just ahead of time.
  var BASS = [55, 55, 65.4, 65.4, 49, 49, 41.2, 41.2];
  var MEL = [440, 0, 523, 0, 659, 0, 523, 440, 392, 0, 440, 0, 523, 0, 392, 0,
    330, 0, 392, 0, 440, 523, 0, 440, 392, 0, 330, 0, 294, 0, 330, 0];
  function musicTick() {
    if (!musicOn || !save.mus || held || !canPlay()) return;
    var now = AC.currentTime;
    if (nextNoteT < now - 0.2) nextNoteT = now + 0.03;
    var sd = drillT > 0 ? 0.105 : 0.135;
    while (nextNoteT < now + 0.14) {
      var dly = Math.max(0, nextNoteT - now);
      var i = step % 32;
      if (i % 4 === 0) tone('triangle', BASS[(i / 4) | 0] * 2, BASS[(i / 4) | 0] * 2, sd * 3.2, 0.5, dly, musicBus);
      if (MEL[i]) tone('square', MEL[i], MEL[i], sd * 1.6, 0.11, dly, musicBus);
      if (i % 2 === 0) noise(0.03, 0.12, 6000, 2, dly, musicBus);
      nextNoteT += sd; step++;
    }
  }
  function setMusic(on) {
    musicOn = on;
    applyVolumes();
    if (on) { step = 0; nextNoteT = 0; }
  }

  /* ================= Game state ================= */
  var state = 'boot';           // boot | ready | play | dead | over
  var shopOpen = false, shopIdx = 0, shopTab = 0, shopMsgT = 0;   // shopTab: 0 = miners, 1 = pickaxes
  var paused = false, held = false;
  var tGlobal = 0, lastT = 0, rafId = 0;

  // The mine is a brick wall: even rows hold 4 bricks (offset by half a brick, bedrock at both
  // edges), odd rows hold 5. Under every brick there are exactly two bricks: lower-left and lower-right.
  var rows = {};
  var mRow = -1, mIdx = 2;                       // miner's cell (row -1 = standing on the surface)
  var fromX = 0, fromY = -1, toX = 0, toY = -1, hopT = 1;
  var face = 1, swingT = 1, cam = -0.5;
  var front = 0;                                 // cave-in front, in rows (everything above it has collapsed)
  var score = 0, drillT = 0, lastDigAt = -9, combo = 0;
  var runGems = 0, deadT = 0, overT = 0, newBest = false, deathKind = '';
  var revived = false, adBusy = false, adFailT = 0, runCounted = false, scoreBanked = 0;
  var REVIVE_MIN_SCORE = 5, adGuard = 0, adSettle = null, runSeq = 0;
  var shake = 0, scorePop = 0, flash = 0;
  var biomeA = 0, biomeB = 0, biomeK = 1;
  var parts = [], pops = [], btns = [];

  function rowN(r) { return (r % 2 === 0) ? 4 : 5; }
  function cellXu(r, i) { return (r % 2 === 0) ? i - 1.5 : i - 2; }   // brick centre, in bricks from the shaft centre
  function sx(xu) { return cx + xu * BW; }
  function sy(rowUnits) { return minerY + (rowUnits - cam) * BH; }    // world rows -> screen y
  // Index of the brick below the miner on the given side (-1 = bedrock wall).
  function targetIdx(dir) {
    var ni = (mRow % 2 !== 0) ? (dir < 0 ? mIdx - 1 : mIdx) : (dir < 0 ? mIdx : mIdx + 1);
    return (ni < 0 || ni >= rowN(mRow + 1)) ? -1 : ni;
  }
  function getRow(r) { return rows[r] || (rows[r] = genRow(r)); }

  function genRow(r) {
    var n = rowN(r), cells = [], d = Math.min(Math.max(r, 0), 400) / 400, i;
    var pL = 0.10 + 0.13 * d, pR = 0.13 + 0.12 * d;
    for (i = 0; i < n; i++) {
      var c = { t: T_DIRT, hp: 1, dug: false, lava: false, seed: (Math.random() * 100000) | 0 };
      if (r >= 3) {
        var x = Math.random();
        if (x < pL) {
          // Hazards never sit next to each other and never on the edge bricks of a narrow row,
          // so from every position at least one of the two bricks below is safe.
          var edge = n === 4 && (i === 0 || i === 3);
          if (!edge && !(i > 0 && cells[i - 1].t === T_TNT)) {
            c.t = T_TNT;
            c.lava = r > 70 && Math.random() < Math.min(0.8, 0.3 + (r - 70) / 150);
          }
        } else if (x < pL + pR) { c.t = T_ROCK; c.hp = 3; }
        else if (x < pL + pR + 0.085) c.t = T_GOLD;
        else if (x < pL + pR + 0.097) c.t = T_DIAMOND;
        else if (r > 12 && x < pL + pR + 0.108) c.t = T_DRILL;
      }
      cells.push(c);
    }
    return cells;
  }
  function newRun() {
    rows = {};
    mRow = -1; mIdx = 2; fromX = toX = 0; fromY = toY = -1; hopT = 1;
    face = 1; swingT = 1; cam = -0.5;
    front = mRow + 0.35 - GAP_MAX;
    score = 0; drillT = 0; held = false; lastDigAt = -9; combo = 0; runGems = 0;
    deadT = 0; overT = 0; newBest = false; deathKind = '';
    revived = false; adBusy = false; adFailT = 0; runCounted = false; scoreBanked = 0;
    runSeq++; clearTimeout(adGuard);
    pops.length = 0;
    state = 'ready';
  }

  function addChips(x, y, n, color, spread) {
    for (var i = 0; i < n && parts.length < 90; i++) {
      var a = Math.random() * TAU, sp = (140 + Math.random() * 320) * u * (spread || 1);
      parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 220 * u, r: (3 + Math.random() * 4) * u, rot: a, vr: (Math.random() - 0.5) * 20, life: 0.45 + Math.random() * 0.25, max: 0.7, color: color });
    }
  }
  // The pickaxe's own sparks when a block breaks: gold stars, crystal shards or plasma sparks.
  function pickFx(x, y) {
    var pk = PICKS[save.pk], f = pk && pk.fx, i, a, sp;
    if (!f) return;
    for (i = 0; i < f.n && parts.length < 110; i++) {
      a = Math.random() * TAU; sp = (120 + Math.random() * 280) * u;
      parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 160 * u, r: (3 + Math.random() * 3) * u, rot: a, vr: (Math.random() - 0.5) * 12,
        life: 0.5 + Math.random() * 0.3, max: 0.8, color: f.c[i % f.c.length], shape: f.shape, g: f.g });
    }
  }
  function addPop(x, y, text, color) {
    if (pops.length < 12) pops.push({ x: x, y: y, text: text, life: 0.8, color: color });
  }
  function collectGem(n, x, y) {
    runGems += n; save.gems += n;
    sfx.gem();
    addPop(x, y - 20 * u, '+' + n, '#ffe27a');
  }

  function dig(dir) {
    if (state === 'ready') { state = 'play'; setMusic(true); }
    if (state !== 'play') return;
    face = dir; swingT = 0;
    var nr = mRow + 1, ni = targetIdx(dir);
    if (ni < 0) {                                   // bedrock wall
      sfx.bonk(); shake = Math.max(shake, 4 * u);
      return;
    }
    var c = getRow(nr)[ni];
    var px = sx(cellXu(nr, ni)), py = sy(nr + 0.5);
    combo = (tGlobal - lastDigAt < 0.3) ? combo + 1 : 0;
    lastDigAt = tGlobal;

    if (c.t === T_ROCK && drillT <= 0) {
      c.hp--;
      if (c.hp > 0) {                               // cracked, not broken yet
        sfx.clang(); addChips(px, py, 4, pal.rock, 0.8); shake = Math.max(shake, 3 * u);
        return;
      }
    }
    var lethal = c.t === T_TNT && drillT <= 0;
    if (c.t === T_GOLD) collectGem(1, px, py);
    else if (c.t === T_DIAMOND) collectGem(5, px, py);
    else if (c.t === T_DRILL) {
      drillT = DRILL_LEN; flash = 1; sfx.power();
      addPop(cx, sy(nr) - 60 * u, L.frenzy, '#ffd23c');
    }
    addChips(px, py, c.t === T_ROCK ? 9 : 6, c.t === T_ROCK ? pal.rock : pal.dirtL, 1);
    pickFx(px, py);
    if (drillT > 0) shake = Math.max(shake, 3 * u);
    if (save.pk > 0) addChips(px, py, 2, PICKS[save.pk].head, 1.2);

    // Move into the brick.
    var p = minerPos();
    fromX = p[0]; fromY = p[1];
    mRow = nr; mIdx = ni; toX = cellXu(nr, ni); toY = nr; hopT = 0;
    c.dug = true;
    score = mRow + 1; scorePop = 1;
    for (var r in rows) { if (+r < mRow - 12) delete rows[r]; }

    if (lethal) { die(c.lava ? 'lava' : 'boom'); return; }
    c.t = T_DIRT;
    sfx.dig(combo);
  }

  function die(kind) {
    state = 'dead'; deathKind = kind; deadT = 0; drillT = 0;
    setMusic(false);
    if (kind === 'crush') { sfx.die(); shake = 14 * u; }
    else {
      sfx.boom(); shake = 20 * u; flash = 0.8;
      var ex = sx(toX), ey = sy(toY + 0.5);
      addChips(ex, ey, 16, kind === 'lava' ? '#ff7a1a' : '#ffd23c', 1.6);
      addChips(ex, ey, 12, '#e2483c', 1.2);
    }
    if (!runCounted) { runCounted = true; save.plays++; }
    save.total += score - scoreBanked; scoreBanked = score;
    newBest = score > save.best && score > 0;
    if (newBest) { save.best = score; sfx.record(); }
    persist();
    sendScore(score);
  }

  function canRevive() {
    return state === 'over' && !revived && !adBusy && adFailT <= 0 && score >= REVIVE_MIN_SCORE && rewardedAvailable();
  }
  // One rewarded-ad request. onResult(earned) is called once, or twice when the guard gave up first
  // and the reward still arrived later (first with false, then with true).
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
  function askRevive() {
    if (!canRevive() || overT <= 0.55) return;
    sfx.click();
    var seq = runSeq;
    adFlow('revive', function (earned) {
      if (seq !== runSeq || state !== 'over') return;   // the player has already moved on
      if (earned) doRevive();
      else if (!revived) { revived = true; adFailT = 2.2; sfx.nope(); }
    });
  }
  // Pickaxe skins: every watched ad adds one step towards the skin shown in the shop.
  function askPickAd() {
    var i = shopIdx, need = PICKS[i].ads;
    if (adBusy || save.pkOwn.indexOf(i) >= 0) return;
    if (!rewardedAvailable()) { shopMsgT = 2.2; sfx.nope(); return; }
    sfx.click();
    adFlow('pickaxe-' + i, function (earned) {
      if (!earned) { shopMsgT = 2.2; sfx.nope(); return; }
      if (save.pkOwn.indexOf(i) >= 0) return;
      shopMsgT = 0;
      save.pkAds[i] = Math.min(need, (save.pkAds[i] | 0) + 1);
      if (save.pkAds[i] >= need) { save.pkOwn.push(i); save.pk = i; sfx.buy(); flash = 0.6; }
      else sfx.gem();
      persist();
    });
  }
  // The guard does not run while the game is paused (the host pauses the game while an ad is on screen).
  function armAdGuard() {
    clearTimeout(adGuard);
    if (adBusy && adSettle) adGuard = setTimeout(function () { adSettle(); }, 8000);
  }
  function doRevive() {
    revived = true;
    // Clear the way: no hazards or rocks in the next three rows, and the cave-in backs off.
    for (var r = mRow + 1; r <= mRow + 3; r++) {
      var cells = getRow(r);
      for (var i = 0; i < cells.length; i++) {
        if (cells[i].t === T_TNT || cells[i].t === T_ROCK) { cells[i].t = T_DIRT; cells[i].hp = 1; cells[i].lava = false; }
      }
    }
    front = mRow + 0.35 - GAP_MAX; drillT = 0;
    deathKind = ''; deadT = 0; overT = 0; swingT = 1; lastDigAt = -9; combo = 0;
    state = 'play';
    held = true;          // player taps to continue, so the ad never drops them straight into danger
    flash = 0.7;
    sfx.buy();
  }

  /* ================= Input ================= */
  function act(dir) {
    if (held) { held = false; lastDigAt = -9; sfx.click(); if (state === 'play' && !musicOn) setMusic(true); return; }
    if (shopOpen) return;
    if (state === 'ready' || state === 'play') dig(dir);
    else if (state === 'over' && overT > 0.55 && !adBusy && !canRevive()) { sfx.click(); newRun(); }
  }
  function onDown(px, py) {
    unlockAudio();
    if (state === 'boot' || paused || adBusy) return;
    if (held) { act(0); return; }
    for (var i = btns.length - 1; i >= 0; i--) {
      var b = btns[i];
      if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) { b.fn(); return; }
    }
    if (shopOpen) return;
    act(px < W / 2 ? -1 : 1);
  }
  function evPos(e) {
    var r = cv.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }
  if (window.PointerEvent) {
    cv.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      var p = evPos(e); onDown(p[0], p[1]);
    }, { passive: false });
  } else {
    cv.addEventListener('touchstart', function (e) {
      e.preventDefault();
      for (var i = 0; i < e.changedTouches.length; i++) { var p = evPos(e.changedTouches[i]); onDown(p[0], p[1]); }
    }, { passive: false });
    cv.addEventListener('mousedown', function (e) { if (e.button === 0) { var p = evPos(e); onDown(p[0], p[1]); } });
  }
  ['touchmove', 'touchend', 'gesturestart', 'contextmenu', 'dblclick', 'selectstart', 'dragstart'].forEach(function (n) {
    document.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false });
  });
  window.addEventListener('keydown', function (e) {
    if (introOn) return;                    // keys do nothing while the intro covers the game
    var k = e.key || '';
    if (adBusy || paused) return;
    var isGameKey = true;
    if (e.repeat) { if (/^Arrow|^ $|^Spacebar$/.test(k)) e.preventDefault(); return; }
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') { unlockAudio(); if (shopOpen) shopMove(-1); else act(-1); }
    else if (k === 'ArrowRight' || k === 'd' || k === 'D') { unlockAudio(); if (shopOpen) shopMove(1); else act(1); }
    else if (k === ' ' || k === 'Spacebar' || k === 'Enter') {
      unlockAudio();
      if (held) act(0);
      else if (shopOpen) shopAction();
      else if (state === 'over') { if (overT > 0.55 && !adBusy) { sfx.click(); newRun(); } }
    }
    else if (k === 'Escape') { if (shopOpen) closeShop(); isGameKey = false; }
    else isGameKey = false;
    if (isGameKey && !e.ctrlKey && !e.metaKey && !e.altKey) e.preventDefault();
  });

  /* ================= Shop ================= */
  function openShop(tab) {
    if ((state !== 'ready' && state !== 'over') || adBusy) return;
    sfx.click(); shopOpen = true; shopMsgT = 0;
    shopTab = tab === 1 ? 1 : 0;
    shopIdx = shopTab ? save.pk : save.skin;
  }
  function openPicks() { openShop(1); }
  function setShopTab(tab) { if (adBusy || tab === shopTab) return; sfx.click(); shopTab = tab; shopMsgT = 0; shopIdx = tab ? save.pk : save.skin; }
  function closeShop() { sfx.click(); shopOpen = false; }
  function shopMove(d) {
    var n = shopTab ? PICKS.length : SKINS.length;
    sfx.click(); shopMsgT = 0; shopIdx = (shopIdx + d + n) % n;
  }
  function shopAction() {
    if (shopTab === 1) {
      if (save.pkOwn.indexOf(shopIdx) >= 0) { save.pk = shopIdx; persist(); closeShop(); }
      else askPickAd();
      return;
    }
    var owned = save.owned.indexOf(shopIdx) >= 0;
    if (owned) { save.skin = shopIdx; persist(); closeShop(); return; }
    var price = SKINS[shopIdx].price;
    if (save.gems >= price) {
      save.gems -= price; save.owned.push(shopIdx); save.skin = shopIdx;
      sfx.buy(); persist(); flash = 0.5;
    } else { sfx.nope(); shake = 5 * u; }
  }

  /* ================= Pause / resume (driven only by the Playables SDK) ================= */
  function setPaused(p) {
    if (p === paused) return;
    paused = p;
    if (paused) {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      clearTimeout(adGuard);
      if (state === 'play') held = true;   // come back to a labelled paused state
      syncAudioState();
      persist();
    } else {
      lastT = 0;
      syncAudioState();
      armAdGuard();
      if (!rafId) rafId = requestAnimationFrame(frame);
    }
  }

  /* ================= Update ================= */
  function minerPos() {
    var k = hopT < 1 ? 1 - (1 - hopT) * (1 - hopT) : 1;
    return [fromX + (toX - fromX) * k, fromY + (toY - fromY) * k];
  }
  function update(dt) {
    tGlobal += dt;
    if (shopMsgT > 0) shopMsgT -= dt;
    if (swingT < 1) swingT = Math.min(1, swingT + dt * 9);
    if (hopT < 1) hopT = Math.min(1, hopT + dt * 11);
    if (scorePop > 0) scorePop = Math.max(0, scorePop - dt * 6);
    if (flash > 0) flash = Math.max(0, flash - dt * 2.5);
    if (shake > 0) shake = Math.max(0, shake - dt * 60 * u);

    if (state === 'play') {
      if (held) { /* frozen until the player taps */ }
      else if (drillT > 0) { drillT -= dt; }
      else {
        front += (0.9 + Math.min(score, 400) / 400 * 1.9) * dt;
        if (front >= mRow + 0.35) { front = mRow + 0.35; die('crush'); }
      }
      if (front < mRow + 0.35 - GAP_MAX) front = mRow + 0.35 - GAP_MAX;
    } else if (state === 'dead') {
      deadT += dt;
      if (deadT > 0.85) { state = 'over'; overT = 0; }
    } else if (state === 'over') {
      overT += dt;
      if (adFailT > 0) adFailT -= dt;
    }
    cam += (mRow + 0.5 - cam) * Math.min(1, dt * 12);

    var target = Math.floor(Math.max(0, score) / BIOME_EVERY) % BIOMES.length;
    if (state === 'ready') target = 0;
    if (biomeK >= 1 && target !== biomeB) { biomeA = biomeB; biomeB = target; biomeK = 0; }
    if (biomeK < 1) biomeK = Math.min(1, biomeK + dt / 1.2);

    var i, p, g = 2600 * u;
    for (i = parts.length - 1; i >= 0; i--) {
      p = parts[i];
      p.vy += g * 0.6 * dt * (p.g == null ? 1 : p.g); p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; p.life -= dt;
      if (p.life <= 0) parts.splice(i, 1);
    }
    for (i = pops.length - 1; i >= 0; i--) {
      p = pops[i]; p.y -= 70 * u * dt; p.life -= dt;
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

  function drawGem(x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#f5b82e';
    ctx.beginPath(); ctx.moveTo(-10, 2); ctx.lineTo(-6, -8); ctx.lineTo(4, -10); ctx.lineTo(11, -3); ctx.lineTo(9, 7); ctx.lineTo(0, 11); ctx.lineTo(-8, 8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#7a4a0c'; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.fillStyle = '#ffe58a';
    ctx.beginPath(); ctx.moveTo(-5, -3); ctx.lineTo(1, -7); ctx.lineTo(4, -3); ctx.lineTo(-2, 1); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  /* ================= Scene ================= */
  function drawBackground() {
    var gy = sy(0), i, x, r;
    ctx.fillStyle = pal.wall; ctx.fillRect(0, 0, W, H);
    // bedrock texture beside the shaft (moves with the camera)
    var margin = (W - PW) / 2;
    if (margin > 14 * u) {
      var rTop = Math.floor(cam - minerY / BH) - 1, rBot = Math.ceil(cam + (H - minerY) / BH) + 1;
      var per = Math.max(1, Math.round(margin / (90 * u)));
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      for (r = Math.max(0, rTop); r <= rBot; r++) {
        for (i = 0; i < per * 2; i++) {
          var sideL = i < per, k = i % per;
          var fx = (k + 0.15 + rnd(r, i) * 0.6) / per * (margin - 20 * u);
          x = sideL ? fx : W - fx - 50 * u;
          rr(x, sy(r) + rnd(r, i + 9) * BH * 0.4, (34 + rnd(r, i + 3) * 30) * u, (16 + rnd(r, i + 5) * 14) * u, 8 * u); ctx.fill();
        }
      }
    }
    if (gy > 0) {                                   // sky above the surface
      var g = ctx.createLinearGradient(0, gy - 420 * u, 0, gy);
      g.addColorStop(0, '#5cbeff'); g.addColorStop(1, '#cdeeff');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, gy);
      ctx.fillStyle = '#fff0a0'; ctx.globalAlpha = 0.3; circ(W * 0.8, gy - 196 * u, 50 * u); ctx.fill();
      ctx.globalAlpha = 1; circ(W * 0.8, gy - 196 * u, 34 * u); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      for (i = 0; i < 3; i++) {
        var s = (0.7 + i * 0.15) * u;
        x = ((rnd(i, 1) * W + tGlobal * 8 * s) % (W + 200 * u)) - 100 * u;
        var y = gy - (120 + i * 62) * u;
        ell(x, y, 44 * s, 15 * s); ctx.fill(); ell(x - 20 * s, y + 5 * s, 25 * s, 12 * s); ctx.fill(); ell(x + 19 * s, y - 8 * s, 23 * s, 14 * s); ctx.fill();
      }
      // hills
      ctx.fillStyle = '#86cf80'; ctx.beginPath(); ctx.moveTo(0, gy);
      var n = Math.max(3, Math.ceil(W / (200 * u)));
      for (i = 0; i <= n; i++) { x = W * i / n; ctx.quadraticCurveTo(x - W / n / 2, gy - (96 + 44 * rnd(i, 7)) * u, x, gy - 34 * u); }
      ctx.lineTo(W, gy); ctx.closePath(); ctx.fill();
      // mine headframe
      var hx = cx + PW * 0.33, hb = gy - 6 * u;
      ctx.strokeStyle = '#6b4226'; ctx.lineWidth = 7 * u; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(hx - 30 * u, hb); ctx.lineTo(hx - 12 * u, hb - 92 * u); ctx.lineTo(hx + 12 * u, hb - 92 * u); ctx.lineTo(hx + 30 * u, hb);
      ctx.moveTo(hx - 22 * u, hb - 44 * u); ctx.lineTo(hx + 22 * u, hb - 44 * u); ctx.stroke();
      ctx.lineCap = 'butt';
      ctx.strokeStyle = '#3a2a22'; ctx.lineWidth = 5 * u; circ(hx, hb - 98 * u, 15 * u); ctx.stroke();
      ctx.lineWidth = 2.5 * u; ctx.beginPath();
      for (i = 0; i < 3; i++) { var a = tGlobal * 0.8 + i * Math.PI / 3; ctx.moveTo(hx - Math.cos(a) * 15 * u, hb - 98 * u - Math.sin(a) * 15 * u); ctx.lineTo(hx + Math.cos(a) * 15 * u, hb - 98 * u + Math.sin(a) * 15 * u); }
      ctx.stroke();
      // grass
      ctx.fillStyle = '#6cc256'; ctx.fillRect(0, gy - 9 * u, W, 15 * u);
      ctx.beginPath();
      var tw = 24 * u;
      for (x = -tw; x < W + tw; x += tw) { ctx.moveTo(x, gy + 5 * u); ctx.quadraticCurveTo(x + tw / 2, gy + 18 * u, x + tw, gy + 5 * u); }
      ctx.fill();
    }
  }

  function drawBrick(c, xc, y) {
    var gp = 2.5 * u, x = xc - BW / 2 + gp / 2, w = BW - gp, h = BH - gp, i;
    y += gp / 2;
    var my = y + h / 2;
    ctx.fillStyle = pal.dirtD; rr(x, y, w, h, 9 * u); ctx.fill();
    ctx.fillStyle = pal.dirt; rr(x, y, w, h - 6 * u, 9 * u); ctx.fill();
    ctx.fillStyle = pal.dirtL; rr(x + 7 * u, y + 5 * u, w - 14 * u, 4.5 * u, 2.2 * u); ctx.fill();
    ctx.fillStyle = pal.dirtD;
    for (i = 0; i < 3; i++) { circ(x + w * (0.15 + rnd(c.seed, i) * 0.7), y + h * (0.3 + rnd(c.seed, i + 4) * 0.5), (2 + rnd(c.seed, i + 8) * 2) * u); ctx.fill(); }

    if (c.t === T_ROCK) {
      ctx.fillStyle = pal.rockD; ell(xc, my + 2 * u, w * 0.4, h * 0.37); ctx.fill();
      ctx.fillStyle = pal.rock; ell(xc - 1.5 * u, my - 1 * u, w * 0.37, h * 0.32); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.28)'; ell(xc - w * 0.12, my - h * 0.12, w * 0.13, h * 0.07, -0.4); ctx.fill();
      if (c.hp < 3) {
        ctx.strokeStyle = '#2a1a12'; ctx.lineWidth = 2.4 * u; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(xc - 4 * u, my - h * 0.26); ctx.lineTo(xc + 3 * u, my - 4 * u); ctx.lineTo(xc - 6 * u, my + 4 * u); ctx.lineTo(xc + 2 * u, my + h * 0.24);
        if (c.hp < 2) { ctx.moveTo(xc + 3 * u, my - 4 * u); ctx.lineTo(xc + w * 0.24, my - 9 * u); ctx.moveTo(xc - 6 * u, my + 4 * u); ctx.lineTo(xc - w * 0.26, my + 8 * u); }
        ctx.stroke(); ctx.lineCap = 'butt';
      }
    } else if (c.t === T_TNT && c.lava) {
      var pu = 1 + Math.sin(tGlobal * 5 + c.seed) * 0.06;
      ctx.fillStyle = '#2a0c08'; rr(xc - w * 0.37, my - h * 0.33, w * 0.74, h * 0.66, 10 * u); ctx.fill();
      ctx.fillStyle = '#ff5a14'; ell(xc, my, w * 0.31 * pu, h * 0.25 * pu); ctx.fill();
      ctx.fillStyle = '#ffb21e'; ell(xc - 2 * u, my - 1 * u, w * 0.21 * pu, h * 0.16 * pu); ctx.fill();
      ctx.fillStyle = '#fff0a0'; ell(xc - 5 * u, my - 3 * u, w * 0.08, h * 0.06); ctx.fill();
      ctx.fillStyle = '#ffb21e'; circ(xc + w * 0.2, my - h * 0.2 - ((tGlobal * 22 + c.seed) % 12) * u * 0.5, 2.6 * u); ctx.fill();
    } else if (c.t === T_TNT) {
      var bx = xc - w * 0.3, by = my - h * 0.27, bw = w * 0.6, bh = h * 0.6;
      ctx.fillStyle = '#d63a3a'; rr(bx, by, bw, bh, 4 * u); ctx.fill();
      ctx.strokeStyle = '#3a1210'; ctx.lineWidth = 2.4 * u; ctx.stroke();
      ctx.fillStyle = '#8f2020'; ctx.fillRect(bx + bw * 0.16, by + 1.5 * u, 4 * u, bh - 3 * u); ctx.fillRect(bx + bw * 0.84 - 4 * u, by + 1.5 * u, 4 * u, bh - 3 * u);
      ctx.fillStyle = '#fff3d6'; ctx.fillRect(bx + 2 * u, by + bh * 0.3, bw - 4 * u, bh * 0.42);
      txt('TNT', xc, by + bh * 0.52, 13 * u, '#3a1210', 'center');
      ctx.strokeStyle = '#3a2a22'; ctx.lineWidth = 2.2 * u;
      ctx.beginPath(); ctx.moveTo(xc + bw * 0.2, by); ctx.quadraticCurveTo(xc + bw * 0.34, by - 9 * u, xc + bw * 0.42, by - 4 * u); ctx.stroke();
      ctx.fillStyle = Math.sin(tGlobal * 18 + c.seed) > 0 ? '#ffd23c' : '#ff7a1a';
      circ(xc + bw * 0.42, by - 4 * u, (2.8 + Math.sin(tGlobal * 14 + c.seed) * 1) * u); ctx.fill();
    } else if (c.t === T_GOLD) {
      drawGem(xc - 11 * u, my + 3 * u, 0.95 * u); drawGem(xc + 10 * u, my - 4 * u, 0.8 * u); drawGem(xc + 5 * u, my + 9 * u, 0.6 * u);
    } else if (c.t === T_DIAMOND) {
      ctx.fillStyle = '#58d6f5';
      ctx.beginPath(); ctx.moveTo(xc - 14 * u, my - 4 * u); ctx.lineTo(xc - 7 * u, my - 13 * u); ctx.lineTo(xc + 7 * u, my - 13 * u); ctx.lineTo(xc + 14 * u, my - 4 * u); ctx.lineTo(xc, my + 15 * u); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#1c5a78'; ctx.lineWidth = 2 * u; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.fillStyle = '#c4f4ff';
      ctx.beginPath(); ctx.moveTo(xc - 7 * u, my - 13 * u); ctx.lineTo(xc + 7 * u, my - 13 * u); ctx.lineTo(xc + 3 * u, my - 4 * u); ctx.lineTo(xc - 3 * u, my - 4 * u); ctx.closePath(); ctx.fill();
      var tw = Math.abs(Math.sin(tGlobal * 3 + c.seed));
      ctx.fillStyle = '#ffffff'; ctx.globalAlpha = tw; circ(xc + 12 * u, my - 14 * u, 2.6 * u); ctx.fill(); ctx.globalAlpha = 1;
    } else if (c.t === T_DRILL) {
      var ps = 1 + Math.sin(tGlobal * 6) * 0.08;
      ctx.fillStyle = 'rgba(255,210,60,0.35)'; circ(xc, my, 23 * u * ps); ctx.fill();
      ctx.fillStyle = '#ffd23c'; circ(xc, my, 17 * u * ps); ctx.fill();
      ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 2.4 * u; ctx.stroke();
      ctx.fillStyle = '#3a2416';
      ctx.beginPath(); ctx.moveTo(xc + 3 * u, my - 12 * u); ctx.lineTo(xc - 7 * u, my + 2 * u); ctx.lineTo(xc - 1 * u, my + 2 * u); ctx.lineTo(xc - 3 * u, my + 12 * u); ctx.lineTo(xc + 7 * u, my - 2 * u); ctx.lineTo(xc + 1 * u, my - 2 * u); ctx.closePath(); ctx.fill();
    }
  }

  function drawMine() {
    var rTop = Math.max(0, Math.floor(cam - minerY / BH) - 1), rBot = Math.ceil(cam + (H - minerY) / BH) + 1, r, i;
    var left = cx - PW / 2, top = Math.max(0, sy(0));
    if (top < H) { ctx.fillStyle = pal.bg; ctx.fillRect(left, top, PW, H - top); }
    for (r = rTop; r <= rBot; r++) {
      var cells = getRow(r), y = sy(r);
      if (r % 2 === 0) {                           // bedrock half-bricks closing a narrow row
        ctx.fillStyle = pal.wall;
        ctx.fillRect(left - 1, y - 0.5, BW / 2 + 1, BH + 1); ctx.fillRect(left + PW - BW / 2, y - 0.5, BW / 2 + 1, BH + 1);
      }
      for (i = 0; i < cells.length; i++) { if (!cells[i].dug) drawBrick(cells[i], sx(cellXu(r, i)), y); }
    }
  }

  // What each miner wears over the body: overalls, a plaid shirt, a lab coat, fur, a metal chest, an ermine collar.
  function minerOutfit(acc, skin, t) {
    var OUT = '#2a1a12', i;
    ctx.save(); rr(-17, -53, 34, 33, 9); ctx.clip();
    if (acc === 'none') {
      ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(-12, -53, 5, 26); ctx.fillRect(8, -53, 5, 26);
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; rr(-8, -44, 17, 12, 3); ctx.fill();
      ctx.fillStyle = '#ffd23c'; circ(-9.5, -46, 2); ctx.fill(); circ(10.5, -46, 2); ctx.fill();
    } else if (acc === 'beard') {
      ctx.fillStyle = 'rgba(0,0,0,0.24)';
      for (i = -15; i < 17; i += 9) ctx.fillRect(i, -53, 4, 33);
      ctx.fillRect(-17, -48, 34, 3.5); ctx.fillRect(-17, -38, 34, 3.5);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      for (i = -11; i < 17; i += 9) ctx.fillRect(i, -53, 1.2, 33);
      ctx.fillRect(-17, -43, 34, 1.2);
    } else if (acc === 'goggles') {
      ctx.fillStyle = '#f4f2f8'; ctx.fillRect(-17, -53, 34, 33);
      ctx.fillStyle = skin.suit; ctx.beginPath(); ctx.moveTo(-7, -53); ctx.lineTo(7, -53); ctx.lineTo(0, -39); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(42,26,18,0.5)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, -39); ctx.lineTo(0, -20); ctx.stroke();
      ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(4, -41, 9, 8);
      ctx.fillStyle = '#3f7fd6'; ctx.fillRect(6, -45, 2, 7); ctx.fillStyle = '#e2483c'; ctx.fillRect(9, -44, 2, 6);
    } else if (acc === 'mole') {
      ctx.fillStyle = '#c8a888'; ctx.beginPath(); ctx.ellipse(1, -35, 11, 14, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 1.4;
      for (i = 0; i < 6; i++) { var fx = -14 + i * 5.5; ctx.beginPath(); ctx.moveTo(fx, -52); ctx.lineTo(fx + 2, -48); ctx.stroke(); }
    } else if (acc === 'robot') {
      ctx.fillStyle = '#2a3a44'; rr(-9, -48, 19, 13, 3); ctx.fill();
      for (i = 0; i < 3; i++) { ctx.fillStyle = ['#6cff9a', '#ffd23c', '#ff5a6a'][i]; ctx.globalAlpha = 0.35 + 0.65 * Math.max(0, Math.sin(t * 4 + i * 2)); circ(-4.5 + i * 5.5, -41.5, 2.1); ctx.fill(); }
      ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(0,0,0,0.3)';
      circ(-13, -49, 1.5); ctx.fill(); circ(14, -49, 1.5); ctx.fill(); circ(-13, -33, 1.5); ctx.fill(); circ(14, -33, 1.5); ctx.fill();
    } else if (acc === 'crown') {
      ctx.fillStyle = '#ffffff'; ctx.fillRect(-17, -53, 34, 8);
      ctx.fillStyle = OUT; for (i = -12; i < 15; i += 6) { ctx.fillRect(i, -50.5, 1.6, 3); }
      ctx.fillStyle = '#c2283c'; circ(0.5, -40, 2.2); ctx.fill(); circ(0.5, -34, 2.2); ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = OUT; ctx.lineWidth = 3; rr(-17, -53, 34, 33, 9); ctx.stroke();
  }

  function drawMiner(x, y, fc, skin, sc, o) {
    var sw = o.swing < 1 ? Math.sin(o.swing * Math.PI) : 0;
    var bob = Math.sin(o.t * 4) * 0.02, OUT = '#2a1a12', i, pk = o.pick || PICKS[0];
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(fc * sc, sc);
    if (o.dead === 'crush') ctx.scale(1.25, 0.6);
    else if (o.dead) ctx.rotate(-0.12 + Math.sin(o.t * 6) * 0.05);
    ctx.scale(1 - bob, 1 + bob);
    ctx.lineWidth = 3; ctx.strokeStyle = OUT; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    // boots + legs
    ctx.fillStyle = '#3a2a22';
    rr(-16, -9, 15, 9, 3); ctx.fill(); ctx.stroke(); rr(2, -9, 16, 9, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = skin.suit;
    rr(-13, -25, 11, 18, 3); ctx.fill(); ctx.stroke(); rr(3, -25, 11, 18, 3); ctx.fill(); ctx.stroke();
    if (o.acc === 'robot') {                       // knee joints
      ctx.fillStyle = '#6a7684'; circ(-7.5, -16, 3.2); ctx.fill(); ctx.stroke(); circ(8.5, -16, 3.2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = skin.suit;
    }
    // body + belt
    if (o.acc === 'crown') {                       // a royal cape behind the body
      ctx.fillStyle = '#c2283c';
      ctx.beginPath(); ctx.moveTo(-15, -52); ctx.quadraticCurveTo(-31 - Math.sin(o.t * 3) * 2, -22, -27, -3); ctx.lineTo(6, -3); ctx.quadraticCurveTo(2, -30, 12, -52); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = skin.suit;
    }
    rr(-17, -53, 34, 33, 9); ctx.fill(); ctx.stroke();
    minerOutfit(o.acc, skin, o.t);
    ctx.fillStyle = '#3a2a22'; ctx.fillRect(-15.5, -29, 31, 5);
    ctx.fillStyle = o.acc === 'robot' ? '#6cff9a' : '#ffd23c'; ctx.fillRect(-3, -30, 7, 7);
    // head
    ctx.fillStyle = skin.tone; circ(1, -67, 17); ctx.fill(); ctx.stroke();
    if (o.acc === 'beard') {
      ctx.fillStyle = '#f0ece4';
      ctx.beginPath(); ctx.moveTo(-13, -64); ctx.quadraticCurveTo(-12, -42, 6, -42); ctx.quadraticCurveTo(20, -44, 18, -62); ctx.quadraticCurveTo(6, -54, -13, -64); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // face
    if (o.dead) {
      ctx.beginPath(); ctx.moveTo(3, -73); ctx.lineTo(11, -65); ctx.moveTo(11, -73); ctx.lineTo(3, -65); ctx.stroke();
    } else if (o.acc === 'robot') {
      ctx.fillStyle = '#2a3a44'; rr(-4, -76, 22, 12, 4); ctx.fill();
      ctx.fillStyle = '#6cff9a'; ctx.fillRect(0, -73, 5, 6); ctx.fillRect(10, -73, 5, 6);
    } else if (o.acc === 'goggles') {
      ctx.fillStyle = '#2a1a12'; rr(-16, -75, 34, 9, 4); ctx.fill();
      ctx.fillStyle = '#7fe6ff'; circ(4, -70, 5.5); ctx.fill(); ctx.stroke(); circ(15, -70, 5); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = OUT; circ(5, -69, 2.7); ctx.fill(); circ(13.5, -69, 2.7); ctx.fill();
    }
    if (o.acc === 'mole') {
      ctx.fillStyle = '#ff9aa8'; ell(17, -62, 6, 5); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(12, -60); ctx.lineTo(2, -57); ctx.moveTo(12, -62); ctx.lineTo(1, -63); ctx.stroke();
      ctx.lineWidth = 3;
    } else if (o.acc === 'none' || o.acc === 'crown' || o.acc === 'goggles') {
      ctx.fillStyle = '#6b4226'; ell(10, -60, 8.5, 3.6); ctx.fill();
    }
    // helmet
    ctx.fillStyle = skin.helmet;
    ctx.beginPath(); ctx.arc(1, -72, 19, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    rr(-20, -75, 43, 6.5, 3); ctx.fill(); ctx.stroke();
    if (o.acc === 'crown') {
      ctx.fillStyle = '#ff5a6a'; circ(1, -84, 3.4); ctx.fill();
      ctx.fillStyle = skin.helmet;
      ctx.beginPath(); ctx.moveTo(-13, -88); ctx.lineTo(-15, -103); ctx.lineTo(-6, -95); ctx.lineTo(1, -106); ctx.lineTo(8, -95); ctx.lineTo(17, -103); ctx.lineTo(15, -88); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (o.acc === 'robot') {
      ctx.beginPath(); ctx.moveTo(1, -91); ctx.lineTo(1, -101); ctx.stroke();
      ctx.fillStyle = '#ff5a6a'; circ(1, -103, 3.6); ctx.fill(); ctx.stroke();
    }
    if (o.acc === 'mole') {                        // ears poking out from under the helmet
      ctx.fillStyle = skin.tone; circ(-18, -73, 5.5); ctx.fill(); ctx.stroke(); circ(20, -73, 5.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ff9aa8'; circ(-18, -73, 2.4); ctx.fill(); circ(20, -73, 2.4); ctx.fill();
    } else if (o.acc === 'goggles') {              // a pencil behind the ear
      ctx.save(); ctx.translate(-14, -66); ctx.rotate(-0.6); ctx.fillStyle = '#ffd23c'; rr(-2, -9, 4, 16, 1.5); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    // lamp
    ctx.fillStyle = o.acc === 'robot' ? '#6cff9a' : '#fff7c2'; circ(15, -82, 5.5); ctx.fill(); ctx.stroke();
    // swing trail of the special pickaxes
    if (pk.trail && o.swing < 1) {
      var a1 = -1.05 + sw * 1.95;
      ctx.save(); ctx.translate(4, -44);
      ctx.globalAlpha = 0.55 * (1 - o.swing); ctx.strokeStyle = pk.trail; ctx.lineWidth = 16;
      ctx.beginPath(); ctx.arc(0, 0, 38, Math.min(-1.05, a1), Math.max(-1.05, a1) + 0.01); ctx.stroke();
      ctx.globalAlpha = 1; ctx.restore(); ctx.lineWidth = 3; ctx.strokeStyle = OUT;
    }
    // arm + pickaxe
    ctx.save(); ctx.translate(4, -44); ctx.rotate(-1.05 + sw * 1.95);
    pickShape(pk, 0, 29, o.drill, o.t);
    ctx.strokeStyle = OUT; ctx.lineWidth = 3;
    ctx.fillStyle = o.acc === 'robot' ? '#8a96a4' : skin.tone; circ(10, 0, 5.6); ctx.fill(); ctx.stroke();
    if (o.acc === 'mole') {                        // digging claws
      ctx.fillStyle = '#f4ecdc'; ctx.lineWidth = 1.8;
      for (i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(13, i * 3.4 - 1.2); ctx.lineTo(19, i * 4.4); ctx.lineTo(13, i * 3.4 + 1.2); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.lineWidth = 3;
    }
    ctx.restore();
    ctx.restore();

    if (o.dead) {
      for (i = 0; i < 3; i++) {
        var a = o.t * 5 + i * TAU / 3;
        txt('★', x + Math.cos(a) * 24 * sc, y - (o.dead === 'crush' ? 62 : 108) * sc + Math.sin(a) * 7 * sc, 17 * sc, '#ffe27a', 'center', '#7a4a22');
      }
    }
  }

  function drawPlayer() {
    var p = minerPos(), skin = SKINS[save.skin] || SKINS[0];
    var x = sx(p[0]), y = sy(p[1] + 1) - 4 * u - Math.sin(Math.min(1, hopT) * Math.PI) * 5 * u;
    // headlamp glow
    ctx.fillStyle = drillT > 0 ? '#ffd23c' : '#fff3b0';
    var blink = drillT > 0 && drillT < 1 ? (Math.sin(drillT * 30) > 0 ? 1 : 0.4) : 1;
    ctx.globalAlpha = (drillT > 0 ? 0.38 : 0.13) * blink;
    circ(x, y - 28 * u, (drillT > 0 ? 50 + Math.sin(tGlobal * 20) * 5 : 58) * u); ctx.fill();
    ctx.globalAlpha = 1;
    drawMiner(x, y, face, skin, 0.6 * u, {
      swing: swingT, t: tGlobal, acc: skin.acc, drill: drillT > 0, pick: PICKS[save.pk],
      dead: (state === 'dead' || state === 'over') ? deathKind : ''
    });
  }

  // The cave-in: everything above the front line has collapsed. It is the game's timer.
  function drawFront() {
    var top = Math.max(0, sy(0)), fy = sy(front), left = cx - PW / 2, n = 10, i, x;
    if (fy > top) {
      ctx.fillStyle = '#1e140e';
      ctx.beginPath(); ctx.moveTo(left, top); ctx.lineTo(left + PW, top);
      for (i = n; i >= 0; i--) {
        x = left + PW * i / n;
        ctx.lineTo(x, fy + (i % 2 ? 9 : -5) * u + Math.sin(tGlobal * 9 + i * 1.7) * 2.5 * u);
      }
      ctx.closePath(); ctx.fill();
      // rubble
      for (i = 0; i < 14; i++) {
        var ry = fy - (10 + (i % 5) * 26 + rnd(i, 2) * 10) * u;
        if (ry < top + 8 * u) continue;
        ctx.fillStyle = i % 2 ? pal.rockD : pal.wall;
        ell(left + (0.06 + rnd(i, 1) * 0.88) * PW, ry, (13 + rnd(i, 3) * 12) * u, (9 + rnd(i, 4) * 7) * u, rnd(i, 5)); ctx.fill();
      }
      // falling pebbles and dust
      if (state === 'play' && !held && drillT <= 0) {
        for (i = 0; i < 7; i++) {
          var ph = (tGlobal * 1.7 + rnd(i, 6)) % 1;
          ctx.globalAlpha = 1 - ph; ctx.fillStyle = pal.rock;
          circ(left + rnd(i, 7) * PW, fy + ph * 50 * u, (2 + rnd(i, 8) * 2.6) * u); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    }
    if (state === 'play' && drillT <= 0) {
      var gap = mRow + 0.35 - front;
      if (gap < 1.5) {
        var a = (1.5 - gap) / 1.5 * (0.3 + 0.12 * Math.sin(tGlobal * 14));
        var g = ctx.createRadialGradient(cx, H / 2, Math.min(W, H) * 0.3, cx, H / 2, Math.max(W, H) * 0.75);
        g.addColorStop(0, 'rgba(255,40,20,0)'); g.addColorStop(1, 'rgba(255,40,20,' + a.toFixed(3) + ')');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
    }
  }

  function drawParticles() {
    var i, p;
    for (i = 0; i < parts.length; i++) {
      p = parts[i];
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 0.3));
      ctx.fillStyle = p.color;
      if (p.shape === 'star') {
        ctx.beginPath();
        for (var k = 0; k < 10; k++) { var rk = k % 2 ? p.r * 0.45 : p.r * 1.5, ak = k * Math.PI / 5; ctx.lineTo(Math.cos(ak) * rk, Math.sin(ak) * rk); }
        ctx.closePath(); ctx.fill();
      } else if (p.shape === 'shard') {
        ctx.beginPath(); ctx.moveTo(0, -p.r * 1.6); ctx.lineTo(p.r * 0.8, p.r * 0.6); ctx.lineTo(-p.r * 0.8, p.r * 0.6); ctx.closePath(); ctx.fill();
      } else if (p.shape === 'spark') {
        ctx.rotate(Math.atan2(p.vy, p.vx) - p.rot); ctx.fillRect(-p.r * 2.4, -p.r * 0.3, p.r * 4.8, p.r * 0.6);
      } else ctx.fillRect(-p.r, -p.r * 0.6, p.r * 2, p.r * 1.2);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    for (i = 0; i < pops.length; i++) {
      p = pops[i];
      ctx.globalAlpha = Math.min(1, p.life * 2.5);
      txt(p.text, p.x, p.y, (p.text.length > 3 ? 40 : 28) * u, p.color, 'center', '#3a2416', W * 0.9);
    }
    ctx.globalAlpha = 1;
  }

  /* ================= HUD & screens ================= */
  function drawGemCounter() {
    var u = q;
    var y = TOP + 34 * u;
    drawGem(24 * u, y, 1.25 * u);
    txt(save.gems, 42 * u, y + 1 * u, 22 * u, '#ffffff', 'left', '#3a2416');
  }
  function drawPick(x, y, s, pick, rot) {
    var OUT = '#2a1a12';
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
    pickShape(pick, -22, 11, false, tGlobal);
    ctx.restore();
  }
  // One pickaxe drawn along +x: the handle from x0 to the head at hx.
  //   0 iron: the classic curved head, a leather grip
  //   1 gold: a heavy flared head with a ruby, gold bands on dark wood
  //   2 crystal: two faceted crystal spikes on a dark handle with studs
  //   3 plasma: a glowing energy crescent, a handle with running lights
  function pickShape(pk, x0, hx, drill, t) {
    var OUT = '#2a1a12', st = pk.style | 0, head = drill ? '#fff3a8' : pk.head, i, k;
    t = t || 0;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (pk.glow) { ctx.globalAlpha = 0.7 + 0.3 * Math.sin(t * 5); ctx.fillStyle = pk.glow; circ(hx + 4, 0, st === 3 ? 26 : 21); ctx.fill(); ctx.globalAlpha = 1; }
    ctx.strokeStyle = OUT; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(hx + 6, 0); ctx.stroke();
    ctx.strokeStyle = pk.handle; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(hx + 6, 0); ctx.stroke();
    var len = hx - x0;
    if (st === 0) {                                  // leather grip
      ctx.strokeStyle = '#5a3418'; ctx.lineWidth = 5.5;
      for (i = 0; i < 4; i++) { k = x0 + 3 + i * 4; ctx.beginPath(); ctx.moveTo(k, -2.6); ctx.lineTo(k + 2, 2.6); ctx.stroke(); }
    } else if (st === 1) {                           // gold bands
      ctx.lineCap = 'butt'; ctx.strokeStyle = '#ffd23c'; ctx.lineWidth = 3;
      for (i = 0; i < 2; i++) { k = x0 + len * (0.18 + i * 0.5); ctx.beginPath(); ctx.moveTo(k, -4.4); ctx.lineTo(k, 4.4); ctx.stroke(); }
      ctx.lineCap = 'round';
    } else if (st === 2) {                           // crystal studs
      ctx.fillStyle = '#ffc2dc';
      for (i = 0; i < 3; i++) { k = x0 + len * (0.2 + i * 0.25); ctx.beginPath(); ctx.moveTo(k, -3); ctx.lineTo(k + 2, 0); ctx.lineTo(k, 3); ctx.lineTo(k - 2, 0); ctx.closePath(); ctx.fill(); }
    } else {                                         // running lights
      for (i = 0; i < 4; i++) {
        k = x0 + len * (0.12 + i * 0.22);
        ctx.fillStyle = '#5ae6ff'; ctx.globalAlpha = 0.35 + 0.65 * Math.max(0, Math.sin(t * 8 - i * 1.2)); circ(k, 0, 1.8); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    if (st === 0) {
      ctx.strokeStyle = OUT; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(hx, -17); ctx.quadraticCurveTo(hx + 13, 0, hx, 17); ctx.stroke();
      ctx.strokeStyle = head; ctx.lineWidth = 6.5; ctx.beginPath(); ctx.moveTo(hx, -17); ctx.quadraticCurveTo(hx + 13, 0, hx, 17); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx + 2.5, -11); ctx.quadraticCurveTo(hx + 8.5, -4, hx + 8, 2); ctx.stroke();
      ctx.fillStyle = '#8a94a4'; ctx.strokeStyle = OUT; ctx.lineWidth = 2.5; rr(hx + 1, -5, 9, 10, 2); ctx.fill(); ctx.stroke();
    } else if (st === 1) {
      ctx.strokeStyle = OUT; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(hx, -16); ctx.quadraticCurveTo(hx + 14, 0, hx, 16); ctx.stroke();
      ctx.strokeStyle = head; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(hx, -16); ctx.quadraticCurveTo(hx + 14, 0, hx, 16); ctx.stroke();
      ctx.fillStyle = head; ctx.strokeStyle = OUT; ctx.lineWidth = 2.5;          // flared tips
      for (k = -1; k <= 1; k += 2) { ctx.beginPath(); ctx.moveTo(hx - 4, k * 15); ctx.lineTo(hx - 3, k * 25); ctx.lineTo(hx + 5, k * 15); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx + 3, -10); ctx.quadraticCurveTo(hx + 9, -3, hx + 9, 3); ctx.stroke();
      ctx.fillStyle = '#e2283c'; ctx.strokeStyle = OUT; ctx.lineWidth = 2; circ(hx + 6, 0, 4.6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff'; circ(hx + 4.6, -1.6, 1.4); ctx.fill();
    } else if (st === 2) {
      for (k = -1; k <= 1; k += 2) {
        ctx.fillStyle = head; ctx.strokeStyle = OUT; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(hx - 1, k * 3); ctx.lineTo(hx - 2, k * 15); ctx.lineTo(hx + 4, k * 25); ctx.lineTo(hx + 11, k * 13); ctx.lineTo(hx + 9, k * 3); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.moveTo(hx + 1, k * 5); ctx.lineTo(hx + 4, k * 23); ctx.lineTo(hx + 6, k * 6); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(120,40,140,0.35)'; ctx.beginPath(); ctx.moveTo(hx + 6, k * 6); ctx.lineTo(hx + 4, k * 23); ctx.lineTo(hx + 10, k * 13); ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#c86aff'; ctx.strokeStyle = OUT; ctx.lineWidth = 2; rr(hx, -4.5, 10, 9, 3); ctx.fill(); ctx.stroke();
    } else {
      var pulse = 0.8 + 0.2 * Math.sin(t * 9);
      ctx.strokeStyle = OUT; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(hx, -5); ctx.lineTo(hx + 4, 0); ctx.lineTo(hx, 5); ctx.stroke();
      ctx.globalAlpha = 0.35 * pulse; ctx.strokeStyle = head; ctx.lineWidth = 17;
      ctx.beginPath(); ctx.moveTo(hx - 1, -19); ctx.quadraticCurveTo(hx + 16, 0, hx - 1, 19); ctx.stroke();
      ctx.globalAlpha = 1; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(hx - 1, -19); ctx.quadraticCurveTo(hx + 16, 0, hx - 1, 19); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx - 1, -18); ctx.quadraticCurveTo(hx + 15, 0, hx - 1, 18); ctx.stroke();
      ctx.fillStyle = '#1e2a52'; ctx.strokeStyle = OUT; ctx.lineWidth = 2.5; rr(hx - 1, -5, 9, 10, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#5ae6ff'; circ(hx + 3.5, 0, 2.2); ctx.fill();
    }
    ctx.lineCap = 'butt';
  }
  // Small "video" badge marking things that start a rewarded ad.
  function drawAdBadge(x, y, s) {
    ctx.fillStyle = '#ffffff'; rr(x, y, 38 * s, 28 * s, 7 * s); ctx.fill();
    ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 2.5 * s; ctx.stroke();
    ctx.fillStyle = '#e2483c';
    ctx.beginPath(); ctx.moveTo(x + 14 * s, y + 7 * s); ctx.lineTo(x + 27 * s, y + 14 * s); ctx.lineTo(x + 14 * s, y + 21 * s); ctx.closePath(); ctx.fill();
  }
  function drawPickButton(x, y, s) {
    var u = q;
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; rr(x, y + 4 * u, s, s, 16 * u); ctx.fill();
    ctx.fillStyle = '#ffd9a0'; rr(x, y, s, s, 16 * u); ctx.fill();
    ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 3 * u; ctx.stroke();
    drawPick(x + s * 0.5, y + s * 0.54, 0.92 * u, PICKS[save.pk], -0.75);
    if (save.pkOwn.length < PICKS.length) drawAdBadge(x + s - 20 * u, y - 7 * u, 0.62 * u);
    addBtn(x - 4 * u, y - 6 * u, s + 8 * u, s + 12 * u, openPicks);
  }
  function drawSkinButton() {
    var u = q;
    var s = 60 * u, x = W - s - 14 * u, y = H - s - 14 * u;
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; rr(x, y + 4 * u, s, s, 16 * u); ctx.fill();
    ctx.fillStyle = '#8fd0ff'; rr(x, y, s, s, 16 * u); ctx.fill();
    ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 3 * u; ctx.stroke();
    // miner head icon
    ctx.save(); ctx.beginPath(); rr(x, y, s, s, 16 * u); ctx.clip();
    drawMiner(x + s * 0.46, y + s * 1.22, 1, SKINS[0], 0.6 * u, { swing: 1, t: 0, acc: 'none', dead: '' });
    ctx.restore();
    addBtn(x - 4 * u, y - 6 * u, s + 10 * u, s + 12 * u, openShop);
    drawPickButton(x - s - 10 * u, y, s);
  }
  function drawHUD() {
    var u = q;
    if (state === 'play' || state === 'dead') {
      txt(score + ' m', cx, TOP + 62 * u, (56 + scorePop * 14) * u, '#ffffff', 'center', '#2a1a12', W - 150 * u);
      if (drillT > 0) {
        var bw = Math.min(170 * u, W - 190 * u), bx = cx - bw / 2, by = TOP + 100 * u;
        ctx.fillStyle = 'rgba(0,0,0,0.4)'; rr(bx - 3 * u, by - 3 * u, bw + 6 * u, 16 * u, 8 * u); ctx.fill();
        ctx.fillStyle = Math.sin(tGlobal * 24) > 0 ? '#ffd23c' : '#fff3a8';
        rr(bx, by, Math.max(10 * u, bw * drillT / DRILL_LEN), 10 * u, 5 * u); ctx.fill();
      }
    }
    drawGemCounter();
  }

  function drawArrowHint(x, y, dir, a, rot) {
    ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); ctx.rotate(rot || 0);
    ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; circ(0, 3 * u, 34 * u); ctx.fill();
    ctx.fillStyle = '#ffffff'; circ(0, 0, 34 * u); ctx.fill();
    ctx.fillStyle = '#3a2416';
    ctx.beginPath(); ctx.moveTo(-16 * u, 0); ctx.lineTo(8 * u, -17 * u); ctx.lineTo(8 * u, 17 * u); ctx.closePath(); ctx.fill();
    ctx.restore(); ctx.globalAlpha = 1;
  }

  function drawAudioButtons() {
    var s = 50 * q, y = H - s - 12 * q, i;
    for (i = 0; i < 2; i++) {
      var x = 12 * q + i * (s + 10 * q), on = i === 0 ? save.mus : save.sfx;
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; rr(x, y + 4 * q, s, s, 15 * q); ctx.fill();
      ctx.fillStyle = on ? '#ffffff' : '#c9bfae'; rr(x, y, s, s, 15 * q); ctx.fill();
      ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 3 * q; ctx.stroke();
      ctx.save(); ctx.translate(x + s / 2, y + s / 2); ctx.scale(q, q);
      ctx.fillStyle = '#3a2416'; ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      if (i === 0) { // music note
        ell(-6, 9, 6.5, 5, -0.3); ctx.fill(); ell(9, 6, 6.5, 5, -0.3); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-0.5, 9); ctx.lineTo(-0.5, -11); ctx.lineTo(14.5, -14); ctx.lineTo(14.5, 6); ctx.stroke();
        ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-0.5, -9); ctx.lineTo(14.5, -12); ctx.stroke();
      } else { // sound effects: burst
        for (var k = 0; k < 8; k++) {
          var a = k * TAU / 8;
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * 7, Math.sin(a) * 7); ctx.lineTo(Math.cos(a) * 14, Math.sin(a) * 14); ctx.stroke();
        }
        circ(0, 0, 3.6); ctx.fill();
      }
      if (!on) {
        ctx.strokeStyle = '#e2483c'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(-15, 15); ctx.lineTo(15, -15); ctx.stroke();
      }
      ctx.lineCap = 'butt';
      ctx.restore();
      addBtn(x - 5 * q, y - 6 * q, s + 10 * q, s + 12 * q, i === 0 ? toggleMusic : toggleSfx);
    }
  }
  function toggleMusic() { save.mus = save.mus ? 0 : 1; applyVolumes(); sfx.click(); persist(); }
  function toggleSfx() { save.sfx = save.sfx ? 0 : 1; applyVolumes(); sfx.click(); persist(); }

  function drawReady() {
    var pulse = 0.5 + 0.5 * Math.sin(tGlobal * 5);
    txt(L.title, cx, TOP + 84 * q + Math.sin(tGlobal * 2) * 4 * q, 46 * q, '#ffd23c', 'center', '#3a2416', W - 36 * q);
    var hy = TOP + 132 * q;
    if (save.best > 0) { txt(L.best + ' ' + save.best + ' m', cx, hy, 22 * q, '#ffffff', 'center', '#3a2416', W - 60 * q); hy += 34 * q; }
    ctx.globalAlpha = 0.7 + pulse * 0.3;
    txt(L.hint, cx, hy, 19 * q, '#ffffff', 'center', '#3a2416', W - 40 * q);
    ctx.globalAlpha = 1;
    var ay = sy(0) + BH * 1.5, ax = BW * 1.5;
    drawArrowHint(cx - ax - pulse * 4 * u, ay + pulse * 4 * u, 1, 0.8 + pulse * 0.2, -0.75);
    drawArrowHint(cx + ax + pulse * 4 * u, ay + pulse * 4 * u, -1, 0.8 + pulse * 0.2, -0.75);
    drawSkinButton();
    drawAudioButtons();
  }

  function drawHeld() {
    ctx.fillStyle = 'rgba(20,12,6,0.55)'; ctx.fillRect(0, 0, W, H);
    var r = 46 * q, y = H * 0.45;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; circ(cx, y + 5 * q, r); ctx.fill();
    ctx.fillStyle = '#5fd04a'; circ(cx, y, r); ctx.fill();
    ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 4 * q; ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(cx - 13 * q, y - 20 * q); ctx.lineTo(cx + 22 * q, y); ctx.lineTo(cx - 13 * q, y + 20 * q); ctx.closePath(); ctx.fill();
    txt(L.resume, cx, y + r + 34 * q, 22 * q, '#ffffff', 'center', '#3a2416', W - 40 * q);
  }

  function drawOver() {
    var u = q;
    var k = Math.min(1, overT / 0.25), e = 1 - Math.pow(1 - k, 3);
    var ready = overT > 0.55;
    var offer = canRevive() || adBusy, failed = adFailT > 0;
    ctx.fillStyle = 'rgba(20,12,6,' + (0.45 * e) + ')'; ctx.fillRect(0, 0, W, H);
    var pw = Math.min(W - 28 * u, 310 * u), ph = (offer || failed ? 346 : 284) * u;
    var px = cx - pw / 2;
    var py = Math.max(8 * u, Math.min(H - ph - 10 * u, H * 0.45 - ph / 2)) + (1 - e) * 60 * u;
    ctx.globalAlpha = e;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(px, py + 7 * u, pw, ph, 26 * u); ctx.fill();
    ctx.fillStyle = '#fff3d6'; rr(px, py, pw, ph, 26 * u); ctx.fill();
    ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 4 * u; ctx.stroke();
    if (newBest) {
      var w = 1 + Math.sin(tGlobal * 8) * 0.05;
      txt(L.record, cx, py + 38 * u, 27 * u * w, '#ff8a2a', 'center', '#3a2416', pw - 30 * u);
    } else {
      txt(L.best + ' ' + save.best + ' m', cx, py + 38 * u, 23 * u, '#a8693a', 'center', null, pw - 30 * u);
    }
    txt(score + ' m', cx, py + 104 * u, 78 * u, '#3a2416', 'center', null, pw - 30 * u);
    drawGem(cx - 26 * u, py + 164 * u, 1.2 * u);
    txt('+' + runGems, cx - 6 * u, py + 166 * u, 24 * u, '#a8693a', 'left');

    var bw = pw - 40 * u, bx = cx - bw / 2, by = py + 194 * u, bh;
    if (offer) {
      // Continue for a rewarded ad (opt-in, once per run)
      bh = 56 * u;
      var busy = adBusy;
      ctx.fillStyle = '#b8521c'; rr(bx, by + 5 * u, bw, bh, 18 * u); ctx.fill();
      ctx.fillStyle = busy || !ready ? '#e0b79c' : '#ff8a3c'; rr(bx, by, bw, bh, 18 * u); ctx.fill();
      ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 3.5 * u; ctx.stroke();
      // "video ad" badge: screen with a play triangle
      var ix = bx + 18 * u, iy = by + bh / 2 - 14 * u;
      ctx.fillStyle = '#ffffff'; rr(ix, iy, 38 * u, 28 * u, 7 * u); ctx.fill();
      ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 2.5 * u; ctx.stroke();
      ctx.fillStyle = '#e2483c';
      ctx.beginPath(); ctx.moveTo(ix + 14 * u, iy + 7 * u); ctx.lineTo(ix + 27 * u, iy + 14 * u); ctx.lineTo(ix + 14 * u, iy + 21 * u); ctx.closePath(); ctx.fill();
      if (busy) {
        for (var d = 0; d < 3; d++) {
          ctx.fillStyle = '#ffffff'; ctx.globalAlpha = e * (0.4 + 0.6 * Math.abs(Math.sin(tGlobal * 5 - d * 0.7)));
          circ(cx + 20 * u + (d - 1) * 18 * u, by + bh / 2, 5 * u); ctx.fill();
        }
        ctx.globalAlpha = e;
      } else {
        txt(L.revive, cx + 26 * u, by + bh / 2 + 1 * u, 23 * u, '#ffffff', 'center', '#8a3a10', bw - 84 * u);
      }
      addBtn(bx, by - 3 * u, bw, bh + 8 * u, askRevive);
      by += 66 * u;
    } else if (failed) {
      txt(L.noad, cx, by + 28 * u, 20 * u, '#b8521c', 'center', null, bw);
      by += 66 * u;
    }
    // play again
    bh = 62 * u;
    var pp = ready && !offer ? 1 + Math.sin(tGlobal * 6) * 0.025 : 1;
    ctx.save(); ctx.translate(cx, by + bh / 2); ctx.scale(pp, pp); ctx.translate(-cx, -(by + bh / 2));
    ctx.fillStyle = '#2f8a2a'; rr(bx, by + 6 * u, bw, bh, 20 * u); ctx.fill();
    ctx.fillStyle = ready && !adBusy ? '#5fd04a' : '#9fc49a'; rr(bx, by, bw, bh, 20 * u); ctx.fill();
    ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 3.5 * u; ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(bx + 24 * u, by + bh / 2 - 14 * u); ctx.lineTo(bx + 48 * u, by + bh / 2); ctx.lineTo(bx + 24 * u, by + bh / 2 + 14 * u); ctx.closePath(); ctx.fill();
    txt(L.play, cx + 22 * u, by + bh / 2 + 1 * u, 25 * u, '#ffffff', 'center', '#2f6a2a', bw - 84 * u);
    ctx.restore();
    addBtn(bx, by - 1 * u, bw, bh + 8 * u, function () { if (overT > 0.55 && !adBusy) { sfx.click(); newRun(); } });
    ctx.globalAlpha = 1;
    drawSkinButton();
    drawAudioButtons();
  }

  function drawShop() {
    var u = q;
    ctx.fillStyle = 'rgba(20,12,6,0.6)'; ctx.fillRect(0, 0, W, H);
    addBtn(0, 0, W, H, function () { /* swallow taps outside the panel */ });
    var pw = Math.min(W - 24 * u, 330 * u), ph = Math.min(H - 24 * u, 400 * u);
    var px = cx - pw / 2, py = H / 2 - ph / 2;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; rr(px, py + 7 * u, pw, ph, 26 * u); ctx.fill();
    ctx.fillStyle = '#fff3d6'; rr(px, py, pw, ph, 26 * u); ctx.fill();
    ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 4 * u; ctx.stroke();

    // wallet
    drawGem(px + 34 * u, py + 36 * u, 1.3 * u);
    txt(save.gems, px + 54 * u, py + 38 * u, 24 * u, '#a8693a', 'left');
    // close
    var cs = 48 * u, cxb = px + pw - cs - 12 * u, cyb = py + 12 * u;
    ctx.fillStyle = '#e2483c'; rr(cxb, cyb, cs, cs, 14 * u); ctx.fill(); ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 3 * u; ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5 * u; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cxb + 15 * u, cyb + 15 * u); ctx.lineTo(cxb + cs - 15 * u, cyb + cs - 15 * u);
    ctx.moveTo(cxb + cs - 15 * u, cyb + 15 * u); ctx.lineTo(cxb + 15 * u, cyb + cs - 15 * u); ctx.stroke();
    ctx.lineCap = 'butt';
    addBtn(cxb - 6 * u, cyb - 6 * u, cs + 12 * u, cs + 12 * u, closeShop);

    // tabs: miners / pickaxes
    var ts = 46 * u, ty = py + 13 * u, t;
    for (t = 0; t < 2; t++) {
      var tx = cx - ts - 3 * u + t * (ts + 6 * u) + 14 * u, on = shopTab === t;
      ctx.fillStyle = on ? '#ffffff' : '#e6d4b0'; rr(tx, ty, ts, ts, 13 * u); ctx.fill();
      ctx.strokeStyle = '#3a2416'; ctx.lineWidth = (on ? 3.5 : 2) * u; ctx.stroke();
      ctx.save(); ctx.beginPath(); rr(tx, ty, ts, ts, 13 * u); ctx.clip();
      ctx.globalAlpha = on ? 1 : 0.6;
      if (t === 0) drawMiner(tx + ts * 0.46, ty + ts * 1.3, 1, SKINS[save.skin] || SKINS[0], 0.5 * u, { swing: 1, t: 0, acc: (SKINS[save.skin] || SKINS[0]).acc, dead: '' });
      else drawPick(tx + ts * 0.5, ty + ts * 0.54, 0.72 * u, PICKS[save.pk], -0.75);
      ctx.restore(); ctx.globalAlpha = 1;
      addBtn(tx - 3 * u, ty - 4 * u, ts + 6 * u, ts + 8 * u, t === 0 ? function () { setShopTab(0); } : function () { setShopTab(1); });
    }

    // preview
    var picks = shopTab === 1, count = picks ? PICKS.length : SKINS.length, i;
    var skin = SKINS[picks ? save.skin : shopIdx] || SKINS[0], pick = PICKS[picks ? shopIdx : save.pk];
    var owned = picks ? save.pkOwn.indexOf(shopIdx) >= 0 : save.owned.indexOf(shopIdx) >= 0;
    var midY = py + ph * 0.5;
    ctx.fillStyle = picks ? '#e9e2ff' : '#ffe1a0'; circ(cx, midY - 22 * u, 78 * u); ctx.fill();
    if (picks) drawPick(cx - 6 * u, midY - 20 * u + Math.sin(tGlobal * 2.4) * 4 * u, 2.7 * u, pick, -0.75 + Math.sin(tGlobal * 1.6) * 0.1);
    else drawMiner(cx - 6 * u, midY + 58 * u, 1, skin, 1.4 * u, { swing: (tGlobal * 1.2) % 2, t: tGlobal, acc: skin.acc, dead: '', pick: pick });
    if (!owned) { ctx.fillStyle = 'rgba(255,243,214,0.35)'; circ(cx, midY - 22 * u, 78 * u); ctx.fill(); }
    // dots
    for (i = 0; i < count; i++) {
      var has = picks ? save.pkOwn.indexOf(i) >= 0 : save.owned.indexOf(i) >= 0;
      ctx.fillStyle = i === shopIdx ? '#3a2416' : (has ? '#5fd04a' : '#d8c29a');
      circ(cx + (i - (count - 1) / 2) * 16 * u, midY + 72 * u, (i === shopIdx ? 5 : 4) * u); ctx.fill();
    }
    // arrows
    var as = 54 * u;
    [[-1, px + 12 * u], [1, px + pw - as - 12 * u]].forEach(function (a) {
      var ax = a[1], ay = midY - 22 * u - as / 2;
      ctx.fillStyle = '#ffffff'; rr(ax, ay, as, as, 16 * u); ctx.fill(); ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 3 * u; ctx.stroke();
      ctx.fillStyle = '#3a2416'; ctx.beginPath();
      ctx.moveTo(ax + as / 2 + a[0] * 12 * u, ay + as / 2); ctx.lineTo(ax + as / 2 - a[0] * 8 * u, ay + as / 2 - 13 * u); ctx.lineTo(ax + as / 2 - a[0] * 8 * u, ay + as / 2 + 13 * u);
      ctx.closePath(); ctx.fill();
      addBtn(ax - 6 * u, ay - 10 * u, as + 12 * u, as + 20 * u, function () { shopMove(a[0]); });
    });
    // action button
    var bw = pw - 44 * u, bh = 62 * u, bx = cx - bw / 2, by = py + ph - bh - 20 * u;
    if (picks && !owned) {
      // Watch-an-ad progress: one pip per ad, e.g. 2/5.
      var need = pick.ads, got = Math.min(need, save.pkAds[shopIdx] | 0), py2 = midY + 96 * u;
      if (shopMsgT > 0) txt(L.noad, cx, py2, 18 * u, '#b8521c', 'center', null, bw);
      else {
        for (i = 0; i < need; i++) {
          var pxp = cx + (i - (need - 1) / 2) * 15 * u;
          ctx.fillStyle = i < got ? '#ff8a3c' : '#e6d4b0'; circ(pxp, py2, 5.5 * u); ctx.fill();
          ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 1.6 * u; ctx.stroke();
        }
      }
      var avail = rewardedAvailable();
      ctx.fillStyle = avail ? '#b8521c' : '#8a8a8a'; rr(bx, by + 6 * u, bw, bh, 20 * u); ctx.fill();
      ctx.fillStyle = !avail ? '#bdbdbd' : (adBusy ? '#e0b79c' : '#ff8a3c'); rr(bx, by, bw, bh, 20 * u); ctx.fill();
      ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 3.5 * u; ctx.stroke();
      drawAdBadge(bx + 20 * u, by + bh / 2 - 14 * u, u);
      if (adBusy) {
        for (i = 0; i < 3; i++) {
          ctx.fillStyle = '#ffffff'; ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(tGlobal * 5 - i * 0.7));
          circ(cx + 22 * u + (i - 1) * 18 * u, by + bh / 2, 5 * u); ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else {
        txt(got + '/' + need, cx + 24 * u, by + bh / 2 + 1 * u, 30 * u, '#ffffff', 'center', avail ? '#8a3a10' : '#6a6a6a', bw - 90 * u);
      }
      addBtn(bx, by, bw, bh + 6 * u, shopAction);
      return;
    }
    var can = owned || save.gems >= skin.price;
    ctx.fillStyle = can ? '#2f8a2a' : '#8a8a8a'; rr(bx, by + 6 * u, bw, bh, 20 * u); ctx.fill();
    ctx.fillStyle = can ? '#5fd04a' : '#bdbdbd'; rr(bx, by, bw, bh, 20 * u); ctx.fill();
    ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 3.5 * u; ctx.stroke();
    if (owned) {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7 * u; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 18 * u, by + bh / 2); ctx.lineTo(cx - 5 * u, by + bh / 2 + 13 * u); ctx.lineTo(cx + 20 * u, by + bh / 2 - 13 * u); ctx.stroke();
      ctx.lineCap = 'butt';
    } else {
      drawGem(cx - 30 * u, by + bh / 2 - 2 * u, 1.3 * u);
      txt(skin.price, cx - 10 * u, by + bh / 2 + 1 * u, 28 * u, '#ffffff', 'left', can ? '#2f6a2a' : '#6a6a6a');
    }
    addBtn(bx, by, bw, bh + 6 * u, shopAction);
  }

  function draw() {
    btns.length = 0;
    mixPal(BIOMES[biomeA], BIOMES[biomeB], biomeK);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.save();
    if (shake > 0.2) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    drawBackground();
    drawMine();
    drawPlayer();
    drawFront();
    drawParticles();
    ctx.restore();
    if (drillT > 0) {
      var a = 0.1 + 0.05 * Math.sin(tGlobal * 16);
      var g = ctx.createRadialGradient(cx, H / 2, Math.min(W, H) * 0.3, cx, H / 2, Math.max(W, H) * 0.75);
      g.addColorStop(0, 'rgba(255,200,40,0)'); g.addColorStop(1, 'rgba(255,170,20,' + (a * 4) + ')');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    if (flash > 0) { ctx.fillStyle = 'rgba(255,255,255,' + (flash * 0.5) + ')'; ctx.fillRect(0, 0, W, H); }
    if (state !== 'boot') drawHUD();
    if (state === 'ready') drawReady();
    else if (state === 'over') drawOver();
    if (shopOpen) drawShop();
    if (held) drawHeld();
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
    newRun();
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
      state = 'ready';
      introDone(function () { sdkTry(function () { if (YT) YT.game.gameReady(); }); });
    });
    rafId = requestAnimationFrame(frame);
  }


  boot();
})();
