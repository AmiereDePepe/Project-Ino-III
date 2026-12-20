(() => {
  'use strict';
  // Put your published ".../pub?output=csv" link from Soalan Game here so all players auto-sync
  const DEFAULT_SHEET_CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTWsKSI5PWWVC2r0tgxEbEH9R8wJfyhI6ngUq2CNJRI9D3znUBws_neii1zmEyhEJL2FW5xFM2z47mx/pub?output=csv';
  const AUTO_SYNC_INTERVAL_MS = 5 * 60 * 1000; // every 5 minutes
  let sheetSyncing = false;

  function activeSheetUrl() {
    return (S.sheetUrl && S.sheetUrl.trim()) || DEFAULT_SHEET_CSV.trim();
  }

  async function autoSyncSheet(silent = true) {
    const url = activeSheetUrl();
    if (!url || sheetSyncing || typeof window.syncGoogleSheetCsv !== 'function') return;
    sheetSyncing = true;
    try {
      const prevMath = BANK.math.length;
      const prevSci = BANK.science.length;
      const msg = await window.syncGoogleSheetCsv(url, BANK, () => {
        if (!S.sheetUrl && DEFAULT_SHEET_CSV.trim()) S.sheetUrl = DEFAULT_SHEET_CSV.trim();
        save();
      });
      const changed = BANK.math.length !== prevMath || BANK.science.length !== prevSci;
      if (!silent || changed) {
        toast('🔄 ' + msg, 3200);
      }
    } catch (e) {
      if (!silent) {
        toast('⚠️ Using saved/default questions (sheet offline).', 2800);
      }
    } finally {
      sheetSyncing = false;
    }
  }
  const CFG = window.GAME_CONFIG;
  const W = 140, H = 140, TS = 32;
  const $ = id => document.getElementById(id);
  const cv = $('c'), cx = cv.getContext('2d');
  const T = { GRASS:0, WATER:1, TREE:2, PATH:3, SAND:4, STONE:5, SOIL:6, BRIDGE:7 };

  const MODE_KEY = 'scholars-acre-mode-v1';
  function resolveMode() {
    const params = new URLSearchParams(window.location.search);
    const qMode = (params.get('mode') || '').toLowerCase();
    if (qMode === 'developer' || qMode === 'player') {
      try { localStorage.setItem(MODE_KEY, qMode); } catch (e) {}
      return qMode;
    }
    try {
      return localStorage.getItem(MODE_KEY) === 'developer' ? 'developer' : 'player';
    } catch (e) {
      return 'player';
    }
  }
  const DEV_MODE = resolveMode() === 'developer';

  function syncDeveloperChrome() {
    $('devBadge').style.display = DEV_MODE ? 'block' : 'none';
    $('btnQuestions').style.display = DEV_MODE ? 'inline-block' : 'none';
    $('btnSheets').style.display = DEV_MODE ? 'inline-block' : 'none';
  }
  syncDeveloperChrome();

  const LANG_KEY = 'scholars-acre-lang-v1';
  let LANG = 'en';
  try {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === 'en' || savedLang === 'ms') LANG = savedLang;
  } catch (e) {}

  // ---- Extra translations live here so config.js never has to change ----
  const EXTRA_I18N = {
    en: {
      leaveQuiz: '✖ Leave', quizLeft: 'You left the quiz. Your progress is saved, so come back any time!',
      quizQ: 'Question {n} / {total}', quizResume: 'Continuing from question {n} of {total}.',
      typeAnswerTitle: '🔒 Work it out and type your answer to open the choices',
      typeAnswerPh: 'Type your answer (e.g. 44000)', checkBtn: 'Check',
      msgNaN: 'Please type a number first.',
      msgFar: '❌ Not even close. Try again!',
      msgNear: '🔥 Very close, but not yet! The choices are open now, so pick the exact one.',
      msgExact: '✅ That is it! The choices are open, so pick your answer.',
      finishRound: 'Finish round', roundDone: '🎉 Round complete!', roundScore: 'You answered {right} of {total} correctly.', playAgain: 'Play again',
      equipped: 'Equipped: {tool}', handsFree: 'Hands free. Press the same number again to equip it.',
      nothingEquipped: 'Nothing equipped. Press 1-4 to equip a tool or seeds.',
      navBtn: '🧭 Arrow', navOn: 'Quest arrows ON', navOff: 'Quest arrows OFF',
      navRipe: 'Ripe crop', navGrowing: 'Your crops', navSoil: 'Tilled soil', navDry: 'Soil to water',
      libNotesToggleCourses: '📚 Courses & Notes',
      libNotesToggleNotes: '📖 View PDF Notes',
      allCoursesBtn: '📚 All Courses',
      coursesTitle: 'Library Courses',
      openPdfNewTab: 'Open PDF in New Tab',
      noPdfYet: 'No PDF attached for this course yet.'
    },
    ms: {
      leaveQuiz: '✖ Keluar', quizLeft: 'Anda keluar dari kuiz. Kemajuan anda disimpan, jadi datanglah semula bila-bila masa!',
      quizQ: 'Soalan {n} / {total}', quizResume: 'Menyambung dari soalan {n} daripada {total}.',
      typeAnswerTitle: '🔒 Kira dan taip jawapan anda untuk membuka pilihan jawapan',
      typeAnswerPh: 'Taip jawapan anda (cth. 44000)', checkBtn: 'Semak',
      msgNaN: 'Sila taip nombor dahulu.',
      msgFar: '❌ Jauh sekali. Cuba lagi!',
      msgNear: '🔥 Hampir tepat, tetapi belum lagi! Pilihan jawapan sudah dibuka, jadi pilih yang tepat.',
      msgExact: '✅ Betul! Pilihan jawapan sudah dibuka, jadi pilih jawapan anda.',
      finishRound: 'Tamat pusingan', roundDone: '🎉 Pusingan selesai!', roundScore: 'Anda menjawab {right} daripada {total} dengan betul.', playAgain: 'Main lagi',
      equipped: 'Dipegang: {tool}', handsFree: 'Tangan kosong. Tekan nombor yang sama lagi untuk memegangnya.',
      nothingEquipped: 'Tiada yang dipegang. Tekan 1-4 untuk memegang alat atau benih.',
      navBtn: '🧭 Anak panah', navOn: 'Anak panah misi HIDUP', navOff: 'Anak panah misi MATI',
      navRipe: 'Tanaman masak', navGrowing: 'Tanaman anda', navSoil: 'Tanah dicangkul', navDry: 'Tanah untuk disiram',
      libNotesToggleCourses: '📚 Kursus & Nota',
      libNotesToggleNotes: '📖 Lihat Nota PDF',
      allCoursesBtn: '📚 Semua Kursus',
      coursesTitle: 'Kursus Perpustakaan',
      openPdfNewTab: 'Buka PDF di Tab Baharu',
      noPdfYet: 'Tiada fail PDF untuk kursus ini lagi.'
    }
  };
  function trL(lang, key, vars) {
    const pick = (D, l) => D && D[l] && D[l][key];
    let str = pick(CFG.I18N, lang) || pick(EXTRA_I18N, lang) || pick(CFG.I18N, 'en') || pick(EXTRA_I18N, 'en') || key;
    if (vars) {
      for (const k in vars) str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
    }
    return str;
  }
  function tr(key, vars) { return trL(LANG, key, vars); }
  const sText = obj => (typeof obj === 'string' ? obj : (obj[LANG] || obj.en));

  function isFS() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function updateFSBtn() {
    const b = $('fsBtn');
    if (!document.fullscreenEnabled && !document.webkitFullscreenEnabled) { b.style.display = 'none'; return; }
    b.textContent = isFS() ? tr('exitFs') : tr('fullscreen');
  }
  async function toggleFS() {
    try {
      if (!isFS()) {
        const el = document.documentElement;
        if (el.requestFullscreen) await el.requestFullscreen();
        else if (el.webkitRequestFullscreen) await el.webkitRequestFullscreen();
      } else {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
      }
    } catch (e) {}
    updateFSBtn();
    setTimeout(resize, 60);
  }
  $('fsBtn').addEventListener('click', toggleFS);
  document.addEventListener('fullscreenchange', () => { updateFSBtn(); resize(); });
  document.addEventListener('webkitfullscreenchange', () => { updateFSBtn(); resize(); });

  const { SUBJ, ORDER, LEVELS, BDEFS, FACTS, DEFAULT_BANK, SKIN_TONES, HAIR_COLS, SHIRT_COLS, HATS, defaultSkin, defaultMissions } = CFG;
  let BANK = JSON.parse(JSON.stringify(DEFAULT_BANK));

  function hash(x, y, s) {
    let h = (x * 374761393 + y * 668265263 + s * 1442695041) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  function vnoise(x, y, s) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function fbm(x, y, s) { return vnoise(x, y, s) * .55 + vnoise(x * 2, y * 2, s + 1) * .3 + vnoise(x * 4, y * 4, s + 2) * .15; }

  const tiles = new Uint8Array(W * H), deco = new Uint8Array(W * H), occ = new Uint8Array(W * H), wet = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const k = y * W + x, d = Math.hypot(x - 70, y - 72) / 72;
      const e = fbm(x * .07, y * .07, 7) - Math.pow(d, 3) * .55 + .12, m = fbm(x * .09 + 50, y * .09 + 50, 11);
      let t = T.GRASS;
      if (e < .30) t = T.WATER;
      else if (e < .345) t = T.SAND;
      else if (e > .72) t = T.STONE;
      else if (m > .55 && hash(x, y, 3) < .6) t = T.TREE;
      else if (hash(x, y, 5) < .035) deco[k] = 1 + ((hash(x, y, 6) * 4) | 0);
      tiles[k] = t;
    }
  }
  const BLD = BDEFS.map((b, i) => ({ ...b, i, dx:b.x + (b.w >> 1), dy:b.y + b.h }));
  function setGrass(x, y) {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const k = y * W + x;
    tiles[k] = T.GRASS;
    deco[k] = 0;
  }
  for (let y = 64; y <= 86; y++) for (let x = 54; x <= 84; x++) setGrass(x, y);
  for (const b of BLD) {
    for (let y = b.y - 2; y <= b.y + b.h + 2; y++) for (let x = b.x - 3; x <= b.x + b.w + 2; x++) setGrass(x, y);
    for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) occ[y * W + x] = b.i + 1;
  }
  function carve(x, y) {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const k = y * W + x;
    if (occ[k]) return;
    tiles[k] = tiles[k] === T.WATER ? T.BRIDGE : T.PATH;
    deco[k] = 0;
  }
  function carveH(y, x0, x1) { for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) { carve(x, y); carve(x, y + 1); } }
  function carveV(x, y0, y1) { for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) { carve(x, y); carve(x + 1, y); } }
  const HUBX = 68, HUBY = 66;
  carveV(HUBX, 65, HUBY + 1);
  for (const b of BLD) {
    if (b.id === 'home') continue;
    if (b.y < HUBY - 2) { carveH(HUBY, HUBX, b.dx); carveV(b.dx, b.dy, HUBY); }
    else { const c = b.rx || b.x - 3; carveH(HUBY, HUBX, c); carveV(c, HUBY, b.dy); carveH(b.dy, c, b.dx); }
  }

  const defaults = () => ({
    playerName: '', skin: defaultSkin(), sheetUrl: '',
    day: 1, min: 360, coins: 30, kp: 0, level: 1, energy: 100,
    seeds: { math:4, science:4 }, fruits: { math:0, science:0 },
    crops: {}, tool: 0, px: (HUBX + .5) * TS, py: 68.5 * TS, dir: 'd', streak: 0, rain: false,
    prog: { harvest:0, math_ok:0, sci_ok:0, water:0 },
    activeMissionId: 'm1', missions: defaultMissions(),
    nav:true, seenQ:{ math:[], science:[] }, quizzes:{}
  });
  let S = defaults();
  const maxEn = () => 80 + S.level * 20;
  const KEY = 'scholars-acre-y4-v1';
  const DV = { u:[0,-1], d:[0,1], l:[-1,0], r:[1,0] };
  const NPCS = [], FX = [];
  let started = false, modalOpen = false, keyHook = null, useHeld = false, useCd = 0, nearB = null, fade = 0, hudT = 0, saveT = 0;
  const down = new Set(), tdir = { up:0, down:0, left:0, right:0 };
  const cam = { x:0, y:0 };
  let navTargets = [], navBtn = null;

  function escapeHtml(s) {
    return String(s || '')
      .replace(/\x26/g, String.fromCharCode(38, 97, 109, 112, 59))
      .replace(/\x3c/g, String.fromCharCode(38, 108, 116, 59))
      .replace(/\x3e/g, String.fromCharCode(38, 103, 116, 59))
      .replace(/\x22/g, String.fromCharCode(38, 113, 117, 111, 116, 59))
      .replace(/\x27/g, String.fromCharCode(38, 35, 51, 57, 59));
  }
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function fmtTime() {
    const h = Math.floor(S.min / 60), m = Math.floor(S.min % 60);
    const ap = h >= 12 && h < 24 ? 'PM' : 'AM';
    const hh = h % 12 === 0 ? 12 : h % 12;
    return hh + ':' + String(m).padStart(2, '0') + ' ' + ap;
  }
  let tt = 0;
  function toast(m, ms = 3000) {
    const t = $('toast');
    t.textContent = m;
    t.classList.add('on');
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove('on'), ms);
  }
  function fx(x, y, txt, col) { FX.push({ x, y, t:1.3, txt, col:col || '#fff' }); }
  function stageOf(c) { const g = SUBJ[c.s].grow; return c.p >= g ? 3 : c.p >= g * .66 ? 2 : c.p > 0 ? 1 : 0; }
  function spend(n) {
    if (S.energy < n) { toast(tr('tooTired')); return false; }
    S.energy -= n;
    return true;
  }

  function applyLanguageChrome() {
    $('btnLang').textContent = LANG === 'ms' ? '🌐 BM' : '🌐 EN';
    $('lblCoins').textContent = tr('coins');
    $('lblKp').textContent = tr('knowledge');
    $('lblEn').textContent = tr('energy');
    $('btnSkin').textContent = '👕 ' + tr('skin');
    $('btnMissions').textContent = '🎯 ' + tr('missions');
    $('btnQuestions').textContent = '🛠 ' + tr('questions');
    $('btnSheets').textContent = '📊 ' + tr('sheet');
    $('devBadge').textContent = tr('devBadge');
    $('bUse').textContent = tr('use');
    $('bTalk').textContent = tr('talk');
    updateNavBtn();
    updateFSBtn();
  }
  function setLanguage(nextLang, silent) {
    LANG = nextLang === 'ms' ? 'ms' : 'en';
    try { localStorage.setItem(LANG_KEY, LANG); } catch (e) {}
    document.documentElement.lang = LANG;
    applyLanguageChrome();
    buildHotbar();
    refresh();
    if (!silent) toast(tr('langChanged'));
  }
  $('btnLang').addEventListener('click', () => {
    setLanguage(LANG === 'en' ? 'ms' : 'en', false);
    if (!started && modalOpen) intro();
  });

  function getTrackedMission() {
    return S.missions.find(m => m.id === S.activeMissionId && !m.done) || S.missions.find(m => !m.done) || S.missions[0] || null;
  }
  function selectMission(id) {
    const found = S.missions.find(m => m.id === id);
    if (!found) return;
    S.activeMissionId = found.id;
    save(); refresh();
    toast(tr('trackingMission', { title: sText(found.title) }));
    openMissionBoard();
  }
  function checkMissions() {
    let completedNow = false;
    for (const m of S.missions) {
      if (m.done) continue;
      if ((S.prog[m.type] || 0) >= m.target) {
        m.done = true;
        S.coins += m.rewardCoins;
        S.kp += m.rewardKp;
        completedNow = true;
        window.beep(660, .1);
        setTimeout(() => window.beep(880, .15), 100);
        toast(tr('missionComplete', { title: sText(m.title), coins: m.rewardCoins, kp: m.rewardKp }), 4200);
      }
    }
    const nextOpen = S.missions.find(m => !m.done);
    if (nextOpen && (!S.activeMissionId || S.missions.find(m => m.id === S.activeMissionId)?.done)) {
      S.activeMissionId = nextOpen.id;
    }
    if (completedNow) { save(); refresh(); }
  }

  function buildHotbar() {
    const hb = $('hotbar');
    hb.innerHTML = '';
    for (let i = 0; i < 4; i++) {
      const b = document.createElement('button');
      b.className = 'slot';
      b.type = 'button';
      if (i === 0) b.innerHTML = `<span class="k">1</span><span class="n">${escapeHtml(tr('hoe'))}</span>`;
      else if (i === 1) b.innerHTML = `<span class="k">2</span><span class="n">${escapeHtml(tr('can'))}</span>`;
      else {
        const s = ORDER[i - 2];
        b.innerHTML = `<span class="k">${i + 1}</span><span class="sw" style="background:${SUBJ[s].col}"></span><span class="c"></span>`;
      }
      b.addEventListener('click', () => { selectSlot(i); b.blur(); });
      hb.appendChild(b);
    }
  }
  function toolName(i) { return i === 0 ? tr('hoe') : i === 1 ? tr('can') : sText(SUBJ[ORDER[i - 2]].crop); }
  function selectSlot(i) {
    if (i < 0 || i > 3) return;
    if (S.tool === i) { S.tool = -1; toast(tr('handsFree'), 1700); }
    else { S.tool = i; toast(tr('equipped', { tool:toolName(i) }), 1300); }
    refresh();
  }
  function refresh() {
    const me = maxEn();
    $('sPlayer').textContent = S.playerName || 'Scholar';
    $('sDayTime').textContent = `${tr('day')} ${S.day} · ${fmtTime()}`;
    $('sCoins').textContent = Math.floor(S.coins);
    $('sKp').textContent = S.kp;
    $('sEn').textContent = Math.ceil(S.energy) + '/' + me;
    $('enBar').style.width = Math.max(0, 100 * S.energy / me) + '%';
    $('enBar').style.background = S.energy / me < .25 ? 'var(--bad)' : 'var(--leaf)';
    const N = LEVELS[S.level];
    const fr = ORDER.filter(s => S.fruits[s] > 0).map(s => `${sText(SUBJ[s].short)} ${S.fruits[s]}`).join(' · ') || tr('noneYet');
    const nextLine = N ? `${tr('next')}: ${N.cost} ${tr('coins').toLowerCase()}, ${N.kp} KP` : tr('maxLevel');
    $('goal').innerHTML = `${escapeHtml(sText(LEVELS[S.level - 1].name))} (Lv ${S.level}/5)<br>${escapeHtml(nextLine)}<br>${escapeHtml(tr('harvest'))}: ${escapeHtml(fr)}`;

    const doneCnt = S.missions.filter(m => m.done).length;
    const tracked = getTrackedMission();
    if (tracked && !tracked.done) {
      const cur = Math.min(tracked.target, S.prog[tracked.type] || 0);
      $('missionHud').textContent = `🎯 ${sText(tracked.title)} (${cur}/${tracked.target}) · ${doneCnt}/${S.missions.length}`;
    } else {
      $('missionHud').textContent = `🎯 ${tr('missions')}: ${doneCnt}/${S.missions.length}`;
    }

    [...$('hotbar').children].forEach((b, i) => {
      b.classList.toggle('on', i === S.tool);
      if (i >= 2) { const s = ORDER[i - 2]; b.querySelector('.c').textContent = S.seeds[s]; }
    });
  }

  function openModal(html, btns, opts) {
    opts = opts || {};
    const c = $('card');
    c.innerHTML = html;
    const wrap = document.createElement('div');
    wrap.className = 'btns';
    const mk = b => {
      const e = document.createElement('button');
      e.type = 'button';
      e.className = 'btn ' + (b.cls || '');
      e.textContent = b.t;
      e.disabled = !!b.off;
      e.addEventListener('click', b.fn);
      return e;
    };
    (btns || []).forEach(b => {
      if (b.row) {
        const r = document.createElement('div'); r.className = 'rowb';
        const l = document.createElement('span'); l.style.cssText = 'flex:1;font-size:13px'; l.textContent = b.row.label;
        r.appendChild(l);
        b.row.btns.forEach(x => r.appendChild(mk(x)));
        wrap.appendChild(r);
      } else {
        wrap.appendChild(mk(b));
      }
    });
    c.appendChild(wrap);
    $('modal').hidden = false;
    modalOpen = true;
    keyHook = opts.key || null;
    down.clear();
    useHeld = false;
    const first = wrap.querySelector('button:not(:disabled)');
    if (first && !opts.noFocus) first.focus({ preventScroll:true });
  }
  function closeModal() {
    if (!started && !S.playerName.trim()) return;
    $('modal').hidden = true;
    modalOpen = false;
    keyHook = null;
    down.clear();
  }

  function newDay(forced) {
    for (const k in S.crops) { const c = S.crops[k]; if (wet[k] && c.p < SUBJ[c.s].grow) c.p++; }
    wet.fill(0);
    S.day++; S.min = 360; S.streak = 0; S.rain = Math.random() < .2;
    S.energy = maxEn() * (forced ? .65 : 1);
    if (S.rain) for (const k in S.crops) wet[k] = 1;
    fade = 1.4;
    save(); refresh();
    toast(tr(S.rain ? 'newDayRain' : 'newDaySun', { day: S.day }), 3600);
  }
  function save() {
    try {
      const soil = [];
      for (let i = 0; i < tiles.length; i++) if (tiles[i] === T.SOIL) soil.push(i);
      localStorage.setItem(KEY, JSON.stringify({ S, soil, customBank:BANK }));
    } catch (e) {}
  }
  function loadSave() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      const d = JSON.parse(raw);
      return d && d.S ? d : null;
    } catch (e) { return null; }
  }
  function applySave(d) {
    S = Object.assign(defaults(), d.S);
    S.quizzes = S.quizzes || {};
    S.seenQ = Object.assign({ math:[], science:[] }, S.seenQ);
    S.seeds = Object.assign(defaults().seeds, d.S.seeds);
    S.fruits = Object.assign(defaults().fruits, d.S.fruits);
    S.skin = Object.assign(defaultSkin(), d.S.skin);
    S.prog = Object.assign(defaults().prog, d.S.prog);
    if (Array.isArray(d.S.missions) && d.S.missions.length) S.missions = d.S.missions;
    if (!S.activeMissionId && S.missions[0]) S.activeMissionId = S.missions[0].id;
    if (d.customBank && Array.isArray(d.customBank.math) && Array.isArray(d.customBank.science)) BANK = d.customBank;
    (d.soil || []).forEach(i => { if (tiles[i] === T.GRASS) tiles[i] = T.SOIL; });
    if (S.rain) for (const k in S.crops) wet[k] = 1;
  }

  function blockedTile(tx, ty) {
    if (tx < 0 || ty < 0 || tx >= W || ty >= H) return true;
    const k = ty * W + tx, t = tiles[k];
    return t === T.WATER || t === T.TREE || t === T.STONE || occ[k] > 0;
  }
  const blockedPx = (x, y) => blockedTile(Math.floor(x / TS), Math.floor(y / TS));
  function canStand(x, y) {
    const r = 8;
    return !(blockedPx(x - r, y - 4) || blockedPx(x + r, y - 4) || blockedPx(x - r, y + 6) || blockedPx(x + r, y + 6));
  }
  function target() { const d = DV[S.dir]; return [Math.floor(S.px / TS) + d[0], Math.floor((S.py - 2) / TS) + d[1]]; }

  function useTool() {
    if (modalOpen || !started) return;
    const [tx, ty] = target();
    if (tx < 0 || ty < 0 || tx >= W || ty >= H) return;
    const k = ty * W + tx, c = S.crops[k], t = tiles[k], cxp = (tx + .5) * TS, cyp = ty * TS;
    if (c && stageOf(c) === 3) {
      if (!spend(1)) return;
      S.fruits[c.s]++; S.kp++; delete S.crops[k];
      S.prog.harvest = (S.prog.harvest || 0) + 1;
      fx(cxp, cyp, '+1 ' + sText(SUBJ[c.s].crop), SUBJ[c.s].col);
      window.beep(700, .1);
      checkMissions(); refresh(); return;
    }
    if (S.tool < 0) { toast(tr('nothingEquipped')); return; }
    if (S.tool === 0) {
      if (occ[k]) { toast(tr('hoeOpenGrass')); return; }
      if (t === T.GRASS) { if (!spend(3)) return; tiles[k] = T.SOIL; deco[k] = 0; window.beep(180, .06, 'triangle'); refresh(); }
      else if (t === T.SOIL) toast(tr('alreadyTilled'));
      else toast(tr('onlyTillGrass'));
    } else if (S.tool === 1) {
      if (t === T.SOIL) {
        if (wet[k]) { toast(tr('alreadyWatered')); return; }
        if (!spend(1.5)) return;
        wet[k] = 1; S.prog.water = (S.prog.water || 0) + 1; window.beep(300, .07, 'sine', .04);
        checkMissions(); refresh();
      } else toast(tr('waterSoilOnly'));
    } else {
      const s = ORDER[S.tool - 2];
      if (!s) return;
      if (t !== T.SOIL) { toast(tr('plantSoilOnly')); return; }
      if (c) { toast(tr('alreadyGrowing')); return; }
      if (S.seeds[s] <= 0) { toast(tr('noSeeds', { crop: sText(SUBJ[s].crop) })); return; }
      if (!spend(1)) return;
      S.seeds[s]--; S.crops[k] = { s:s, p:0 }; window.beep(420, .06, 'triangle'); refresh();
    }
  }

  function nearBuilding() {
    let best = null, bd = 1e9;
    for (const b of BLD) {
      const x0 = b.x * TS, y0 = b.y * TS, x1 = (b.x + b.w) * TS, y1 = (b.y + b.h) * TS;
      const qx = Math.max(x0, Math.min(S.px, x1)), qy = Math.max(y0, Math.min(S.py, y1));
      const d = Math.hypot(S.px - qx, S.py - qy);
      if (d < TS * 1.7 && d < bd) { bd = d; best = b; }
    }
    return best;
  }
  function interact() {
    if (!started || modalOpen) return;
    const b = nearBuilding();
    if (b) { window.beep(500, .06); openBuilding(b); return; }
    for (const n of NPCS) {
      if (Math.hypot(n.x - S.px, n.y - S.py) < TS * 1.6) {
        const fList = FACTS[LANG] || FACTS.en;
        let m = tr('classmate') + ': ' + fList[Math.random() * fList.length | 0];
        if (Math.random() < .2) { S.coins += 3; m += ` (+3 ${tr('coins').toLowerCase()})`; refresh(); }
        toast(m, 4200); return;
      }
    }
    toast(tr('interactHint'));
  }
  function openBuilding(b) {
    if (b.kind === 'home') openHome();
    else if (b.kind === 'school') openSchool();
    else if (b.kind === 'library') openLibrary();
    else if (b.kind === 'missions') openMissionBoard();
    else openSubject(b);
  }
  function openHome() {
    openModal(`<h2>${escapeHtml(tr('homeTitle'))}</h2><p>${escapeHtml(tr('homeDesc', { name: S.playerName, day: S.day, time: fmtTime() }))}</p>`, [
      { t:tr('sleepBtn'), cls:'go', fn:() => { closeModal(); newDay(false); } },
      { t:tr('seedShopBtn'), fn:openShop },
      { t:tr('skinBtn'), fn:openSkinModal },
      { t:tr('leave'), fn:closeModal }
    ]);
  }
  function buy(s, n) { const c = SUBJ[s].cost * n; if (S.coins < c) return; S.coins -= c; S.seeds[s] += n; window.beep(520); refresh(); openShop(); }
  function openShop() {
    const rows = ORDER.map(s => {
      const d = SUBJ[s];
      return { row:{ label:tr('seedRow', { crop:sText(d.crop), cost:d.cost, own:S.seeds[s], grow:d.grow }), btns:[
        { t:tr('buy1'), off:S.coins < d.cost, fn:() => buy(s, 1) },
        { t:tr('buy5'), off:S.coins < d.cost * 5, fn:() => buy(s, 5) }
      ]}};
    });
    openModal(`<h2>${escapeHtml(tr('seedShopTitle'))}</h2><p>${escapeHtml(tr('seedShopDesc', { coins: Math.floor(S.coins) }))}</p>`,
      rows.concat([{ t:tr('back'), fn:openHome }]), { noFocus:true });
  }
  function sellAll(mult, only) {
    let total = 0;
    for (const s of ORDER) { if (only && s !== only) continue; total += Math.round(S.fruits[s] * SUBJ[s].price * mult); S.fruits[s] = 0; }
    S.coins += total; window.beep(880, .12); refresh(); return total;
  }
  function openSubject(b) {
    const s = SUBJ[b.subj], n = S.fruits[b.subj], price = Math.round(s.price * 1.25);
    openModal(`<h2>${escapeHtml(sText(b.name))}</h2><p>${escapeHtml(tr('subjDesc', { subj: sText(s.short), fruit: sText(s.fruit).toLowerCase() }))}</p>`, [
      { t:tr('takeQuizBtn', { subj: sText(s.name) }), cls:'go', fn:() => startQuiz(b.subj) },
      { t:tr('sellBonusBtn', { n, fruit: sText(s.fruit), price }), off:n < 1, fn:() => { const g = sellAll(1.25, b.subj); toast(tr('soldFor', { coins: g })); openSubject(b); } },
      { t:tr('leave'), fn:closeModal }
    ]);
  }
  function getLibraryCourses() {
    return Array.isArray(CFG.LIBRARY_COURSES) ? CFG.LIBRARY_COURSES : [];
  }
  const slideCache = new Map();
  let slideIdx = 0;
  let slideZoom = 1;

  async function renderPdfToSlides(pdfUrl) {
    if (slideCache.has(pdfUrl)) return slideCache.get(pdfUrl);
    const pdfjsLib = window.pdfjsLib;
    if (!pdfjsLib) return [];
    if (pdfjsLib.GlobalWorkerOptions && !pdfjsLib.GlobalWorkerOptions.workerSrc) {
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.js';
    }
    const doc = await pdfjsLib.getDocument(pdfUrl).promise;
    const urls = [];
    for (let p = 1; p <= doc.numPages; p++) {
      const page = await doc.getPage(p);
      const viewport = page.getViewport({ scale: 1.6 });
      const c = document.createElement('canvas');
      c.width = viewport.width;
      c.height = viewport.height;
      await page.render({ canvasContext: c.getContext('2d'), viewport }).promise;
      urls.push(c.toDataURL('image/png'));
    }
    slideCache.set(pdfUrl, urls);
    return urls;
  }

  function openLibraryCoursesNotes(stage = 'courses', courseId = null, nextSlide = 0) {
    const courses = getLibraryCourses();
    const activeCourse = courses.find(c => c.id === courseId) || courses[0] || null;

    if (stage === 'notes' && activeCourse) {
      const pdfUrl = activeCourse.pdfUrl || '';
      const switcherHtml = courses.map(c => {
        const on = c.id === activeCourse.id ? 'on' : '';
        return `<button type="button" class="pillOpt ${on}" data-course-note="${escapeHtml(c.id)}">${escapeHtml(sText(c.title))}</button>`;
      }).join('');

      const btns = [
        { t: tr('allCoursesBtn'), fn: () => { slideIdx = 0; slideZoom = 1; openLibraryCoursesNotes('courses', activeCourse.id); } }
      ];
      if (pdfUrl) {
        btns.push({ t: tr('openPdfNewTab'), fn: () => window.open(pdfUrl, '_blank', 'noopener') });
      }
      btns.push({ t: tr('back'), fn: openLibrary }, { t: tr('leave'), fn: closeModal });

      openModal(
        `<h2>${escapeHtml(sText(activeCourse.title))}</h2>
         <div class="swatchRow">${switcherHtml}</div>
         <div id="slideStage" style="position:relative;background:#0b1b1e;border:1px solid var(--line);border-radius:8px;padding:10px;display:grid;gap:8px;place-items:center">
           <div id="slideViewport" style="width:100%;max-height:54dvh;overflow:auto;display:flex;justify-content:center;align-items:flex-start;border-radius:6px">
             <div id="slideStatus" style="padding:36px 12px;color:var(--muted);font-size:13px">Loading slide…</div>
           </div>
           <div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px">
             <button type="button" id="slidePrev" class="btn" style="padding:6px 12px">← Prev</button>
             <span id="slideCounter" class="tag" style="margin:0">1 / 1</span>
             <div style="display:flex;gap:6px">
               <button type="button" id="slideZoom" class="btn" style="padding:6px 10px">100%</button>
               <button type="button" id="slideNext" class="btn go" style="padding:6px 12px">Next →</button>
             </div>
           </div>
         </div>`,
        btns,
        { noFocus: true }
      );

      $('card').querySelectorAll('[data-course-note]').forEach(btn => {
        btn.addEventListener('click', () => {
          slideIdx = 0;
          slideZoom = 1;
          openLibraryCoursesNotes('notes', btn.dataset.courseNote, 0);
        });
      });

      (async () => {
        let slides = Array.isArray(activeCourse.slides) && activeCourse.slides.length
          ? activeCourse.slides.slice()
          : [];
        if (!slides.length && pdfUrl) {
          try { slides = await renderPdfToSlides(pdfUrl); } catch (e) { slides = []; }
        }
        const vp = $('slideViewport');
        const counter = $('slideCounter');
        const prevBtn = $('slidePrev');
        const nextBtn = $('slideNext');
        const zoomBtn = $('slideZoom');
        if (!vp || !counter) return;

        if (!slides.length) {
          vp.innerHTML = `<div style="padding:24px;color:var(--muted)">${escapeHtml(tr('noPdfYet'))}</div>`;
          counter.textContent = '0 / 0';
          prevBtn.disabled = nextBtn.disabled = true;
          return;
        }

        slideIdx = Math.max(0, Math.min(nextSlide, slides.length - 1));
        const paintSlide = () => {
          counter.textContent = `${slideIdx + 1} / ${slides.length}`;
          zoomBtn.textContent = `${Math.round(slideZoom * 100)}%`;
          prevBtn.disabled = slideIdx === 0;
          nextBtn.disabled = slideIdx === slides.length - 1;
          vp.innerHTML = `<img src="${escapeHtml(slides[slideIdx])}" alt="${escapeHtml(sText(activeCourse.title))}" style="display:block;max-width:${Math.round(100 * slideZoom)}%;width:${slideZoom > 1 ? Math.round(slideZoom * 100) + '%' : 'auto'};max-height:${slideZoom === 1 ? '52dvh' : 'none'};height:auto;border-radius:4px;box-shadow:0 8px 24px rgba(0,0,0,.45)">`;
        };

        prevBtn.addEventListener('click', () => { if (slideIdx > 0) { slideIdx--; paintSlide(); } });
        nextBtn.addEventListener('click', () => { if (slideIdx < slides.length - 1) { slideIdx++; paintSlide(); } });
        zoomBtn.addEventListener('click', () => {
          slideZoom = slideZoom === 1 ? 1.5 : slideZoom === 1.5 ? 2 : 1;
          paintSlide();
        });
        paintSlide();
      })();
      return;
    }

    const listHtml = courses.map(c =>
      `<button type="button" class="btn" data-open-course="${escapeHtml(c.id)}">
        <div style="font-weight:800;color:var(--gold)">${escapeHtml(sText(c.title))}</div>
        <div style="font-size:12.5px;color:var(--muted)">${escapeHtml(sText(c.desc))}</div>
      </button>`
    ).join('');

    const btns = [];
    if (activeCourse) {
      btns.push({ t: tr('libNotesToggleNotes'), cls: 'go', fn: () => openLibraryCoursesNotes('notes', activeCourse.id, 0) });
    }
    btns.push({ t: tr('back'), fn: openLibrary }, { t: tr('leave'), fn: closeModal });

    openModal(
      `<h2>${escapeHtml(tr('coursesTitle'))}</h2><div class="btns">${listHtml || '<p>No courses listed.</p>'}</div>`,
      btns,
      { noFocus: true }
    );

    $('card').querySelectorAll('[data-open-course]').forEach(btn => {
      btn.addEventListener('click', () => openLibraryCoursesNotes('notes', btn.dataset.openCourse, 0));
    });
  }
  function openLibrary() {
    const tot = ORDER.reduce((a, s) => a + S.fruits[s] * SUBJ[s].price, 0), cnt = ORDER.reduce((a, s) => a + S.fruits[s], 0);
    const btns = [
      { t:tr('libMixBtn'), cls:'go', fn:() => startQuiz('mix') },
      { t:tr('libNotesToggleCourses'), fn:() => openLibraryCoursesNotes('courses') }
    ];
    if (DEV_MODE) btns.push({ t:tr('libSheetBtn'), fn:openSheetsModal });
    btns.push({ t:tr('sellAllBtn', { cnt, tot }), off:cnt < 1, fn:() => { const g = sellAll(1, null); toast(tr('soldFor', { coins: g })); openLibrary(); } });
    btns.push({ t:tr('leave'), fn:closeModal });
    openModal(`<h2>${escapeHtml(tr('libTitle'))}</h2><p>${escapeHtml(tr('libDesc'))}</p>`, btns);
  }
  function openSchool() {
    const L = LEVELS[S.level - 1], N = LEVELS[S.level];
    let html = `<h2>${escapeHtml(sText(L.name))}</h2><p>${escapeHtml(tr('schoolDesc', { lv: S.level, cnt: NPCS.length }))}</p>`;
    const btns = [];
    if (N) {
      html += `<p>${escapeHtml(tr('schoolNext', { name: sText(N.name), cost: N.cost, kp: N.kp, coins: Math.floor(S.coins), myKp: S.kp }))}</p>`;
      btns.push({ t:tr('upgradeBtn', { name: sText(N.name) }), cls:'go', off:S.coins < N.cost || S.kp < N.kp, fn:upgrade });
    } else html += `<p>${escapeHtml(tr('schoolMax'))}</p>`;
    btns.push({ t:tr('leave'), fn:closeModal });
    openModal(html, btns);
  }
  function upgrade() {
    const N = LEVELS[S.level]; if (!N || S.coins < N.cost || S.kp < N.kp) return;
    S.coins -= N.cost; S.level++; S.energy = Math.min(maxEn(), S.energy + 20);
    spawnStudents(); window.beep(660, .15); setTimeout(() => window.beep(880, .2), 140); refresh(); save();
    if (S.level === 5) {
      openModal(`<h2>${escapeHtml(tr('uniTitle'))}</h2><p>${escapeHtml(tr('uniDesc', { name: S.playerName }))}</p>`, [{ t:tr('keepPlaying'), cls:'go', fn:closeModal }]);
    } else openSchool();
  }

  function openMissionBoard() {
    const listHtml = S.missions.map(m => {
      const cur = Math.min(m.target, S.prog[m.type] || 0);
      const isActive = !m.done && m.id === S.activeMissionId;
      const actionBtn = m.done ? '' : `<button type="button" class="chooseBtn ${isActive ? 'on' : ''}" data-pick="${escapeHtml(m.id)}">${escapeHtml(isActive ? tr('active') : tr('choose'))}</button>`;
      return `<div class="mItem ${m.done ? 'done' : ''} ${isActive ? 'activeMission' : ''}">
        <div style="flex:1;min-width:0">
          <div style="font-weight:800;color:${m.done ? 'var(--leaf)' : 'var(--chalk)'}">${m.done ? '✅' : '🎯'} ${escapeHtml(sText(m.title))}</div>
          <div style="font-size:12.5px;color:var(--muted)">${escapeHtml(sText(m.desc))} (${cur}/${m.target})</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <div style="text-align:right;font-size:12px;font-weight:800;color:var(--gold)">+${m.rewardCoins} 🪙<br>+${m.rewardKp} KP</div>
          ${actionBtn}
        </div>
      </div>`;
    }).join('');
    const btns = [];
    if (DEV_MODE) btns.push({ t:tr('createMissionBtn'), cls:'go', fn:openCreateMission });
    btns.push({ t:tr('close'), fn:closeModal });
    openModal(`<h2>${escapeHtml(tr('missionHall'))}</h2><p>${escapeHtml(DEV_MODE ? tr('missionDescDev') : tr('missionDescPlayer'))}</p><div style="display:grid;gap:6px">${listHtml}</div>`, btns, { noFocus:true });
    $('card').querySelectorAll('[data-pick]').forEach(btn => btn.addEventListener('click', () => selectMission(btn.dataset.pick)));
  }

  function openCreateMission() {
    if (!DEV_MODE) return;
    openModal(`<h2>Create a Mission / Cipta Misi</h2>
      <div style="display:grid;gap:8px">
        <label class="tag">Mission Title</label>
        <input id="mTitle" class="inp" type="text" placeholder="e.g., Master 5 Math Sums" maxlength="40">
        <label class="tag">Mission Goal Type</label>
        <select id="mType" class="inp">
          <option value="math_ok">Solve Year 4 Math Questions</option>
          <option value="sci_ok">Solve Year 4 Science Questions</option>
          <option value="harvest">Harvest Crops</option>
          <option value="water">Water Soil Tiles</option>
        </select>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <div><label class="tag">Target Count</label><input id="mTarget" class="inp" type="number" min="1" max="50" value="3"></div>
          <div><label class="tag">Coin Reward</label><input id="mCoins" class="inp" type="number" min="10" max="500" value="50"></div>
        </div>
      </div>`, [
      { t:'Save Mission', cls:'go', fn:() => {
        const title = $('mTitle').value.trim();
        const type = $('mType').value;
        const target = Math.max(1, Math.min(50, parseInt($('mTarget').value, 10) || 3));
        const rewardCoins = Math.max(10, Math.min(500, parseInt($('mCoins').value, 10) || 50));
        if (!title) return;
        const labelsEn = { math_ok:`Solve ${target} Year 4 Math question(s).`, sci_ok:`Solve ${target} Year 4 Science question(s).`, harvest:`Harvest ${target} crop(s).`, water:`Water ${target} soil tile(s).` };
        const labelsMs = { math_ok:`Selesaikan ${target} soalan Matematik Tahun 4.`, sci_ok:`Selesaikan ${target} soalan Sains Tahun 4.`, harvest:`Tuai ${target} tanaman.`, water:`Siram ${target} petak tanah.` };
        const newId = 'custom_' + Date.now();
        S.missions.push({ id:newId, title:{ en:title, ms:title }, desc:{ en:labelsEn[type], ms:labelsMs[type] }, type, target, rewardCoins, rewardKp:Math.max(1, Math.round(rewardCoins / 15)), done:false });
        S.activeMissionId = newId;
        save(); refresh(); openMissionBoard();
      }},
      { t:tr('back'), fn:openMissionBoard }
    ], { noFocus:true });
  }
  $('btnMissions').addEventListener('click', () => { if (started) openMissionBoard(); });
  $('missionHud').addEventListener('click', () => { if (started) openMissionBoard(); });

  function openDevQuestionEditor(subj = 'math') {
    if (!DEV_MODE) return;
    const list = BANK[subj] || [];
    const itemsHtml = list.map((item, i) => `
      <div class="qItem">
        <div style="flex:1;min-width:0">
          <div style="font-weight:800;font-size:13px">${i + 1}. ${escapeHtml(sText(item.q))}</div>
          <div style="font-size:12px;color:var(--leaf)">Ans: ${escapeHtml(sText(item.ans))}</div>
        </div>
        <button type="button" class="delBtn" data-del="${i}">Remove</button>
      </div>`).join('');

    openModal(`<h2>🛠 Question Manager (${subj === 'math' ? 'Year 4 Math' : 'Year 4 Science'})</h2>
      <div style="display:flex;gap:6px">
        <button type="button" id="dmMath" class="pillOpt ${subj === 'math' ? 'on' : ''}">Math (${BANK.math.length})</button>
        <button type="button" id="dmSci" class="pillOpt ${subj === 'science' ? 'on' : ''}">Science (${BANK.science.length})</button>
      </div>
      <div class="workBox" style="border-style:solid;border-color:var(--line)">
        <input id="dmQ" class="inp" type="text" placeholder="Question text (EN or BM)">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
          <input id="dmA" class="inp" type="text" placeholder="Option A (Correct)">
          <input id="dmB" class="inp" type="text" placeholder="Option B">
          <input id="dmC" class="inp" type="text" placeholder="Option C">
          <input id="dmD" class="inp" type="text" placeholder="Option D">
        </div>
        ${subj === 'math' ? '<input id="dmStep" class="inp" type="text" placeholder="Math working keyword (e.g., 15*4)">' : ''}
        <input id="dmExp" class="inp" type="text" placeholder="Explanation (optional)">
        <button type="button" id="dmAdd" class="btn go" style="text-align:center">+ Add Question</button>
      </div>
      <div style="display:grid;gap:6px;max-height:200px;overflow:auto">${itemsHtml}</div>`, [
      { t:'Reset Default Bank', fn:() => { BANK = JSON.parse(JSON.stringify(DEFAULT_BANK)); save(); openDevQuestionEditor(subj); } },
      { t:tr('close'), fn:closeModal }
    ], { noFocus:true });

    $('dmMath').addEventListener('click', () => openDevQuestionEditor('math'));
    $('dmSci').addEventListener('click', () => openDevQuestionEditor('science'));
    $('dmAdd').addEventListener('click', () => {
      const q = $('dmQ').value.trim(), a = $('dmA').value.trim(), b = $('dmB').value.trim(), c = $('dmC').value.trim(), d = $('dmD').value.trim();
      const exp = $('dmExp').value.trim() || 'Great job! / Syabas!';
      const opts = [a, b, c, d].filter(Boolean);
      if (!q || !a || opts.length < 2) return;
      const entry = { q:{ en:q, ms:q }, opts:{ en:opts, ms:opts }, ans:{ en:a, ms:a }, exp:{ en:exp, ms:exp } };
      if (subj === 'math') {
        const kw = ($('dmStep')?.value || '').trim() || a.replace(/[^0-9a-zA-Z./]/g, '') || a;
        entry.steps = [[kw]]; entry.need = 1;
        entry.tip = { en:'Tip: Show your calculation steps to unlock the choices.', ms:'Tip: Tunjukkan langkah pengiraan anda.' };
      }
      BANK[subj].push(entry); save(); openDevQuestionEditor(subj);
    });
    $('card').querySelectorAll('[data-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.del);
        if (BANK[subj].length <= 1) return;
        BANK[subj].splice(idx, 1); save(); openDevQuestionEditor(subj);
      });
    });
  }
  $('btnQuestions').addEventListener('click', () => { if (started) openDevQuestionEditor('math'); });

  function openSkinModal() {
    const sk = S.skin;
    const sw = (arr, cur, attr) => arr.map(c => `<button type="button" class="swBtn ${c === cur ? 'on' : ''}" data-${attr}="${c}" style="background:${c}"></button>`).join('');
    const hats = HATS.map(h => `<button type="button" class="pillOpt ${h.id === sk.hat ? 'on' : ''}" data-hat="${h.id}">${escapeHtml(sText(h.name))}</button>`).join('');
    const styles = ['short', 'long'].map(st => `<button type="button" class="pillOpt ${st === sk.style ? 'on' : ''}" data-style="${st}">${escapeHtml(st === 'short' ? tr('shortHair') : tr('longHair'))}</button>`).join('');

    openModal(`<h2>${escapeHtml(tr('skinTitle'))}</h2>
      <div class="skinGrid">
        <div style="background:#0e2226;border:2px solid var(--line);border-radius:6px;padding:12px;text-align:center">
          <canvas id="skinPrev" width="96" height="110" style="image-rendering:pixelated"></canvas>
          <div style="font-weight:800;color:var(--gold);margin-top:4px">${escapeHtml(S.playerName || 'Scholar')}</div>
        </div>
        <div style="display:grid;gap:8px">
          <div><span class="tag">${escapeHtml(tr('skinTone'))}</span><div class="swatchRow">${sw(SKIN_TONES, sk.skin, 'skin')}</div></div>
          <div><span class="tag">${escapeHtml(tr('hairColor'))}</span><div class="swatchRow">${sw(HAIR_COLS, sk.hair, 'hair')}</div></div>
          <div><span class="tag">${escapeHtml(tr('outfitColor'))}</span><div class="swatchRow">${sw(SHIRT_COLS, sk.shirt, 'shirt')}</div></div>
        </div>
      </div>
      <div><span class="tag">${escapeHtml(tr('hairStyle'))}</span><div class="swatchRow">${styles}</div></div>
      <div><span class="tag">${escapeHtml(tr('hatLabel'))}</span><div class="swatchRow">${hats}</div></div>`, [
      { t:tr('saveSkinBtn'), cls:'go', fn:() => { save(); closeModal(); toast(tr('skinSaved')); } }
    ], { noFocus:true });

    const pc = $('skinPrev');
    if (pc) {
      const g = pc.getContext('2d');
      g.clearRect(0, 0, 96, 110);
      g.save(); g.scale(2.2, 2.2);
      drawHeroSprite(g, 22, 44, 'd', false, performance.now(), S.skin);
      g.restore();
    }
    $('card').querySelectorAll('[data-skin]').forEach(b => b.addEventListener('click', () => { S.skin.skin = b.dataset.skin; openSkinModal(); }));
    $('card').querySelectorAll('[data-hair]').forEach(b => b.addEventListener('click', () => { S.skin.hair = b.dataset.hair; openSkinModal(); }));
    $('card').querySelectorAll('[data-shirt]').forEach(b => b.addEventListener('click', () => { S.skin.shirt = b.dataset.shirt; openSkinModal(); }));
    $('card').querySelectorAll('[data-hat]').forEach(b => b.addEventListener('click', () => { S.skin.hat = b.dataset.hat; openSkinModal(); }));
    $('card').querySelectorAll('[data-style]').forEach(b => b.addEventListener('click', () => { S.skin.style = b.dataset.style; openSkinModal(); }));
  }
  $('btnSkin').addEventListener('click', () => { if (started) openSkinModal(); });

  function openSheetsModal() {
    if (!DEV_MODE) return;
    openModal(`<h2>Google Sheet Questions</h2>
      <p>Publish your Google Sheet via <b>File → Share → Publish to web → CSV</b> and paste the link below.</p>
      <input id="sheetInp" class="inp" type="url" placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv" value="${escapeHtml(S.sheetUrl || '')}">
      <p id="sheetMsg" style="font-size:13px;color:var(--sky);font-weight:700">Loaded: ${BANK.math.length} Math, ${BANK.science.length} Science questions.</p>`, [
      { t:'Sync from Google Sheet CSV', cls:'go', fn:async () => {
        const url = $('sheetInp').value.trim();
        if (!url) return;
        $('sheetMsg').textContent = 'Syncing...';
        try {
          const msg = await window.syncGoogleSheetCsv(url, BANK, () => { S.sheetUrl = url; save(); });
          $('sheetMsg').textContent = '✅ ' + msg;
        } catch (e) {
          $('sheetMsg').textContent = '⚠️ Failed to load CSV.';
        }
      }},
      { t:'Reset Default Bank', fn:() => {
        BANK = JSON.parse(JSON.stringify(DEFAULT_BANK)); S.sheetUrl = ''; save();
        $('sheetInp').value = ''; $('sheetMsg').textContent = 'Reset complete.';
      }},
      { t:tr('close'), fn:closeModal }
    ], { noFocus:true });
  }
  $('btnSheets').addEventListener('click', () => { if (started) openSheetsModal(); });

  const USE_BUILTIN_EXTRAS = true;
  const GEN_RATE = 0.4;
  let lastQ = '';
  const OTHER = l => (l === 'en' ? 'ms' : 'en');
  const fmtN = n => Number(n).toLocaleString('en-US');

  function splitBi(s) {
    s = String(s == null ? '' : s);
    const p = s.split(' // ');
    return p.length > 1 ? { en:p[0].trim(), ms:p.slice(1).join(' // ').trim() } : { en:s, ms:s };
  }
  function biText(v) {
    if (v == null) return { en:'', ms:'' };
    if (typeof v === 'string') return splitBi(v);
    const en = v.en != null ? v.en : v.ms, ms = v.ms != null ? v.ms : v.en;
    return String(en) === String(ms) ? splitBi(en) : { en:String(en), ms:String(ms) };
  }
  const qKey = item => biText(item.q).en.trim().toLowerCase();

  function poolFor(subj) {
    const base = (BANK[subj] && BANK[subj].length) ? BANK[subj] : DEFAULT_BANK[subj];
    const seenKeys = new Set();
    return base.filter(it => { const k = qKey(it); if (seenKeys.has(k)) return false; seenKeys.add(k); return true; });
  }
  function drawFromDeck(subj, avoid) {
    const pool = poolFor(subj), keys = new Set(pool.map(qKey));
    S.seenQ = S.seenQ || { math:[], science:[] };
    let seen = (S.seenQ[subj] || []).filter(k => keys.has(k));
    let fresh = pool.filter(it => !seen.includes(qKey(it)) && !avoid.has(qKey(it)));
    if (!fresh.length) {
      seen = [];
      fresh = pool.filter(it => !avoid.has(qKey(it)) && qKey(it) !== lastQ);
      if (!fresh.length) fresh = pool.slice();
    }
    const item = fresh[Math.random() * fresh.length | 0];
    seen.push(qKey(item));
    S.seenQ[subj] = seen;
    return item;
  }
  function pickQ(key, avoid) {
    avoid = avoid || new Set();
    const subj = key === 'mix' ? ORDER[Math.random() * ORDER.length | 0] : key;
    const item = drawFromDeck(subj, avoid);
    lastQ = qKey(item);
    const enL = Array.isArray(item.opts) ? item.opts : (item.opts.en || []);
    let msL = Array.isArray(item.opts) ? item.opts : (item.opts.ms || enL);
    if (msL.length !== enL.length) msL = enL;
    const opts = enL.map((e, i) => (e === msL[i] ? splitBi(e) : { en:String(e), ms:String(msL[i]) }));
    const ab = biText(item.ans);
    let ansI = opts.findIndex(o => o.en === ab.en);
    if (ansI < 0) ansI = opts.findIndex(o => o.ms === ab.ms);
    if (ansI < 0) ansI = 0;
    const order = shuffle(opts.map((_, i) => i));
    return Object.assign({}, item, {
      subj, q:biText(item.q), ans:opts[ansI], exp:biText(item.exp || ''), tip:biText(item.tip || ''),
      opts:order.map(i => opts[i]), correct:order.indexOf(ansI)
    });
  }

  const QUIZ_LEN = 7;
  const esc = s => escapeHtml(String(s));
  const both = o => (o.en === o.ms ? o[LANG] : o[LANG] + ' / ' + o[OTHER(LANG)]);
  const biLines = (key, vars) => esc(trL(LANG, key, vars)) + '<br><span style="font-size:.88em;opacity:.85">' + esc(trL(OTHER(LANG), key, vars)) + '</span>';

  function newSession(key) {
    S.quizzes = S.quizzes || {};
    const avoid = new Set(), items = [];
    for (let i = 0; i < QUIZ_LEN; i++) { const q = pickQ(key, avoid); avoid.add(qKey(q)); items.push(q); }
    S.quizzes[key] = { key, items, idx:0, log:[] };
    return S.quizzes[key];
  }
  function startQuiz(key) {
    S.quizzes = S.quizzes || {};
    let ses = S.quizzes[key];
    if (!ses || !ses.items || !ses.items.length) ses = newSession(key);
    const N = ses.items.length;
    if (ses.idx > 0 && ses.idx < N) toast(tr('quizResume', { n:ses.idx + 1, total:N }), 2600);
    showQuiz(key, Math.min(ses.idx, N));
    save();
  }
  function leaveQuiz() { save(); closeModal(); toast(tr('quizLeft'), 2600); }

  function topRow(key, v, N, withLeave) {
    return `<div class="rowb"><button type="button" id="qBack" class="btn"${v <= 0 ? ' style="visibility:hidden"' : ''}>← ${esc(tr('back'))}</button>` +
      `<span class="tag">${v >= N ? '' : esc(tr('quizQ', { n:v + 1, total:N }))}</span>` +
      (withLeave ? `<button type="button" id="qLeave" class="btn">${esc(tr('leaveQuiz'))}</button>` : `<span style="width:64px"></span>`) + `</div>`;
  }
  function wireTop(key, v, withLeave) {
    $('qBack').addEventListener('click', () => showQuiz(key, v - 1));
    if (withLeave) $('qLeave').addEventListener('click', leaveQuiz);
  }
  function showSummary(key) {
    const ses = S.quizzes[key], N = ses.items.length;
    const right = ses.log.filter(r => r && r.ok).length;
    const html = topRow(key, N, N, false) + `<h2>${biLines('roundDone')}</h2><div class="q" style="font-size:30px;text-align:center">${right} / ${N}</div>` +
      `<p>${biLines('roundScore', { right, total:N })}</p>`;
    openModal(html, [
      { t:tr('playAgain'), cls:'go', fn:() => { newSession(key); save(); showQuiz(key, 0); } },
      { t:tr('done'), fn:closeModal }
    ], { noFocus:true, key:e => { if (e.key === 'Enter') { newSession(key); save(); showQuiz(key, 0); } } });
    wireTop(key, N, false);
  }
  function showQuiz(key, v) {
    const ses = S.quizzes[key], N = ses.items.length;
    v = Math.max(0, Math.min(v, ses.idx));
    if (v >= N) return showSummary(key);
    const Q = ses.items[v], L = LANG, O = OTHER(LANG);
    const rec = ses.log[v] = ses.log[v] || {};
    const answered = rec.choice != null;
    const lab = (key === 'mix' ? sText(BLD.find(b => b.id === 'library').name) + ': ' : '') + sText(SUBJ[Q.subj].name);
    const html = topRow(key, v, N, true) + `<h2>${esc(lab)}</h2><p class="tag">${esc(tr('student'))}: ${esc(S.playerName)} · ${esc(tr('streak'))}: ${S.streak}</p>` +
      `<div class="q">${esc(Q.q[L])}</div>`;
    const btns = Q.opts.map((o, i) => ({
      t: `${i + 1}.  ${both(o)}`,
      off: answered,
      fn: () => {
        if (answered) return;
        const ok = i === Q.correct;
        rec.choice = i; rec.ok = ok; ses.idx = Math.max(ses.idx, v + 1);
        if (ok) {
          const gain = 8 + S.level * 3 + Math.min(S.streak, 5);
          rec.gain = gain; S.coins += gain; S.kp++; S.streak++;
          if (Q.subj === 'math') S.prog.math_ok = (S.prog.math_ok || 0) + 1;
          else S.prog.sci_ok = (S.prog.sci_ok || 0) + 1;
          window.beep(700, .1);
          checkMissions();
        } else {
          S.streak = 0;
          window.beep(160, .2, 'sawtooth');
        }
        S.min += 20; refresh(); save(); showQuiz(key, v);
      }
    }));
    openModal(html, btns, { noFocus:true });
    wireTop(key, v, true);
    if (answered) {
      const card = $('card');
      [...card.querySelectorAll('.btns > .btn')].forEach((b, j) => { if (j === Q.correct) b.classList.add('ok'); else if (j === rec.choice) b.classList.add('no'); });
      const p = document.createElement('p');
      p.style.cssText = 'font-weight:800;color:' + (rec.ok ? 'var(--leaf)' : 'var(--bad)');
      p.textContent = rec.ok ? tr('correctMsg', { gain:rec.gain || 0, exp:Q.exp[L] }) : tr('wrongMsg', { ans:Q.ans[L], exp:Q.exp[L] });
      card.appendChild(p);
      const nx = document.createElement('button');
      nx.type = 'button'; nx.className = 'btn go';
      nx.textContent = v + 1 >= N ? tr('finishRound') : tr('nextQBtn');
      nx.addEventListener('click', () => showQuiz(key, v + 1));
      card.appendChild(nx);
    }
  }

  const SHIRTS = ['#d9534f','#5b8dd9','#e0a43a','#7a63d6','#43c59e','#d8527d','#e8e0cf'], HAIRS = ['#2a1a10','#5a3a1c','#c9a64a','#111','#7a2b1c'];
  function spawnStudents() {
    const sc = BLD.find(b => b.id === 'school'), want = Math.min(24, 4 * S.level);
    let guard = 0;
    while (NPCS.length < want && guard++ < 300) {
      const tx = sc.dx + Math.round((Math.random() * 2 - 1) * 7), ty = sc.dy + Math.floor(Math.random() * 8);
      if (blockedTile(tx, ty) || tiles[ty * W + tx] === T.SOIL) continue;
      const x = (tx + .5) * TS, y = (ty + .5) * TS;
      NPCS.push({ x, y, hx:x, hy:y, dx:0, dy:0, t:Math.random() * 2, dir:'d', skin:{ skin:'#f1c7a0', shirt:SHIRTS[Math.random() * SHIRTS.length | 0], hair:HAIRS[Math.random() * HAIRS.length | 0], hat:'none', style:'short' } });
    }
  }
  function updateNPC(n, dt) {
    n.t -= dt;
    if (n.t <= 0) {
      n.t = 1 + Math.random() * 2.5;
      if (Math.random() < .4) n.dx = n.dy = 0;
      else { const a = Math.floor(Math.random() * 4); n.dx = [1,-1,0,0][a]; n.dy = [0,0,1,-1][a]; }
      if (Math.hypot(n.x - n.hx, n.y - n.hy) > TS * 6) { n.dx = Math.sign(n.hx - n.x); n.dy = 0; }
    }
    if (n.dx || n.dy) {
      const sp = 34 * dt, nx = n.x + n.dx * sp, ny = n.y + n.dy * sp;
      if (canStand(nx, ny) && !(Math.abs(nx - S.px) < 14 && Math.abs(ny - S.py) < 14)) { n.x = nx; n.y = ny; n.dir = n.dx ? (n.dx < 0 ? 'l' : 'r') : (n.dy < 0 ? 'u' : 'd'); }
      else n.dx = n.dy = 0;
    }
  }

  const mm0 = document.createElement('canvas'); mm0.width = W; mm0.height = H;
  (function () {
    const g = mm0.getContext('2d'), im = g.createImageData(W, H);
    const col = { [T.GRASS]:[121,184,95], [T.WATER]:[63,143,196], [T.TREE]:[52,128,66], [T.PATH]:[207,171,114], [T.SAND]:[230,215,156], [T.STONE]:[141,153,155], [T.SOIL]:[110,75,48], [T.BRIDGE]:[162,113,63] };
    for (let i = 0; i < W * H; i++) { const c = col[tiles[i]] || [0,0,0]; im.data[i * 4] = c[0]; im.data[i * 4 + 1] = c[1]; im.data[i * 4 + 2] = c[2]; im.data[i * 4 + 3] = 255; }
    g.putImageData(im, 0, 0);
  })();
  const mmx = $('mm').getContext('2d');
  function drawMini(t) {
    mmx.imageSmoothingEnabled = false; mmx.clearRect(0, 0, W, H); mmx.drawImage(mm0, 0, 0);
    for (const b of BLD) { mmx.fillStyle = b.col; mmx.fillRect(b.x, b.y, b.w, b.h); mmx.strokeStyle = '#fff'; mmx.lineWidth = 1; mmx.strokeRect(b.x + .5, b.y + .5, b.w - 1, b.h - 1); }
    mmx.strokeStyle = 'rgba(255,255,255,.75)'; mmx.lineWidth = 1; mmx.strokeRect(cam.x / TS, cam.y / TS, vw / Z / TS, vh / Z / TS);
    navTargets.forEach(nt => { mmx.strokeStyle = nt.tracked ? '#f4c24f' : '#fff'; mmx.lineWidth = 2; mmx.beginPath(); mmx.arc(nt.x / TS, nt.y / TS, nt.tracked ? 6 : 4, 0, 7); mmx.stroke(); });
    const bl = Math.floor(t / 350) % 2 === 0;
    mmx.fillStyle = '#111'; mmx.fillRect(S.px / TS - 3, S.py / TS - 3, 6, 6);
    mmx.fillStyle = bl ? '#fff' : '#f4c24f'; mmx.fillRect(S.px / TS - 2, S.py / TS - 2, 4, 4);
  }
  function openBigMap() {
    if (modalOpen) return;
    openModal(`<h2>${escapeHtml(tr('mapTitle'))}</h2><canvas id="bigmap" width="560" height="560"></canvas><p>${escapeHtml(tr('mapDesc'))}</p>`, [{ t:tr('close'), fn:closeModal }]);
    const c = $('bigmap'), g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(mm0, 0, 0, 560, 560);
    g.font = 'bold 11px Nunito,sans-serif'; g.textAlign = 'center';
    for (const b of BLD) {
      g.fillStyle = b.col; g.fillRect(b.x * 4, b.y * 4, b.w * 4, b.h * 4);
      g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.strokeRect(b.x * 4, b.y * 4, b.w * 4, b.h * 4);
      g.lineWidth = 3; g.strokeStyle = '#10262a'; g.fillStyle = '#f4efe0';
      const bLabel = sText(b.name);
      g.strokeText(bLabel, (b.x + b.w / 2) * 4, b.y * 4 - 4); g.fillText(bLabel, (b.x + b.w / 2) * 4, b.y * 4 - 4);
    }
    g.fillStyle = '#111'; g.fillRect(S.px / TS * 4 - 5, S.py / TS * 4 - 5, 10, 10);
    g.fillStyle = '#fff'; g.fillRect(S.px / TS * 4 - 3, S.py / TS * 4 - 3, 6, 6);
  }
  $('mini').addEventListener('click', openBigMap);

  let vw = 0, vh = 0, dpr = 1, Z = 1;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = document.documentElement.clientWidth || window.innerWidth;
    vh = document.documentElement.clientHeight || window.innerHeight;
    cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr);
    Z = Math.max(.85, Math.min(1.5, Math.min(vw / 760, vh / 520)));
  }
  const GR = ['#79b85f','#73b159','#80bf66','#6eaa56'];
  const fillT = (x, y, c) => { cx.fillStyle = c; cx.fillRect(x, y, TS + 1, TS + 1); };
  function drawCrop(c, px, py, t) {
    const s = stageOf(c), col = SUBJ[c.s].col;
    if (s === 0) { cx.fillStyle = '#d8c9a0'; cx.fillRect(px + 11, py + 19, 3, 3); cx.fillRect(px + 19, py + 16, 3, 3); return; }
    cx.fillStyle = '#4f9c45';
    if (s === 1) { cx.fillRect(px + 15, py + 16, 2, 10); cx.fillRect(px + 10, py + 15, 6, 3); cx.fillRect(px + 16, py + 13, 6, 3); return; }
    if (s === 2) { cx.fillRect(px + 15, py + 8, 3, 18); cx.fillRect(px + 8, py + 14, 8, 3); cx.fillRect(px + 17, py + 10, 8, 3); cx.fillStyle = '#6cc25b'; cx.fillRect(px + 9, py + 13, 3, 2); cx.fillRect(px + 21, py + 9, 3, 2); return; }
    cx.fillRect(px + 15, py + 8, 3, 18); cx.fillRect(px + 7, py + 13, 9, 3); cx.fillRect(px + 17, py + 10, 9, 3);
    const b = Math.sin(t / 300 + px) * 1;
    cx.fillStyle = '#0b1b1e'; [[10,12],[22,9],[16,5]].forEach(p => { cx.beginPath(); cx.arc(px + p[0], py + p[1] + b, 6, 0, 7); cx.fill(); });
    cx.fillStyle = col; [[10,12],[22,9],[16,5]].forEach(p => { cx.beginPath(); cx.arc(px + p[0], py + p[1] + b, 4.5, 0, 7); cx.fill(); });
    cx.fillStyle = 'rgba(255,255,255,.75)'; [[8.5,10.5],[20.5,7.5],[14.5,3.5]].forEach(p => cx.fillRect(px + p[0], py + p[1] + b, 2, 2));
  }
  function drawTile(x, y, t) {
    const k = y * W + x, tt = tiles[k], px = x * TS, py = y * TS, h = hash(x, y, 9);
    switch (tt) {
      case T.WATER: fillT(px, py, '#3f8fc4'); if (h > .7) { cx.fillStyle = 'rgba(255,255,255,.3)'; cx.fillRect(px + 6 + Math.sin(t / 700 + x * .7 + y) * 3, py + 10 + (h * 10 | 0), 12, 2); } break;
      case T.SAND: fillT(px, py, '#e6d79c'); if (h > .6) { cx.fillStyle = '#d2c283'; cx.fillRect(px + (h * 20 | 0), py + (h * 37 % 24 | 0), 3, 2); } break;
      case T.STONE: fillT(px, py, '#8d999b'); cx.fillStyle = '#7a8688'; cx.fillRect(px + 3, py + 4, 13, 10); cx.fillRect(px + 17, py + 16, 11, 11); cx.fillStyle = '#a9b4b5'; cx.fillRect(px + 3, py + 4, 13, 2); cx.fillRect(px + 17, py + 16, 11, 2); break;
      case T.PATH: fillT(px, py, '#cfab72'); cx.fillStyle = '#b8935c'; cx.fillRect(px + (h * 22 | 0), py + (h * 31 % 24 | 0), 3, 3); cx.fillRect(px + ((h * 97) % 22 | 0), py + ((h * 53) % 26 | 0), 2, 2); break;
      case T.BRIDGE: fillT(px, py, '#3f8fc4'); cx.fillStyle = '#a2713f'; cx.fillRect(px, py + 1, TS, TS - 2); cx.fillStyle = '#7d5530'; for (let i = 0; i < 4; i++) cx.fillRect(px, py + i * 8 + 7, TS, 1); break;
      case T.SOIL: { const w = wet[k] === 1; fillT(px, py, w ? '#4b3321' : '#6e4b30'); cx.fillStyle = w ? '#3a281a' : '#5a3c25'; cx.fillRect(px, py + 7, TS, 2); cx.fillRect(px, py + 15, TS, 2); cx.fillRect(px, py + 23, TS, 2); const c = S.crops[k]; if (c) drawCrop(c, px, py, t); break; }
      default: { fillT(px, py, GR[(h * 4) | 0]); if (h > .86) { cx.fillStyle = '#5f9a4a'; cx.fillRect(px + 8, py + 14, 2, 6); cx.fillRect(px + 11, py + 16, 2, 4); } const d = deco[k]; if (d) { cx.fillStyle = ['','#f2f2f2','#f4c24f','#e0668a','#8f7be0'][d]; cx.fillRect(px + 13, py + 13, 4, 4); cx.fillStyle = '#e8c030'; cx.fillRect(px + 14, py + 14, 2, 2); } }
    }
  }
  function drawTree(x, y) {
    const px = x * TS, py = y * TS, h = hash(x, y, 4), r = 13 + h * 3;
    cx.fillStyle = 'rgba(0,0,0,.18)'; cx.beginPath(); cx.ellipse(px + 16, py + 30, 12, 4, 0, 0, 7); cx.fill();
    cx.fillStyle = '#6b4a2c'; cx.fillRect(px + 13, py + 16, 6, 15);
    cx.fillStyle = '#2f7a3a'; cx.beginPath(); cx.arc(px + 16, py + 9, r, 0, 7); cx.fill();
    cx.fillStyle = '#3f9a4a'; cx.beginPath(); cx.arc(px + 12, py + 5, r * .6, 0, 7); cx.fill();
    cx.fillStyle = '#58b25c'; cx.beginPath(); cx.arc(px + 9, py + 2, r * .28, 0, 7); cx.fill();
  }
  function drawHeroSprite(g, x, y, dir, walk, t, sk, label, tool) {
    const bob = walk ? Math.sin(t / 90) * 1.4 : 0, lg = walk ? Math.sin(t / 90) * 3 : 0;
    g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(x, y + 1, 9, 4, 0, 0, 7); g.fill();
    g.fillStyle = '#35405a'; g.fillRect(x - 5, y - 8, 4, 8 + lg * .3); g.fillRect(x + 1, y - 8, 4, 8 - lg * .3);
    g.fillStyle = sk.shirt; g.fillRect(x - 7, y - 20 + bob, 14, 13);
    if (dir === 'u') { g.fillStyle = '#8a5a33'; g.fillRect(x - 6, y - 19 + bob, 12, 10); }
    else if (dir === 'l' || dir === 'r') { g.fillStyle = '#8a5a33'; g.fillRect(x + (dir === 'l' ? 3 : -8), y - 18 + bob, 5, 9); }
    g.fillStyle = sk.shirt; g.fillRect(x - 9, y - 19 + bob, 3, 9); g.fillRect(x + 6, y - 19 + bob, 3, 9);
    if (tool >= 0) drawHeld(g, x, y, dir, bob, tool);
    g.fillStyle = sk.skin; g.beginPath(); g.arc(x, y - 26 + bob, 7, 0, 7); g.fill();
    g.fillStyle = sk.hair; g.beginPath(); g.arc(x, y - 28 + bob, 7, Math.PI, 0); g.fill();
    if (sk.style === 'long') { g.fillRect(x - 7, y - 28 + bob, 3, 10); g.fillRect(x + 4, y - 28 + bob, 3, 10); }
    if (dir === 'u') g.fillRect(x - 7, y - 28 + bob, 14, 6);
    if (dir !== 'u') { g.fillStyle = '#222'; const ex = dir === 'r' ? 1 : -3; g.fillRect(x + ex, y - 26 + bob, 2, 2); if (dir === 'd') g.fillRect(x + 1, y - 26 + bob, 2, 2); }
    if (sk.hat === 'cap') { g.fillStyle = '#1b1b24'; g.beginPath(); g.moveTo(x - 10, y - 34 + bob); g.lineTo(x, y - 38 + bob); g.lineTo(x + 10, y - 34 + bob); g.lineTo(x, y - 30 + bob); g.closePath(); g.fill(); g.fillRect(x - 5, y - 34 + bob, 10, 4); g.fillStyle = '#f4c24f'; g.fillRect(x + 8, y - 34 + bob, 2, 7); }
    else if (sk.hat === 'straw') { g.fillStyle = '#eab308'; g.fillRect(x - 10, y - 33 + bob, 20, 3); g.fillRect(x - 6, y - 37 + bob, 12, 4); g.fillStyle = '#dc2626'; g.fillRect(x - 6, y - 34 + bob, 12, 1.5); }
    else if (sk.hat === 'songkok') { g.fillStyle = '#18181b'; g.fillRect(x - 6, y - 37 + bob, 12, 6); g.fillStyle = '#f4c24f'; g.fillRect(x - 6, y - 32 + bob, 12, 1.5); }
    else if (sk.hat === 'crown') { g.fillStyle = '#f4c24f'; g.fillRect(x - 6, y - 35 + bob, 12, 4); g.fillRect(x - 6, y - 38 + bob, 2, 3); g.fillRect(x - 1, y - 39 + bob, 2, 4); g.fillRect(x + 4, y - 38 + bob, 2, 3); }
    if (label) { g.font = '800 10px Nunito,sans-serif'; g.textAlign = 'center'; g.lineWidth = 2.5; g.strokeStyle = '#10262a'; g.fillStyle = '#f4efe0'; g.strokeText(label, x, y - 41 + bob); g.fillText(label, x, y - 41 + bob); }
  }
  function drawBuilding(b, t) {
    const x = b.x * TS, y = b.y * TS, w = b.w * TS, h = b.h * TS, wt = y + TS * .9, wh = h - TS * .9;
    cx.fillStyle = 'rgba(0,0,0,.2)'; cx.fillRect(x + 4, y + h - 4, w, 8);
    cx.fillStyle = '#eadfc4'; cx.fillRect(x, wt, w, wh);
    cx.fillStyle = '#d6c7a3'; cx.fillRect(x, y + h - 10, w, 10);
    cx.strokeStyle = (b.kind === 'school' && S.level >= 3) ? '#f4c24f' : '#8a7a58'; cx.lineWidth = 2; cx.strokeRect(x + 1, wt, w - 2, wh - 1);
    let rc = b.col; if (b.kind === 'school') rc = ['#c8483f','#b8402f','#3b64b5','#2f8a5c','#6a3fb5'][S.level - 1];
    const top = y - 4, bot = wt + 6;
    cx.fillStyle = rc; cx.beginPath(); cx.moveTo(x - 10, bot); cx.lineTo(x + 14, top); cx.lineTo(x + w - 14, top); cx.lineTo(x + w + 10, bot); cx.closePath(); cx.fill();
    const dx = b.dx * TS; cx.fillStyle = '#5a3a22'; cx.fillRect(dx + 3, y + h - TS + 3, TS - 6, TS - 3);
    if (nearB === b && !modalOpen) { const by = y + h - TS - 12 + Math.sin(t / 200) * 2; cx.fillStyle = '#f4efe0'; cx.beginPath(); cx.arc(dx + 16, by, 10, 0, 7); cx.fill(); cx.fillStyle = '#10262a'; cx.font = '800 13px Nunito,sans-serif'; cx.fillText('E', dx + 16, by + 1); }
  }
  const NAV_COL = '#f4c24f';
  function missionTarget(m) {
    const door = b => ({ x:(b.dx + .5) * TS, y:(b.y + b.h) * TS - 2, name:sText(b.name) });
    if (m.type === 'math_ok') { const b = BLD.find(x => x.subj === 'math'); return b ? door(b) : null; }
    if (m.type === 'sci_ok') { const b = BLD.find(x => x.subj === 'science'); return b ? door(b) : null; }
    const home = BLD.find(x => x.id === 'home');
    return home ? door(home) : null;
  }
  function questTargets() {
    if (!started || S.nav === false) return [];
    const tracked = getTrackedMission(), out = [];
    S.missions.forEach((m, i) => {
      if (m.done || out.length >= 4) return;
      const t = missionTarget(m);
      if (t) out.push(Object.assign({ n:i + 1, title:sText(m.title), tracked:m === tracked }, t));
    });
    return out;
  }
  function drawQuestArrows(t, vwW, vhW) {
    if (!navTargets.length || !started) return;
    const ox = Math.round(cam.x), oy = Math.round(cam.y), pxs = S.px - ox, pys = S.py - 18 - oy;
    cx.save();
    navTargets.forEach((nt, k) => {
      const dx = nt.x - S.px, dy = nt.y - S.py, dist = Math.hypot(dx, dy);
      if (dist <= TS * 4) return;
      const a = Math.atan2(dy, dx), R = 54 + k * 15, ax = pxs + Math.cos(a) * R, ay = pys + Math.sin(a) * R;
      cx.save(); cx.translate(ax, ay); cx.rotate(a);
      cx.fillStyle = NAV_COL; cx.beginPath(); cx.moveTo(15, 0); cx.lineTo(-8, -10); cx.lineTo(-3, 0); cx.lineTo(-8, 10); cx.closePath(); cx.fill();
      cx.restore();
    });
    cx.restore();
  }
  function updateNavBtn() {
    if (!navBtn) return;
    navBtn.textContent = tr('navBtn');
    navBtn.style.borderColor = S.nav === false ? '' : 'var(--gold)';
  }
  function toggleNav() {
    S.nav = S.nav === false;
    navTargets = questTargets(); updateNavBtn(); save(); toast(tr(S.nav ? 'navOn' : 'navOff'), 1400);
  }
  (function addNavBtn() {
    const box = document.querySelector('.topBtns');
    if (!box) return;
    navBtn = document.createElement('button');
    navBtn.type = 'button'; navBtn.id = 'btnNav'; navBtn.className = 'topBtn';
    box.insertBefore(navBtn, $('fsBtn'));
    navBtn.addEventListener('click', () => { if (started) toggleNav(); });
    updateNavBtn();
  })();
  function drawHeld(g, x, y, dir, bob, tool) {
    const hx = dir === 'l' ? x - 8 : x + 8, hy = y - 10 + bob;
    if (tool === 0) { g.fillStyle = '#8a5a33'; g.fillRect(hx - 1, hy - 15, 2.5, 20); }
    else if (tool === 1) { g.fillStyle = '#5b8dd9'; g.fillRect(hx - 4, hy - 7, 9, 8); }
    else { const sub = SUBJ[ORDER[tool - 2]]; g.fillStyle = sub ? sub.col : '#84cc7e'; g.fillRect(hx - 3, hy - 7, 6, 6); }
  }
  function darkness() { const h = S.min / 60; let a = 0; if (h < 7) a = .38 * (7 - h); else if (h >= 17.5) a = Math.min(.62, (h - 17.5) / 4.5 * .62); return Math.min(.7, a); }
  function render(t) {
    cx.setTransform(dpr * Z, 0, 0, dpr * Z, 0, 0);
    const vwW = vw / Z, vhW = vh / Z;
    cx.fillStyle = '#3f8fc4'; cx.fillRect(0, 0, vwW, vhW);
    cx.save(); cx.translate(-Math.round(cam.x), -Math.round(cam.y));
    const x0 = Math.max(0, Math.floor(cam.x / TS)), x1 = Math.min(W - 1, Math.floor((cam.x + vwW) / TS)), y0 = Math.max(0, Math.floor(cam.y / TS)), y1 = Math.min(H - 1, Math.floor((cam.y + vhW) / TS));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) drawTile(x, y, t);
    const spr = [];
    for (let y = Math.max(0, y0 - 1); y <= Math.min(H - 1, y1 + 1); y++) for (let x = x0; x <= x1; x++) if (tiles[y * W + x] === T.TREE) spr.push({ y:(y + 1) * TS, f:() => drawTree(x, y) });
    for (const b of BLD) spr.push({ y:(b.y + b.h) * TS - 2, f:() => drawBuilding(b, t) });
    for (const n of NPCS) spr.push({ y:n.y, f:() => drawHeroSprite(cx, n.x, n.y, n.dir, n.dx || n.dy, t, n.skin) });
    const mv = !!(down.size || tdir.up || tdir.down || tdir.left || tdir.right) && !modalOpen;
    spr.push({ y:S.py, f:() => drawHeroSprite(cx, S.px, S.py, S.dir, mv, t, S.skin, S.playerName, S.tool) });
    spr.sort((a, b) => a.y - b.y); spr.forEach(s => s.f());
    for (const f of FX) { cx.fillStyle = f.col; cx.fillText(f.txt, f.x, f.y); }
    cx.restore();
    const a = darkness();
    if (a > 0) { cx.fillStyle = 'rgba(10,18,60,' + a.toFixed(3) + ')'; cx.fillRect(0, 0, vwW, vhW); }
    drawQuestArrows(t, vwW, vhW);
    if (fade > 0) { cx.fillStyle = 'rgba(0,0,0,' + Math.min(1, fade) + ')'; cx.fillRect(0, 0, vwW, vhW); }
  }
  function snapCam() { cam.x = S.px - vw / Z / 2; cam.y = S.py - vh / Z / 2; }
  let last = 0;
  function loop(ts) {
    const dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
    if (started && !modalOpen) {
      S.min += dt * 7.5;
      if (S.min >= 1440) { toast(tr('lateSleep')); newDay(true); }
      let mx = 0, my = 0;
      if (down.has('a') || down.has('arrowleft') || tdir.left) mx -= 1;
      if (down.has('d') || down.has('arrowright') || tdir.right) mx += 1;
      if (down.has('w') || down.has('arrowup') || tdir.up) my -= 1;
      if (down.has('s') || down.has('arrowdown') || tdir.down) my += 1;
      if (mx || my) {
        const l = Math.hypot(mx, my); mx /= l; my /= l;
        S.dir = Math.abs(mx) > Math.abs(my) ? (mx < 0 ? 'l' : 'r') : (my < 0 ? 'u' : 'd');
        const sp = 150 * dt, nx = S.px + mx * sp; if (canStand(nx, S.py)) S.px = nx;
        const ny = S.py + my * sp; if (canStand(S.px, ny)) S.py = ny;
      }
      if (useHeld) { useCd -= dt; if (useCd <= 0) { useTool(); useCd = .28; } }
      nearB = nearBuilding();
    } else nearB = null;
    if (started) for (const n of NPCS) updateNPC(n, dt);
    for (let i = FX.length - 1; i >= 0; i--) { const f = FX[i]; f.t -= dt; f.y -= 22 * dt; if (f.t <= 0) FX.splice(i, 1); }
    if (fade > 0) fade -= dt * .9;
    const k = 1 - Math.exp(-9 * dt), tx = S.px - vw / Z / 2, ty = S.py - vh / Z / 2;
    cam.x += (tx - cam.x) * k; cam.y += (ty - cam.y) * k;
    cam.x = Math.max(0, Math.min(W * TS - vw / Z, cam.x)); cam.y = Math.max(0, Math.min(H * TS - vh / Z, cam.y));
    hudT += dt; if (hudT > .25) { hudT = 0; refresh(); navTargets = questTargets(); }
    if (started) { saveT += dt; if (saveT > 15) { saveT = 0; save(); } }
    render(ts); drawMini(ts);
    requestAnimationFrame(loop);
  }

  addEventListener('keydown', e => {
    if (typeof e.key !== 'string') return;
    const k = e.key.toLowerCase();
    if (k === 'f' && !e.repeat && !modalOpen) { toggleFS(); return; }
    if (modalOpen) {
      if (k === 'escape') { closeModal(); return; }
      if (keyHook) keyHook(e);
      return;
    }
    if (!started) return;
    if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)) e.preventDefault();
    if (('wasd'.includes(k) && k.length === 1) || k.startsWith('arrow')) down.add(k);
    else if (k === ' ' || k === 'enter') { if (!e.repeat) { useTool(); useCd = .28; } useHeld = true; }
    else if (k === 'e' && !e.repeat) interact();
    else if (k === 'm' && !e.repeat) openBigMap();
    else if (k >= '1' && k <= '4' && !e.repeat) selectSlot(+k - 1);
    else if (k === 'n' && !e.repeat) toggleNav();
  });
  addEventListener('keyup', e => {
    if (typeof e.key !== 'string') return;
    const k = e.key.toLowerCase();
    down.delete(k);
    if (k === ' ' || k === 'enter') useHeld = false;
  });
  addEventListener('blur', () => { down.clear(); useHeld = false; for (const d in tdir) tdir[d] = 0; });
  document.querySelectorAll('#dpad [data-d]').forEach(b => {
    const d = b.dataset.d, on = e => { e.preventDefault(); tdir[d] = 1; }, off = () => { tdir[d] = 0; };
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
  });
  $('bUse').addEventListener('pointerdown', e => { e.preventDefault(); useTool(); useCd = .28; useHeld = true; });
  ['pointerup','pointerleave','pointercancel'].forEach(ev => $('bUse').addEventListener(ev, () => { useHeld = false; }));
  $('bTalk').addEventListener('pointerdown', e => { e.preventDefault(); interact(); });
  if (window.matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window) {
    $('touch').classList.add('show');
    document.body.classList.add('touchUI');
  }
  addEventListener('resize', resize);

  function begin(saved, nameOverride) {
    if (saved) applySave(saved);
    if (nameOverride) S.playerName = nameOverride;
    if (!S.playerName || !S.playerName.trim()) { toast(tr('enterNameAlert')); return; }
    started = true; spawnStudents(); snapCam(); refresh(); navTargets = questTargets(); updateNavBtn(); save(); closeModal();
    toast(tr('welcomeToast', { name: S.playerName }), 5000);
    autoSyncSheet(true);
  }
  function intro() {
    const sv = loadSave(), savedName = (sv && sv.S && sv.S.playerName) || '', btns = [];
    if (sv && savedName) {
      btns.push({ t:tr('continueBtn', { name:savedName, day:sv.S.day, lv:sv.S.level || 1 }), cls:'go', fn:() => begin(sv, $('playerNameInp').value.trim() || savedName) });
    }
    btns.push({
      t:sv ? tr('newGameBtn') : tr('enterGameBtn'),
      cls:sv ? '' : 'go',
      fn:() => {
        const typed = $('playerNameInp').value.trim();
        if (!typed) { toast(tr('enterNameAlert')); $('playerNameInp').focus(); return; }
        try { localStorage.removeItem(KEY); } catch (e) {}
        S = defaults(); begin(null, typed);
      }
    });
    openModal(`<h2>${escapeHtml(tr('startTitle'))}</h2>
      <p>${escapeHtml(tr('startDesc'))}</p>
      <div style="display:grid;gap:6px">
        <span class="tag">${escapeHtml(tr('chooseLangLabel'))}</span>
        <div class="langGrid">
          <button type="button" id="pickEn" class="langBtn ${LANG === 'en' ? 'on' : ''}">🇬🇧 English</button>
          <button type="button" id="pickMs" class="langBtn ${LANG === 'ms' ? 'on' : ''}">🇲🇾 Bahasa Melayu</button>
        </div>
      </div>
      <div style="display:grid;gap:6px">
        <label class="tag" for="playerNameInp">${escapeHtml(tr('enterNameLabel'))}</label>
        <input id="playerNameInp" class="inp" type="text" maxlength="20" placeholder="${escapeHtml(tr('namePlaceholder'))}" value="${escapeHtml(savedName)}">
      </div>`, btns, { noFocus:true });
    $('pickEn').addEventListener('click', () => { setLanguage('en', true); intro(); });
    $('pickMs').addEventListener('click', () => { setLanguage('ms', true); intro(); });
  }

  applyLanguageChrome();
  resize(); buildHotbar(); refresh(); snapCam(); intro();
  requestAnimationFrame(loop);
  setInterval(() => {
    if (started && !modalOpen) autoSyncSheet(true);
  }, AUTO_SYNC_INTERVAL_MS);
})();
