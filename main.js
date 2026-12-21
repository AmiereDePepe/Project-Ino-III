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
      libNotesToggleNotes: '📖 View Notes',
      allCoursesBtn: '📚 All Courses',
      coursesTitle: 'Library Courses',
      openPdfNewTab: 'Open PDF in New Tab',
      noPdfYet: 'No notes attached for this course yet.'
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
      libNotesToggleNotes: '📖 Lihat Nota',
      allCoursesBtn: '📚 Semua Kursus',
      coursesTitle: 'Kursus Perpustakaan',
      openPdfNewTab: 'Buka PDF di Tab Baharu',
      noPdfYet: 'Tiada nota untuk kursus ini lagi.'
    }
  };
  // ---- Science flashcard strings ----
  Object.assign(EXTRA_I18N.en, {
    fcFront: 'Type the answer below to flip the card',
    fcBackLabel: 'Answer',
    fcPh: 'Type your answer here',
    fcHint1: 'Double check spelling',
    fcHint2: 'Capital letters do not matter',
    fcEmpty: 'Type your answer first.',
    fcTryAgain: 'Try again',
    fcLuck: 'Better luck next time',
    fcRight: '✅ Correct! +{gain} {coins}'
  });
  Object.assign(EXTRA_I18N.ms, {
    fcFront: 'Taip jawapan di bawah untuk memusing kad',
    fcBackLabel: 'Jawapan',
    fcPh: 'Taip jawapan anda di sini',
    fcHint1: 'Semak semula ejaan',
    fcHint2: 'Huruf besar atau kecil tidak penting',
    fcEmpty: 'Sila taip jawapan dahulu.',
    fcTryAgain: 'Cuba lagi',
    fcLuck: 'Semoga lebih berjaya lain kali',
    fcRight: '✅ Betul! +{gain} {coins}'
  });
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
  const joyVec = { x:0, y:0, active:false };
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

  function resetTouchInputs() {
    down.clear();
    useHeld = false;
    for (const d in tdir) tdir[d] = 0;
    joyVec.x = 0;
    joyVec.y = 0;
    joyVec.active = false;
    const knob = $('joyKnob');
    if (knob) knob.style.transform = 'translate(-50%, -50%)';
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
    resetTouchInputs();
    const first = wrap.querySelector('button:not(:disabled)');
    if (first && !opts.noFocus) first.focus({ preventScroll:true });
  }
  function closeModal() {
    if (!started && !S.playerName.trim()) return;
    $('modal').hidden = true;
    modalOpen = false;
    keyHook = null;
    resetTouchInputs();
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
  let courseSlideIdx = 0;

  function openLibraryCoursesNotes(stage = 'courses', courseId = null, nextSlide = 0) {
    const courses = getLibraryCourses();
    const activeCourse = courses.find(c => c.id === courseId) || courses[0] || null;

    if (stage === 'notes' && activeCourse) {
      const pdfUrl = activeCourse.pdfUrl || '';
      const slides = Array.isArray(activeCourse.slides) ? activeCourse.slides.filter(Boolean) : [];
      courseSlideIdx = slides.length
        ? Math.max(0, Math.min(nextSlide, slides.length - 1))
        : 0;

      const switcherHtml = courses.map(c => {
        const on = c.id === activeCourse.id ? 'on' : '';
        return `<button type="button" class="pillOpt ${on}" data-course-note="${escapeHtml(c.id)}">${escapeHtml(sText(c.title))}</button>`;
      }).join('');

      const imgHtml = slides.length
        ? `<div style="width:100%;height:52dvh;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#0b1b1e;border:1px solid var(--line);border-radius:6px;padding:8px">
             <img src="${escapeHtml(slides[courseSlideIdx])}" alt="${escapeHtml(sText(activeCourse.title))}" style="max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;border-radius:4px;display:block">
           </div>
           ${slides.length > 1 ? `
             <div class="rowb" style="margin-top:8px">
               <button type="button" id="cSlidePrev" class="btn" ${courseSlideIdx === 0 ? 'disabled' : ''}>← Prev</button>
               <span class="tag">${courseSlideIdx + 1} / ${slides.length}</span>
               <button type="button" id="cSlideNext" class="btn go" ${courseSlideIdx === slides.length - 1 ? 'disabled' : ''}>Next →</button>
             </div>` : ''}`
        : `<div class="workBox" style="border-style:solid;border-color:var(--line)">${escapeHtml(tr('noPdfYet'))}</div>`;

      const btns = [
        { t: tr('allCoursesBtn'), cls: 'go', fn: () => openLibraryCoursesNotes('courses', activeCourse.id) }
      ];
      if (pdfUrl) {
        btns.push({ t: tr('openPdfNewTab'), fn: () => window.open(pdfUrl, '_blank', 'noopener') });
      }
      btns.push({ t: tr('back'), fn: openLibrary }, { t: tr('leave'), fn: closeModal });

      openModal(
        `<h2>${escapeHtml(sText(activeCourse.title))}</h2>
         <div class="swatchRow">${switcherHtml}</div>
         ${imgHtml}`,
        btns,
        { noFocus: true }
      );

      $('card').querySelectorAll('[data-course-note]').forEach(btn => {
        btn.addEventListener('click', () => openLibraryCoursesNotes('notes', btn.dataset.courseNote, 0));
      });
      const prevBtn = $('cSlidePrev');
      const nextBtn = $('cSlideNext');
      if (prevBtn) prevBtn.addEventListener('click', () => openLibraryCoursesNotes('notes', activeCourse.id, courseSlideIdx - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => openLibraryCoursesNotes('notes', activeCourse.id, courseSlideIdx + 1));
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

  // =====================================================================
  //  QUESTIONS: bilingual (dwibahasa), extra bank, generator, no-repeat deck,
  //  and a smarter checker for the "sealed" working steps.
  // =====================================================================
  const USE_BUILTIN_EXTRAS = true;  // set to false to use ONLY the questions from config.js / the Google Sheet
  const GEN_RATE = 0.4;             // share of Math questions made by the generator (random numbers, never repeat)
  let lastQ = '';
  const OTHER = l => (l === 'en' ? 'ms' : 'en');
  const fmtN = n => Number(n).toLocaleString('en-US');   // 64250 -> 64,250

  // Text may be { en, ms } or a plain string. If a Google Sheet gives the same text for both languages,
  // you can write "English text // Teks Bahasa Melayu" (space, two slashes, space) and it is split in two.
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

  // ---------- Extra built-in questions (the FIRST option of each is the correct one; the game shuffles them) ----------
  const bi = (en, ms) => ({ en, ms });
  const same = arr => arr.map(x => [x, x]);                      // options that read the same in both languages
  function mkQ(qEn, qMs, pairs, expEn, expMs, extra) {
    return Object.assign({
      q: bi(qEn, qMs),
      opts: bi(pairs.map(p => p[0]), pairs.map(p => p[1])),
      ans: bi(pairs[0][0], pairs[0][1]),
      exp: bi(expEn, expMs)
    }, extra || {});
  }
  const sci = (qEn, qMs, expEn, expMs, ...pairs) => mkQ(qEn, qMs, pairs, expEn, expMs);
  const mathQ = (qEn, qMs, opts, steps, tipEn, tipMs, expEn, expMs) =>
    mkQ(qEn, qMs, same(opts), expEn, expMs, { steps, need: steps.length, tip: bi(tipEn, tipMs), work:true });
  const noWork = (qEn, qMs, opts, expEn, expMs) => mkQ(qEn, qMs, same(opts), expEn, expMs, { work:false });

  const EXTRA_BANK = {
    math: [
      noWork('Round off 6,481 to the nearest hundred.', 'Bundarkan 6,481 kepada ratus yang terdekat.', ['6,500', '6,400', '6,000', '6,480'],
        'The tens digit is 8 (5 or more), so round up to 6,500.', 'Digit puluh ialah 8 (5 atau lebih), maka bundarkan ke atas kepada 6,500.'),
      noWork('What is the place value of the digit 7 in 57,342?', 'Apakah nilai tempat digit 7 dalam 57,342?', ['7,000', '700', '70,000', '70'],
        'In 57,342 the 7 is in the thousands place, so its place value is 7,000.', 'Dalam 57,342 digit 7 berada di tempat ribu, maka nilai tempatnya ialah 7,000.'),
      noWork('Convert 2.5 kg to grams.', 'Tukarkan 2.5 kg kepada gram.', ['2,500 g', '250 g', '25 g', '25,000 g'],
        '1 kg = 1,000 g, so 2.5 kg = 2,500 g.', '1 kg = 1,000 g, maka 2.5 kg = 2,500 g.'),
      mkQ('Convert 3 hours to minutes.', 'Tukarkan 3 jam kepada minit.',
        [['180 minutes', '180 minit'], ['120 minutes', '120 minit'], ['300 minutes', '300 minit'], ['30 minutes', '30 minit']],
        '1 hour = 60 minutes, so 3 hours = 180 minutes.', '1 jam = 60 minit, maka 3 jam = 180 minit.', { work:false }),
      noWork('Which fraction is equal to 1/2?', 'Pecahan manakah yang sama nilai dengan 1/2?', ['2/4', '2/3', '1/3', '3/4'],
        '2/4 simplifies to 1/2, so they are equivalent.', '2/4 dipermudahkan menjadi 1/2, maka kedua-duanya setara.'),
      noWork('Write 7/10 as a decimal.', 'Tulis 7/10 sebagai perpuluhan.', ['0.7', '0.07', '7.0', '1.7'],
        '7/10 means seven tenths, which is 0.7.', '7/10 bermaksud tujuh persepuluh, iaitu 0.7.'),
      noWork('Which of these numbers is the greatest?', 'Antara nombor berikut, yang manakah paling besar?', ['45,209', '45,092', '45,029', '44,999'],
        'Compare digit by digit from the left: 45,209 is the greatest.', 'Banding digit demi digit dari kiri: 45,209 yang paling besar.'),
      noWork('What is the next number in the pattern? 2,500, 5,000, 7,500, ...', 'Apakah nombor seterusnya dalam pola ini? 2,500, 5,000, 7,500, ...', ['10,000', '9,000', '8,500', '12,500'],
        'The pattern adds 2,500 each time: 7,500 + 2,500 = 10,000.', 'Pola ini menambah 2,500 setiap kali: 7,500 + 2,500 = 10,000.'),
      mathQ('A bus carries 45 passengers. How many passengers can 6 buses carry?', 'Sebuah bas membawa 45 orang penumpang. Berapakah penumpang yang boleh dibawa oleh 6 buah bas?',
        ['270', '51', '240', '2,700'], [['45*6', '6*45'], ['270']],
        'Tip: Multiply 45 × 6 and write the total.', 'Tip: Darab 45 × 6 dan tulis jumlahnya.',
        'Each bus carries 45, so 45 × 6 = 270.', 'Setiap bas membawa 45 orang, maka 45 × 6 = 270.'),
      mathQ('Ravi has 120 marbles. He puts them equally into 8 bags. How many marbles are in each bag?', 'Ravi mempunyai 120 biji guli. Dia memasukkannya sama banyak ke dalam 8 beg. Berapakah biji guli dalam setiap beg?',
        ['15', '16', '12', '112'], [['120/8'], ['15']],
        'Tip: Divide 120 ÷ 8.', 'Tip: Bahagi 120 ÷ 8.',
        '120 ÷ 8 = 15.', '120 ÷ 8 = 15.'),
      mathQ('Calculate: 5 × 8 − 12 = ?', 'Hitung: 5 × 8 − 12 = ?',
        ['28', '52', '30', '36'], [['5*8', '40-12'], ['28']],
        'Tip: Multiply first (5 × 8 = 40), then subtract 12.', 'Tip: Darab dahulu (5 × 8 = 40), kemudian tolak 12.',
        '5 × 8 = 40, then 40 − 12 = 28.', '5 × 8 = 40, kemudian 40 − 12 = 28.'),
      mathQ('A rope is 3.5 m long. Mei Ling cuts off 1.25 m. How long is the rope that is left?', 'Seutas tali panjangnya 3.5 m. Mei Ling memotong 1.25 m. Berapakah panjang tali yang tinggal?',
        ['2.25 m', '2.35 m', '4.75 m', '1.75 m'], [['3.5-1.25', '3.50-1.25'], ['2.25']],
        'Tip: Subtract 3.50 − 1.25.', 'Tip: Tolak 3.50 − 1.25.',
        '3.50 m − 1.25 m = 2.25 m.', '3.50 m − 1.25 m = 2.25 m.'),
      mathQ('Find the area of a square with sides of 9 cm.', 'Cari luas sebuah segi empat sama yang sisinya 9 cm.',
        ['81 cm²', '36 cm²', '18 cm²', '81 cm'], [['9*9'], ['81']],
        'Tip: Area of a square = side × side.', 'Tip: Luas segi empat sama = sisi × sisi.',
        '9 × 9 = 81, so the area is 81 cm².', '9 × 9 = 81, maka luasnya 81 cm².'),
      mathQ('A shop sells 250 g of flour for RM 2. How much do 1,000 g (1 kg) of flour cost?', 'Sebuah kedai menjual 250 g tepung dengan harga RM 2. Berapakah harga 1,000 g (1 kg) tepung?',
        ['RM 8', 'RM 4', 'RM 10', 'RM 2.50'], [['1000/250', '4*2'], ['8']],
        'Tip: How many 250 g packs are in 1,000 g? Then multiply by RM 2.', 'Tip: Berapa bungkus 250 g dalam 1,000 g? Kemudian darab dengan RM 2.',
        '1,000 ÷ 250 = 4 packs, and 4 × RM 2 = RM 8.', '1,000 ÷ 250 = 4 bungkus, dan 4 × RM 2 = RM 8.'),
      mathQ('What is 3/8 + 2/8?', 'Berapakah 3/8 + 2/8?',
        ['5/8', '5/16', '6/8', '1/8'], [['3+2', '3/8+2/8'], ['5/8']],
        'Tip: The denominators are the same, so add the numerators.', 'Tip: Penyebut sama, maka tambah pengangka.',
        'Add the numerators: 3 + 2 = 5, so the answer is 5/8.', 'Tambah pengangka: 3 + 2 = 5, maka jawapannya 5/8.'),
      mathQ('Aina has 3 packs of stickers with 24 stickers in each pack. She gives away 15 stickers. How many stickers does she have left?',
        'Aina mempunyai 3 bungkus pelekat dan setiap bungkus ada 24 keping. Dia memberikan 15 keping. Berapakah pelekat yang tinggal?',
        ['57', '87', '27', '60'], [['3*24', '24*3'], ['72-15', '57']],
        'Tip: First find the total (3 × 24), then subtract 15.', 'Tip: Cari jumlah dahulu (3 × 24), kemudian tolak 15.',
        '3 × 24 = 72, then 72 − 15 = 57.', '3 × 24 = 72, kemudian 72 − 15 = 57.')
    ],
    science: [
      sci('Which sense organ do we use to smell?', 'Organ deria manakah yang kita gunakan untuk menghidu?',
        'We smell with our nose.', 'Kita menghidu dengan hidung.', ['Nose', 'Hidung'], ['Tongue', 'Lidah'], ['Ears', 'Telinga'], ['Skin', 'Kulit']),
      sci('Which part of a plant absorbs water and minerals from the soil?', 'Bahagian tumbuhan manakah yang menyerap air dan mineral dari tanah?',
        'Roots absorb water and minerals and hold the plant in the soil.', 'Akar menyerap air dan mineral serta menegakkan tumbuhan di dalam tanah.',
        ['Roots', 'Akar'], ['Leaves', 'Daun'], ['Flowers', 'Bunga'], ['Stem', 'Batang']),
      sci('Which state of matter has a fixed shape and a fixed volume?', 'Keadaan jirim manakah yang mempunyai bentuk dan isi padu yang tetap?',
        'A solid keeps its own shape and volume.', 'Pepejal mempunyai bentuk dan isi padu yang tetap.',
        ['Solid', 'Pepejal'], ['Liquid', 'Cecair'], ['Gas', 'Gas'], ['None of them', 'Tiada satu pun']),
      sci('At what temperature does pure water boil?', 'Pada suhu berapakah air tulen mendidih?',
        'Pure water boils at 100 °C and changes into steam.', 'Air tulen mendidih pada 100 °C dan bertukar menjadi wap.',
        ['100 °C', '100 °C'], ['0 °C', '0 °C'], ['50 °C', '50 °C'], ['200 °C', '200 °C']),
      sci('Which object is attracted by a magnet?', 'Objek manakah ditarik oleh magnet?',
        'Magnets attract magnetic materials such as iron.', 'Magnet menarik bahan magnetik seperti besi.',
        ['Iron nail', 'Paku besi'], ['Plastic ruler', 'Pembaris plastik'], ['Wooden spoon', 'Sudu kayu'], ['Rubber band', 'Gelang getah']),
      sci('Which of these gives out its own light?', 'Antara berikut, yang manakah mengeluarkan cahayanya sendiri?',
        'The Sun makes its own light. The Moon only reflects sunlight.', 'Matahari menghasilkan cahayanya sendiri. Bulan hanya memantulkan cahaya matahari.',
        ['The Sun', 'Matahari'], ['The Moon', 'Bulan'], ['A mirror', 'Cermin'], ['A planet', 'Planet']),
      sci('What do we call animals that eat only plants?', 'Apakah nama haiwan yang hanya memakan tumbuhan?',
        'Herbivores, like cows and goats, eat only plants.', 'Herbivor, seperti lembu dan kambing, hanya memakan tumbuhan.',
        ['Herbivores', 'Herbivor'], ['Carnivores', 'Karnivor'], ['Omnivores', 'Omnivor'], ['Predators', 'Pemangsa']),
      sci('Which animal is a predator?', 'Haiwan manakah ialah pemangsa?',
        'A tiger hunts and eats other animals, so it is a predator.', 'Harimau memburu dan memakan haiwan lain, maka ia ialah pemangsa.',
        ['Tiger', 'Harimau'], ['Cow', 'Lembu'], ['Goat', 'Kambing'], ['Rabbit', 'Arnab']),
      sci('Which animal goes through the life cycle egg → larva → pupa → adult?', 'Haiwan manakah melalui kitar hidup telur → larva → pupa → dewasa?',
        'A butterfly has a pupa stage in its life cycle.', 'Rama-rama mempunyai peringkat pupa dalam kitar hidupnya.',
        ['Butterfly', 'Rama-rama'], ['Chicken', 'Ayam'], ['Frog', 'Katak'], ['Cat', 'Kucing']),
      sci('Which part of a simple circuit gives energy to light up the bulb?', 'Komponen manakah dalam litar ringkas membekalkan tenaga untuk menyalakan mentol?',
        'The battery (cell) is the source of electrical energy.', 'Bateri (sel) ialah sumber tenaga elektrik.',
        ['Battery', 'Bateri'], ['Switch', 'Suis'], ['Wire', 'Wayar'], ['Bulb holder', 'Pemegang mentol']),
      sci('Kicking a ball is an example of which force?', 'Menendang bola ialah contoh daya yang manakah?',
        'Kicking pushes the ball away from you, so it is a push.', 'Menendang menolak bola menjauhi anda, maka ia ialah tolakan.',
        ['A push', 'Tolakan'], ['A pull', 'Tarikan'], ['A twist', 'Kilasan'], ['A bend', 'Lenturan']),
      sci('Which force slows down a ball rolling on a rough floor?', 'Daya manakah memperlahankan bola yang bergolek di atas lantai kasar?',
        'Friction between the ball and the floor slows it down.', 'Geseran antara bola dan lantai memperlahankannya.',
        ['Friction', 'Geseran'], ['Magnetism', 'Kemagnetan'], ['Light', 'Cahaya'], ['Heat', 'Haba']),
      sci('In which direction does the Sun rise?', 'Matahari terbit dari arah mana?',
        'The Sun rises in the east and sets in the west.', 'Matahari terbit di timur dan terbenam di barat.',
        ['East', 'Timur'], ['West', 'Barat'], ['North', 'Utara'], ['South', 'Selatan']),
      sci('Which part of the body do we use to hear sounds?', 'Anggota badan manakah yang kita gunakan untuk mendengar bunyi?',
        'We hear sounds with our ears.', 'Kita mendengar bunyi dengan telinga.',
        ['Ears', 'Telinga'], ['Eyes', 'Mata'], ['Nose', 'Hidung'], ['Tongue', 'Lidah']),
      sci('Which material does NOT absorb water?', 'Bahan manakah TIDAK menyerap air?',
        'Plastic is waterproof, but sponges, towels and tissue paper absorb water.', 'Plastik kalis air, tetapi span, tuala dan kertas tisu menyerap air.',
        ['Plastic sheet', 'Kepingan plastik'], ['Sponge', 'Span'], ['Cotton towel', 'Tuala kapas'], ['Tissue paper', 'Kertas tisu']),
      sci('Which gas in the air do humans need to stay alive?', 'Gas manakah dalam udara yang diperlukan manusia untuk terus hidup?',
        'We need oxygen for our body to get energy.', 'Kita memerlukan oksigen supaya badan mendapat tenaga.',
        ['Oxygen', 'Oksigen'], ['Carbon dioxide', 'Karbon dioksida'], ['Hydrogen', 'Hidrogen'], ['Helium', 'Helium']),
      sci('What is the process by which plants make their own food?', 'Apakah proses tumbuhan membuat makanan sendiri?',
        'Plants make food by photosynthesis using sunlight, water and carbon dioxide.', 'Tumbuhan membuat makanan melalui fotosintesis menggunakan cahaya matahari, air dan karbon dioksida.',
        ['Photosynthesis', 'Fotosintesis'], ['Respiration', 'Respirasi'], ['Condensation', 'Kondensasi'], ['Evaporation', 'Sejatan']),
      sci('Water vapour cools and changes into tiny water droplets. What is this process called?', 'Wap air menyejuk dan bertukar menjadi titisan air yang kecil. Apakah nama proses ini?',
        'Condensation is when water vapour cools and becomes liquid water.', 'Kondensasi ialah apabila wap air menyejuk dan menjadi air cecair.',
        ['Condensation', 'Kondensasi'], ['Evaporation', 'Sejatan'], ['Melting', 'Peleburan'], ['Freezing', 'Pembekuan']),
      sci('Which material is a good conductor of electricity?', 'Bahan manakah ialah konduktor elektrik yang baik?',
        'Metals such as copper conduct electricity well.', 'Logam seperti kuprum mengalirkan elektrik dengan baik.',
        ['Copper wire', 'Dawai kuprum'], ['Rubber', 'Getah'], ['Plastic', 'Plastik'], ['Dry wood', 'Kayu kering']),
      sci('Which object will float on water?', 'Objek manakah akan terapung di atas air?',
        'A dry wooden block is less dense than water, so it floats.', 'Blok kayu kering kurang tumpat daripada air, maka ia terapung.',
        ['Dry wooden block', 'Blok kayu kering'], ['Iron nail', 'Paku besi'], ['Stone', 'Batu'], ['Coin', 'Syiling']),
      sci('Which of these is a renewable energy source?', 'Antara berikut, yang manakah ialah sumber tenaga boleh diperbaharui?',
        'Sunlight will not run out, so solar energy is renewable.', 'Cahaya matahari tidak akan habis, maka tenaga suria boleh diperbaharui.',
        ['Solar energy', 'Tenaga suria'], ['Coal', 'Arang batu'], ['Petroleum', 'Petroleum'], ['Natural gas', 'Gas asli']),
      sci('Which animal is a mammal?', 'Haiwan manakah ialah mamalia?',
        'A cat is a mammal. It gives birth to young and feeds them milk.', 'Kucing ialah mamalia. Ia melahirkan anak dan menyusukannya.',
        ['Cat', 'Kucing'], ['Frog', 'Katak'], ['Snake', 'Ular'], ['Chicken', 'Ayam'])
    ]
  };

  // ---------- Question generator for Math (random numbers, so it never repeats) ----------
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pickOf = arr => arr[Math.random() * arr.length | 0];
  const GEN_NAMES = ['Aisyah', 'Wei Jie', 'Kumar', 'Siti', 'Hafiz', 'Mei Ling', 'Arjun', 'Nurul'];
  const GEN_ITEMS = [['a book', 'sebuah buku'], ['a pencil case', 'sebuah kotak pensel'], ['a lunch box', 'sebuah bekas makanan'], ['a toy car', 'sebuah kereta mainan'], ['a T-shirt', 'sehelai baju-T']];
  function wrongSet(ans, cands, d) {
    const out = [];
    const add = c => { c = Math.round(c * 100) / 100; if (c > 0 && c !== ans && !out.includes(c)) out.push(c); };
    cands.forEach(add);
    for (let i = 1; out.length < 3 && i < 60; i++) { add(ans + i * d); add(ans - i * d); }
    return out.slice(0, 3);
  }
  function genItem(qEn, qMs, ans, cands, d, fmt, steps, tipEn, tipMs, expEn, expMs) {
    const labels = [ans].concat(wrongSet(ans, cands, d)).map(fmt);
    return mkQ(qEn, qMs, same(labels), expEn, expMs, { steps, need: steps.length, tip: bi(tipEn, tipMs), gen: true, work: true });
  }
  const GEN = [
    () => { const a = rnd(10000, 59999), b = rnd(1500, 39999), r = a + b;
      return genItem(`What is ${fmtN(a)} + ${fmtN(b)}?`, `Berapakah ${fmtN(a)} + ${fmtN(b)}?`, r, [r - 10, r - 100, r + 1000, r - 1000], 10, fmtN,
        [[`${a}+${b}`, `${b}+${a}`], [`${r}`]], `Tip: Show the addition of ${a} + ${b} and your total.`, `Tip: Tunjukkan hasil tambah ${a} + ${b} dan jumlahnya.`,
        `${fmtN(a)} + ${fmtN(b)} = ${fmtN(r)}.`, `${fmtN(a)} + ${fmtN(b)} = ${fmtN(r)}.`); },
    () => { const a = rnd(20000, 90000), b = rnd(1500, a - 5000), r = a - b;
      return genItem(`What is ${fmtN(a)} − ${fmtN(b)}?`, `Berapakah ${fmtN(a)} − ${fmtN(b)}?`, r, [r + 10, r + 100, r - 1000, r + 1000], 10, fmtN,
        [[`${a}-${b}`], [`${r}`]], `Tip: Show the subtraction ${a} − ${b} and your answer.`, `Tip: Tunjukkan penolakan ${a} − ${b} dan jawapan anda.`,
        `${fmtN(a)} − ${fmtN(b)} = ${fmtN(r)}.`, `${fmtN(a)} − ${fmtN(b)} = ${fmtN(r)}.`); },
    () => { const a = rnd(120, 960), b = rnd(3, 9), r = a * b;
      return genItem(`Calculate: ${a} × ${b} = ?`, `Hitung: ${a} × ${b} = ?`, r, [r + a, r - a, r + 10, r - 100], 10, fmtN,
        [[`${a}*${b}`, `${b}*${a}`], [`${r}`]], `Tip: Multiply ${a} × ${b} and write the product.`, `Tip: Darab ${a} × ${b} dan tulis hasil darabnya.`,
        `${a} × ${b} = ${fmtN(r)}.`, `${a} × ${b} = ${fmtN(r)}.`); },
    () => { const n = pickOf(GEN_NAMES), b = rnd(3, 9), c = rnd(12, 99), a = b * c;
      return genItem(`${n} puts ${a} marbles equally into ${b} bags. How many marbles are in each bag?`,
        `${n} memasukkan ${a} biji guli sama banyak ke dalam ${b} beg. Berapakah biji guli dalam setiap beg?`, c, [c + 1, c - 1, c + 10, a - b], 1, fmtN,
        [[`${a}/${b}`], [`${c}`]], `Tip: Share equally, so divide ${a} ÷ ${b}.`, `Tip: Bahagi sama banyak, maka bahagi ${a} ÷ ${b}.`,
        `${a} ÷ ${b} = ${c}.`, `${a} ÷ ${b} = ${c}.`); },
    () => { const b = rnd(3, 9), c = rnd(4, 12), a = b * c, d = rnd(3, 20), r = c + d;
      return genItem(`Calculate: ${a} ÷ ${b} + ${d} = ?`, `Hitung: ${a} ÷ ${b} + ${d} = ?`, r, [r + 1, r - 1, (a + d) % b === 0 ? (a + d) / b : r + 2, a + d - b], 1, fmtN,
        [[`${a}/${b}`, `${c}+${d}`], [`${r}`]], `Tip: Divide first (${a} ÷ ${b}), then add ${d}.`, `Tip: Bahagi dahulu (${a} ÷ ${b}), kemudian tambah ${d}.`,
        `Division comes first: ${a} ÷ ${b} = ${c}, then ${c} + ${d} = ${r}.`, `Bahagi didahulukan: ${a} ÷ ${b} = ${c}, kemudian ${c} + ${d} = ${r}.`); },
    () => { const p = rnd(5, 40), q = rnd(3, 9), s = rnd(3, 9), r = p + q * s;
      return genItem(`Calculate: ${p} + ${q} × ${s} = ?`, `Hitung: ${p} + ${q} × ${s} = ?`, r, [(p + q) * s, r + 1, r - 1, p * q + s], 1, fmtN,
        [[`${q}*${s}`, `${s}*${q}`], [`${r}`]], `Tip: Multiply first (${q} × ${s}), then add ${p}.`, `Tip: Darab dahulu (${q} × ${s}), kemudian tambah ${p}.`,
        `Multiplication first: ${q} × ${s} = ${q * s}, then ${p} + ${q * s} = ${r}.`, `Darab dahulu: ${q} × ${s} = ${q * s}, kemudian ${p} + ${q * s} = ${r}.`); },
    () => { const n = pickOf(GEN_NAMES), it = pickOf(GEN_ITEMS), price = rnd(300, 4400) / 100, pay = price < 20 ? 20 : price < 50 ? 50 : 100;
      const r = Math.round((pay - price) * 100) / 100, f2 = x => 'RM ' + x.toFixed(2);
      return genItem(`${n} buys ${it[0]} for ${f2(price)} and pays with RM ${pay}. What is the balance?`,
        `${n} membeli ${it[1]} berharga ${f2(price)} dan membayar dengan RM ${pay}. Berapakah bakinya?`, r, [r + 1, r - 1, r + 10, pay + price], 0.5, f2,
        [[`${pay}-${price.toFixed(2)}`, `${pay}-${price}`], [r.toFixed(2), `${r}`]], `Tip: Subtract ${pay}.00 − ${price.toFixed(2)} to find the balance.`, `Tip: Tolak ${pay}.00 − ${price.toFixed(2)} untuk mencari baki.`,
        `RM ${pay}.00 − ${f2(price)} = ${f2(r)}.`, `RM ${pay}.00 − ${f2(price)} = ${f2(r)}.`); },
    () => { const l = rnd(6, 25), w = rnd(3, l - 1), r = 2 * (l + w);
      return genItem(`Find the perimeter of a rectangle with length ${l} cm and width ${w} cm.`, `Cari perimeter sebuah segi empat tepat yang panjangnya ${l} cm dan lebarnya ${w} cm.`, r, [l + w, l * w, 2 * l + w, r + 2], 2, x => `${x} cm`,
        [[`${l}+${w}`, `2*${l + w}`, `${l}+${w}+${l}+${w}`, `2*(${l}+${w})`], [`${r}`]], 'Tip: Perimeter = 2 × (length + width), or add all four sides.', 'Tip: Perimeter = 2 × (panjang + lebar), atau tambah keempat-empat sisi.',
        `Perimeter = 2 × (${l} + ${w}) = ${r} cm.`, `Perimeter = 2 × (${l} + ${w}) = ${r} cm.`); },
    () => { const l = rnd(6, 25), w = rnd(3, l - 1), r = l * w;
      return genItem(`Find the area of a rectangle with length ${l} cm and width ${w} cm.`, `Cari luas sebuah segi empat tepat yang panjangnya ${l} cm dan lebarnya ${w} cm.`, r, [2 * (l + w), l + w, r + l, r - w], 2, x => `${x} cm²`,
        [[`${l}*${w}`, `${w}*${l}`], [`${r}`]], 'Tip: Area = length × width.', 'Tip: Luas = panjang × lebar.',
        `Area = ${l} × ${w} = ${r} cm².`, `Luas = ${l} × ${w} = ${r} cm².`); },
    () => { const n = rnd(4, 12), m = rnd(12, 60), r = n * m;
      return genItem(`A shop has ${n} boxes. Each box has ${m} pencils. How many pencils are there altogether?`,
        `Sebuah kedai mempunyai ${n} kotak. Setiap kotak mempunyai ${m} batang pensel. Berapakah jumlah batang pensel semuanya?`, r, [n + m, r + m, r - m, r + 10], 10, fmtN,
        [[`${n}*${m}`, `${m}*${n}`], [`${r}`]], `Tip: Multiply ${n} × ${m}.`, `Tip: Darab ${n} × ${m}.`,
        `${n} × ${m} = ${r}.`, `${n} × ${m} = ${r}.`); }
  ];
  let lastGen = '';
  function genMath() {
    let it, guard = 0;
    do { it = pickOf(GEN)(); } while (it.q.en === lastGen && guard++ < 10);
    lastGen = it.q.en;
    return it;
  }

  // ---------- Which Math questions need "sealed" working? Only real calculations ----------
  // Conversions, rounding, place value, comparing, patterns etc. show their choices straight away.
  // A question can also force it with  work:true / work:false  in its data.
  const NO_WORK_RX = /\b(?:convert|round|nearest|place value|in words|in figures|(?:even|odd) numbers?|greatest|smallest|largest|ascending|descending|arrange|compar|equivalent|next number|pattern|tukar|bundar|terdekat|nilai tempat|dalam perkataan|dalam angka|terbesar|terkecil|menaik|menurun|susun|banding|setara|nombor seterusnya|pola)/i;
  function needsWorking(Q) {
    if (Q.subj !== 'math') return false;
    if (typeof Q.work === 'boolean') return Q.work;
    const txt = Q.q.en + ' ' + Q.q.ms;
    if (NO_WORK_RX.test(txt)) return false;
    return (Q.q.en.match(/\d+(?:[.,]\d+)*/g) || []).length >= 2;      // a calculation needs at least two numbers
  }

  // ---------- Reading the number the student types (it never uses eval) ----------
  function cleanWork(text) {
    let t = String(text || '').toLowerCase();
    t = t.replace(/(\d),(?=\d{3}(?!\d))/g, '$1');                                   // 44,000 -> 44000
    t = t.replace(/[×·✕]/g, '*').replace(/÷/g, '/').replace(/[−–—]/g, '-');
    t = t.replace(/(\d)\s*x\s*(?=[\d(])/g, '$1*');                                  // 15 x 4 -> 15*4
    t = t.replace(/\brm\s*(?=\d)/g, '');                                             // RM31.50 -> 31.50
    return t;
  }
  function evalExpr(src) {          // + - * / and ( ), returns NaN if it is not a clean number or sum
    const s = String(src);
    let i = 0, bad = false;
    const ws = () => { while (i < s.length && /\s/.test(s[i])) i++; };
    function num() {
      ws();
      const m = /^(?:\d+(?:\.\d+)?|\.\d+)/.exec(s.slice(i));
      if (!m) { bad = true; return NaN; }
      i += m[0].length; return parseFloat(m[0]);
    }
    function atom() {
      ws();
      if (s[i] === '(') { i++; const v = add(); ws(); if (s[i] !== ')') { bad = true; return NaN; } i++; return v; }
      if (s[i] === '-') { i++; return -atom(); }
      return num();
    }
    function mul() {
      let v = atom();
      for (;;) { ws(); const c = s[i]; if (c === '*' || c === '/') { i++; const r = atom(); v = c === '*' ? v * r : v / r; } else break; }
      return v;
    }
    function add() {
      let v = mul();
      for (;;) { ws(); const c = s[i]; if (c === '+' || c === '-') { i++; const r = mul(); v = c === '+' ? v + r : v - r; } else break; }
      return v;
    }
    const v = add(); ws();
    return (bad || i < s.length || !isFinite(v)) ? NaN : v;
  }
  const close = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
  // "RM 31.50", "26 cm", "44,000", "5/8" all become a number (NaN if there is no number in it)
  function parseTyped(txt) {
    const c = cleanWork(txt).replace(/[^\d.+\-*\/() ]/g, ' ').trim();
    return c ? evalExpr(c) : NaN;
  }
  const TOLERANCE = 0.07;           // 7%: "very close, but not yet"
  function judgeTyped(typed, answer) {
    if (close(typed, answer)) return 'exact';
    const err = Math.abs(typed - answer) / Math.max(Math.abs(answer), 1e-9);
    return err <= TOLERANCE ? 'near' : 'far';
  }

  // ---------- No-repeat question deck ----------
  const qKey = item => biText(item.q).en.trim().toLowerCase();
  function poolFor(subj) {
    const base = (BANK[subj] && BANK[subj].length) ? BANK[subj] : DEFAULT_BANK[subj];
    const all = USE_BUILTIN_EXTRAS ? base.concat(EXTRA_BANK[subj] || []) : base;
    const seenKeys = new Set();
    return all.filter(it => { const k = qKey(it); if (seenKeys.has(k)) return false; seenKeys.add(k); return true; });
  }
  function drawFromDeck(subj, avoid) {
    const pool = poolFor(subj), keys = new Set(pool.map(qKey));
    S.seenQ = S.seenQ || { math:[], science:[] };
    let seen = (S.seenQ[subj] || []).filter(k => keys.has(k));          // forget questions that left the bank
    let fresh = pool.filter(it => !seen.includes(qKey(it)) && !avoid.has(qKey(it)));
    if (!fresh.length) {                                                // every question was used: shuffle the deck again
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
    let item, guard = 0;
    if (subj === 'math' && USE_BUILTIN_EXTRAS && Math.random() < GEN_RATE) { do item = genMath(); while (avoid.has(qKey(item)) && guard++ < 10); }
    else item = drawFromDeck(subj, avoid);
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

  // =====================================================================
  //  QUIZ ROUNDS: 7 questions per round. Leave any time and continue later,
  //  and use "Back" to look at earlier questions of the round.
  // =====================================================================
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

  // ===== Science flashcard fusion =====
  // Word-only Science questions: type the answer -> the flashcard flips. 2 tries.
  const FC_MAX_TRIES = 2;
  const FC_SECOND_TRY_MULT = 1;    // reward multiplier if right only on the 2nd try (0.5 = half)
  const FC_MAX_ANSWER_CHARS = 40;  // longer answers stay normal MCQs (too hard to type exactly)
  const FC_CELEBRATE_MS = 2000;    // how long the clapping emojis stay on screen

  const fcNorm = s => String(s == null ? '' : s).normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();
  const fcHasDigit = s => /\d/.test(String(s));

  function isFlashcardQ(Q) {
    if (Q.subj !== 'science') return false;
    if (Q.ans.en.length > FC_MAX_ANSWER_CHARS || Q.ans.ms.length > FC_MAX_ANSWER_CHARS) return false;
    return Q.opts.every(o => !fcHasDigit(o.en) && !fcHasDigit(o.ms));
  }
  function fcIsCorrect(Q, typed) {
    const t = fcNorm(typed);
    return !!t && (t === fcNorm(Q.ans.en) || t === fcNorm(Q.ans.ms));
  }

  function fcEnsureStyles() {
    if ($('fcStyles')) return;
    const st = document.createElement('style');
    st.id = 'fcStyles';
    st.textContent = `
.fcScene{position:relative;perspective:900px;margin:10px 0 12px}
.fcScene.fcVibe{animation:fcShake .45s ease-in-out}
.fcCard{display:grid;transform-style:preserve-3d;transition:transform .7s cubic-bezier(.4,.2,.2,1)}
.fcCard.flipped{transform:rotateY(180deg)}
.fcFace{grid-area:1/1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:132px;padding:14px;text-align:center;border:2px solid var(--line,#2d4d52);border-radius:8px;-webkit-backface-visibility:hidden;backface-visibility:hidden}
.fcFront{background:#0e2226}
.fcBack{background:#143036;transform:rotateY(180deg)}
.fcBack.fcHit{border-color:var(--leaf,#7bd36f)}
.fcBack.fcMiss{border-color:var(--gold,#f4c24f)}
.fcAns{font-size:26px;font-weight:800;color:var(--gold,#f4c24f);overflow-wrap:anywhere}
.fcSub{font-size:12.5px;color:var(--muted,#9db4b6)}
.fcRow{display:flex;gap:8px}
.fcRow .inp{flex:1;min-width:0;width:auto}
.fcRow .btn{flex:0 0 auto;text-align:center}
.fcRow .inp.fcShake{border-color:var(--bad,#e5594f);box-shadow:0 0 0 2px var(--bad,#e5594f);animation:fcShake .4s ease-in-out}
.fcRow .inp.fcGlow{border-color:var(--leaf,#7bd36f);box-shadow:0 0 10px 3px rgba(123,211,111,.65);animation:fcGlow 1s ease-in-out}
.fcMsg{min-height:22px;margin:6px 0 0;font-weight:800;font-size:14px}
.fcMsg.bad{color:var(--bad,#e5594f)}
.fcMsg.ok{color:var(--leaf,#7bd36f)}
.fcMsg.meh{color:var(--gold,#f4c24f)}
.fcHints{display:grid;gap:1px;font-size:11.5px;color:#fff}
.fcClaps{position:absolute;inset:0;pointer-events:none}
.fcClap{position:absolute;bottom:12%;font-size:26px;opacity:0;animation:fcFloat 1.7s ease-out forwards}
@keyframes fcShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
@keyframes fcGlow{50%{box-shadow:0 0 18px 6px rgba(123,211,111,.95)}}
@keyframes fcFloat{0%{opacity:0;transform:translateY(0) scale(.6) rotate(0deg)}15%{opacity:1}100%{opacity:0;transform:translateY(-120px) scale(1.15) rotate(var(--r,0deg))}}
@media (prefers-reduced-motion:reduce){.fcCard{transition-duration:.01s}.fcScene.fcVibe,.fcRow .inp.fcShake,.fcRow .inp.fcGlow{animation:none}}`;
    document.head.appendChild(st);
  }

  function fcClap(box) {
    if (!box) return;
    const dur = Math.max(.8, FC_CELEBRATE_MS / 1000 - .3);
    for (let i = 0; i < 10; i++) {
      const e = document.createElement('span');
      e.className = 'fcClap';
      e.textContent = '👏';
      e.style.left = (6 + Math.random() * 84) + '%';
      e.style.animationDuration = dur + 's';
      e.style.animationDelay = (Math.random() * .3).toFixed(2) + 's';
      e.style.setProperty('--r', (Math.random() * 50 - 25).toFixed(0) + 'deg');
      box.appendChild(e);
    }
    setTimeout(() => { box.textContent = ''; }, FC_CELEBRATE_MS);
  }

  function showFlashcard(key, v, ses, Q, rec, head) {
    fcEnsureStyles();
    const N = ses.items.length, L = LANG, O = OTHER(LANG);
    rec.tries = rec.tries || 0;
    const done = !!rec.done;
    const altAns = Q.ans[O] !== Q.ans[L] ? `<div class="fcSub">${esc(Q.ans[O])}</div>` : '';
    const expl = Q.exp[L] ? `<div class="fcSub">${esc(Q.exp[L])}</div>` : '';
    const html = head +
      `<div class="fcScene" id="fcScene"><div class="fcCard${done ? ' flipped' : ''}" id="fcCard">` +
        `<div class="fcFace fcFront"><div class="q" style="margin:0">${esc(Q.q[L])}</div>${Q.q[O] && Q.q[O] !== Q.q[L] ? `<div class="fcSub" style="color:var(--sky,#7cc4e8);font-weight:700">${esc(Q.q[O])}</div>` : ''}<div class="fcSub">${esc(tr('fcFront'))}</div></div>` +
        `<div class="fcFace fcBack${done ? (rec.ok ? ' fcHit' : ' fcMiss') : ''}" id="fcBack"><div class="fcSub">${esc(tr('fcBackLabel'))}</div><div class="fcAns">${esc(Q.ans[L])}</div>${altAns}${expl}</div>` +
      `</div><div class="fcClaps" id="fcClaps"></div></div>` +
      (done ? '' : `<div class="fcRow"><input id="fcInp" class="inp" type="text" maxlength="60" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${esc(tr('fcPh'))}" aria-label="${esc(tr('fcPh'))}"><button type="button" id="fcCheck" class="btn go">${esc(tr('checkBtn'))}</button></div>`) +
      `<p class="fcMsg" id="fcMsg" aria-live="polite"></p>` +
      (done ? '' : `<div class="fcHints"><span>${esc(tr('fcHint1'))}</span><span>${esc(tr('fcHint2'))}</span></div>`);

    openModal(html, [], { noFocus:true });
    wireTop(key, v, true);

    const fcard = $('fcCard'), back = $('fcBack'), msg = $('fcMsg'), scene = $('fcScene');
    const alive = () => fcard.isConnected;   // false once the player has moved to another screen
    const say = (cls, txt) => { msg.className = 'fcMsg ' + cls; msg.textContent = txt; };
    const coinsWord = () => tr('coins').toLowerCase();
    const addNext = () => {
      if (!alive()) return;
      const nx = document.createElement('button');
      nx.type = 'button'; nx.className = 'btn go';
      nx.textContent = v + 1 >= N ? tr('finishRound') : tr('nextQBtn');
      nx.addEventListener('click', () => showQuiz(key, v + 1));
      ($('card').querySelector('.btns') || $('card')).appendChild(nx);
    };

    // Revisiting an answered card (Back button / reload): show it flipped, no animation.
    if (done) {
      say(rec.ok ? 'ok' : 'meh', rec.ok ? tr('fcRight', { gain:rec.gain || 0, coins:coinsWord() }) : tr('fcLuck'));
      addNext();
      return;
    }

    const inp = $('fcInp'), chk = $('fcCheck');
    let over = false;
    const retrigger = (el, cls, ms) => {
      el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
      setTimeout(() => el.classList.remove(cls), ms);
    };
    const flip = ok => {
      back.classList.add(ok ? 'fcHit' : 'fcMiss');
      fcard.classList.add('flipped');
      setTimeout(() => {                       // after the 0.7s flip finishes
        if (!alive()) return;
        if (ok) {
          say('ok', tr('fcRight', { gain:rec.gain, coins:coinsWord() }));
          retrigger(scene, 'fcVibe', 500);     // card vibrates
          fcClap($('fcClaps'));                // clapping hands float up, gone after FC_CELEBRATE_MS
        } else {
          say('meh', tr('fcLuck'));
        }
        addNext();
      }, 700);
    };
    const finish = ok => {
      over = true;
      inp.readOnly = true; chk.disabled = true;
      rec.done = true; rec.ok = ok;
      ses.idx = Math.max(ses.idx, v + 1);
      say('', '');
      if (ok) {
        const mult = rec.tries <= 1 ? 1 : FC_SECOND_TRY_MULT;
        rec.gain = Math.max(1, Math.round((8 + S.level * 3 + Math.min(S.streak, 5)) * mult));
        S.coins += rec.gain; S.kp++; S.streak++;
        S.prog.sci_ok = (S.prog.sci_ok || 0) + 1;
        window.beep(700, .1);
        checkMissions();
        inp.classList.add('fcGlow');           // green outline shines, then the card flips
        setTimeout(() => { if (alive()) flip(true); }, 450);
      } else {
        S.streak = 0;
        flip(false);                           // 2nd miss: just flip, no shake
      }
      S.min += 20; refresh(); save();
    };
    const submit = () => {
      if (over) return;
      const typed = inp.value;
      if (!fcNorm(typed)) { say('meh', tr('fcEmpty')); inp.focus(); return; }   // empty does not use a try
      rec.tries++;
      if (fcIsCorrect(Q, typed)) return finish(true);
      window.beep(160, .2, 'sawtooth');
      if (rec.tries >= FC_MAX_TRIES) return finish(false);
      retrigger(inp, 'fcShake', 450);          // textbox vibrates
      say('bad', tr('fcTryAgain'));            // red "Try again"
      inp.select();
      save();                                  // so leaving and coming back does not reset the tries
    };

    if (rec.tries >= 1) say('bad', tr('fcTryAgain'));   // came back mid-question: 1 chance left
    chk.addEventListener('click', submit);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    inp.focus({ preventScroll:true });
  }

  function showQuiz(key, v) {
    const ses = S.quizzes[key], N = ses.items.length;
    v = Math.max(0, Math.min(v, ses.idx));                 // you can look back, but you cannot skip ahead
    if (v >= N) return showSummary(key);
    const Q = ses.items[v], L = LANG, O = OTHER(LANG);
    const rec = ses.log[v] = ses.log[v] || {};
    const lab = (key === 'mix' ? sText(BLD.find(b => b.id === 'library').name) + ': ' : '') + sText(SUBJ[Q.subj].name);
    const head = topRow(key, v, N, true) + `<h2>${esc(lab)}</h2><p class="tag">${esc(tr('student'))}: ${esc(S.playerName)} · ${esc(tr('streak'))}: ${S.streak}</p>`;
    if (isFlashcardQ(Q)) return showFlashcard(key, v, ses, Q, rec, head);   // word-only Science: type the answer, flip the card
    let answered = rec.choice != null, sealed = needsWorking(Q) && !rec.unlocked && !answered;
    let html = head +
      `<div class="q">${esc(Q.q[L])}</div>` +
      (Q.q[O] && Q.q[O] !== Q.q[L] ? `<div style="color:var(--sky);font-size:14px;font-weight:700;margin-top:-4px">${esc(Q.q[O])}</div>` : '');
    if (sealed) {
      const tipTxt = Q.tip && Q.tip[L] ? esc(Q.tip[L]) + (Q.tip[O] && Q.tip[O] !== Q.tip[L] ? '<br>' + esc(Q.tip[O]) : '') : '';
      html += `<div id="workBox" class="workBox"><div class="tag">${biLines('typeAnswerTitle')}</div>` +
        `<input id="ansInp" class="inp" type="text" inputmode="decimal" autocomplete="off" placeholder="${esc(tr('typeAnswerPh'))}">` +
        (tipTxt ? `<div style="font-size:12px;color:var(--muted)">${tipTxt}</div>` : '') +
        `<button type="button" id="unlockBtn" class="btn go" style="text-align:center">${esc(tr('checkBtn'))}</button>` +
        `<div id="workStatus" style="font-size:12.5px;color:var(--gold);font-weight:700"></div></div>`;
    }
    const btns = Q.opts.map((o, i) => ({
      t: sealed ? `${'ABCD'[i]}.  ${tr('sealedLabel')}` : `${i + 1}.  ${both(o)}`,
      cls: sealed ? 'sealed' : '', off: sealed || answered, fn: () => answer(i)
    }));
    openModal(html, btns, {
      noFocus:true,
      key:e => {
        if (e.key === 'Enter' && answered) { showQuiz(key, v + 1); return; }
        if (sealed || answered) return;
        const n = +e.key;
        if (n >= 1 && n <= Q.opts.length) answer(n - 1);
      }
    });
    wireTop(key, v, true);
    const card = $('card');

    if (answered) {                                        // looking at a question that was already answered
      [...card.querySelectorAll('.btns > .btn')].forEach((b, j) => { if (j === Q.correct) b.classList.add('ok'); else if (j === rec.choice) b.classList.add('no'); });
      const p = document.createElement('p');
      p.style.cssText = 'font-weight:800;color:' + (rec.ok ? 'var(--leaf)' : 'var(--bad)');
      const msg = lg => rec.ok ? trL(lg, 'correctMsg', { gain:rec.gain || 0, exp:Q.exp[lg] }) : trL(lg, 'wrongMsg', { ans:Q.ans[lg], exp:Q.exp[lg] });
      p.innerHTML = esc(msg(L)) + '<br><span style="font-size:.88em;opacity:.85">' + esc(msg(O)) + '</span>';
      card.insertBefore(p, card.querySelector('.btns'));
      const w = document.createElement('div'); w.className = 'btns';
      const nx = document.createElement('button'); nx.type = 'button'; nx.className = 'btn go';
      nx.textContent = v + 1 >= N ? tr('finishRound') : tr('nextQBtn');
      nx.addEventListener('click', () => showQuiz(key, v + 1));
      w.appendChild(nx); card.appendChild(w); nx.focus({ preventScroll:true });
      return;
    }

    if (sealed) {                                          // calculation question: type the answer to open the choices
      const inp = $('ansInp'), box = $('workBox'), stat = $('workStatus'), uBtn = $('unlockBtn');
      const ansVal = parseTyped(Q.ans.en);
      const say = (html, color) => { stat.style.color = color; stat.innerHTML = html; };
      const check = () => {
        const typed = parseTyped(inp.value);
        if (isNaN(typed)) { say(biLines('msgNaN'), 'var(--bad)'); inp.focus(); return; }
        const verdict = isNaN(ansVal) ? 'exact' : judgeTyped(typed, ansVal);
        if (verdict === 'far') {
          say(biLines('msgFar'), 'var(--bad)');
          box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); window.beep(160, .15, 'sawtooth'); inp.focus(); return;
        }
        rec.unlocked = true; sealed = false; save();
        inp.readOnly = true; box.classList.remove('shake'); box.classList.add('done'); uBtn.style.display = 'none';
        say(biLines(verdict === 'exact' ? 'msgExact' : 'msgNear'), verdict === 'exact' ? 'var(--leaf)' : 'var(--gold)');
        window.beep(580, .08);
        [...card.querySelectorAll('.btns > .btn')].forEach((b, idx) => { b.disabled = false; b.classList.remove('sealed'); b.textContent = `${idx + 1}.  ${both(Q.opts[idx])}`; });
      };
      uBtn.addEventListener('click', check);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
      inp.focus({ preventScroll:true });
    }

    function answer(i) {
      if (answered || sealed) return;
      answered = true;
      const ok = i === Q.correct;
      rec.choice = i; rec.ok = ok; ses.idx = Math.max(ses.idx, v + 1);
      if (ok) {
        const gain = 8 + S.level * 3 + Math.min(S.streak, 5);
        rec.gain = gain; S.coins += gain; S.kp++; S.streak++;
        if (Q.subj === 'math') S.prog.math_ok = (S.prog.math_ok || 0) + 1;
        else S.prog.sci_ok = (S.prog.sci_ok || 0) + 1;
        window.beep(700, .1); setTimeout(() => window.beep(930, .12), 90);
        checkMissions();
      } else {
        S.streak = 0;
        window.beep(160, .2, 'sawtooth');
      }
      S.min += 20; refresh(); save();
      showQuiz(key, v);                                    // redraw this page with the result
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
    cx.strokeStyle = 'rgba(0,0,0,.2)'; cx.lineWidth = 2;
    [y + 8, y + 18].forEach(yy => { const f = (yy - top) / (bot - top); cx.beginPath(); cx.moveTo(x + 14 - 24 * f, yy); cx.lineTo(x + w - 14 + 24 * f, yy); cx.stroke(); });
    cx.fillStyle = 'rgba(0,0,0,.22)'; cx.fillRect(x - 10, bot - 3, w + 20, 3);
    if (b.kind === 'home') { cx.fillStyle = '#7a4a3a'; cx.fillRect(x + w - 30, y - 12, 10, 18); }
    if (b.kind === 'subject') { cx.fillStyle = '#4a3a28'; cx.fillRect(x + w / 2 - 1, top - 18, 2, 20); cx.fillStyle = SUBJ[b.subj].col; cx.fillRect(x + w / 2 + 1, top - 18, 14, 8); }
    if (b.kind === 'library' || b.kind === 'missions') { cx.fillStyle = '#4a3a28'; cx.fillRect(x + w / 2 - 1, top - 18, 2, 20); cx.fillStyle = b.kind === 'missions' ? '#f4c24f' : '#f4efe0'; cx.fillRect(x + w / 2 + 1, top - 18, 14, 8); }
    if (b.kind === 'school') {
      cx.fillStyle = '#eadfc4'; cx.fillRect(x + w / 2 - 13, top - 22, 26, 22); cx.strokeStyle = '#8a7a58'; cx.strokeRect(x + w / 2 - 13, top - 22, 26, 22);
      cx.fillStyle = rc; cx.beginPath(); cx.moveTo(x + w / 2 - 17, top - 22); cx.lineTo(x + w / 2, top - 38); cx.lineTo(x + w / 2 + 17, top - 22); cx.closePath(); cx.fill();
      cx.fillStyle = '#f4c24f'; cx.beginPath(); cx.arc(x + w / 2, top - 12, 5, 0, 7); cx.fill();
    }
    const bLabel = sText(b.name);
    cx.font = '700 11px "Pixelify Sans",ui-monospace,monospace'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    const tw = cx.measureText(bLabel).width; cx.fillStyle = '#2a1d12'; cx.fillRect(x + w / 2 - tw / 2 - 7, wt + 9, tw + 14, 17); cx.fillStyle = '#f4efe0'; cx.fillText(bLabel, x + w / 2, wt + 18);
    const wy = wt + 36;
    for (let i = 0; i < b.w; i++) { if (i === (b.w >> 1) || i % 2) continue; const wx = x + i * TS + 7; cx.fillStyle = '#8cc7e8'; cx.fillRect(wx, wy, 18, 14); cx.strokeStyle = '#5a6a73'; cx.lineWidth = 2; cx.strokeRect(wx, wy, 18, 14); cx.beginPath(); cx.moveTo(wx + 9, wy); cx.lineTo(wx + 9, wy + 14); cx.stroke(); }
    const dx = b.dx * TS; cx.fillStyle = '#5a3a22'; cx.fillRect(dx + 3, y + h - TS + 3, TS - 6, TS - 3); cx.fillStyle = '#f4c24f'; cx.fillRect(dx + TS - 10, y + h - TS * .5, 3, 3);
    if (nearB === b && !modalOpen) { const by = y + h - TS - 12 + Math.sin(t / 200) * 2; cx.fillStyle = '#f4efe0'; cx.beginPath(); cx.arc(dx + 16, by, 10, 0, 7); cx.fill(); cx.strokeStyle = '#10262a'; cx.lineWidth = 2; cx.stroke(); cx.fillStyle = '#10262a'; cx.font = '800 13px Nunito,sans-serif'; cx.fillText('E', dx + 16, by + 1); }
  }
  // =====================================================================
  //  QUEST ARROWS: one numbered arrow for every unfinished quest (1 = first quest, 2 = second ...)
  // =====================================================================
  const NAV_COL = '#f4c24f';
  function missionTarget(m) {
    const door = b => ({ x:(b.dx + .5) * TS, y:(b.y + b.h) * TS - 2, name:sText(b.name) });
    if (m.type === 'math_ok') { const b = BLD.find(x => x.subj === 'math'); return b ? door(b) : null; }
    if (m.type === 'sci_ok') { const b = BLD.find(x => x.subj === 'science'); return b ? door(b) : null; }
    const nearest = (list, name) => {
      let best = null, bd = 1e12;
      for (const k of list) {
        const x = (k % W + .5) * TS, y = ((k / W | 0) + .5) * TS, d = Math.hypot(x - S.px, y - S.py);
        if (d < bd) { bd = d; best = { x, y, name }; }
      }
      return best;
    };
    const crops = Object.keys(S.crops).map(Number), soil = [];
    if (m.type === 'harvest') {
      const hit = nearest(crops.filter(k => stageOf(S.crops[k]) === 3), tr('navRipe')) || nearest(crops, tr('navGrowing'));
      if (hit) return hit;
    }
    if (m.type === 'harvest' || m.type === 'water') {
      for (let i = 0; i < tiles.length; i++) if (tiles[i] === T.SOIL && (m.type === 'harvest' || !wet[i])) soil.push(i);
      const hit = nearest(soil, m.type === 'water' ? tr('navDry') : tr('navSoil'));
      if (hit) return hit;
    }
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
    const badge = (x, y, n, big) => {
      cx.fillStyle = '#10262a'; cx.strokeStyle = NAV_COL; cx.lineWidth = 2;
      cx.beginPath(); cx.arc(x, y, big ? 9 : 7.5, 0, 7); cx.fill(); cx.stroke();
      cx.fillStyle = '#f4efe0'; cx.font = '800 ' + (big ? 12 : 10.5) + 'px Nunito,sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(String(n), x, y + .5);
    };
    cx.save();
    cx.lineJoin = 'round';
    navTargets.forEach((nt, k) => {
      const tx = nt.x - ox, ty = nt.y - oy, bob = Math.sin(t / 220 + k) * 4;
      cx.globalAlpha = nt.tracked ? 1 : .8;
      if (tx > 10 && tx < vwW - 10 && ty > 24 && ty < vhW - 10) {            // destination is on the screen: bobbing marker
        cx.fillStyle = NAV_COL; cx.strokeStyle = '#10262a'; cx.lineWidth = 3;
        cx.beginPath(); cx.moveTo(tx, ty - 6 + bob); cx.lineTo(tx - 9, ty - 21 + bob); cx.lineTo(tx + 9, ty - 21 + bob); cx.closePath(); cx.stroke(); cx.fill();
        badge(tx, ty - 31 + bob, nt.n, nt.tracked);
      }
      const dx = nt.x - S.px, dy = nt.y - S.py, dist = Math.hypot(dx, dy);
      if (dist <= TS * 4) return;
      const a = Math.atan2(dy, dx), R = 54 + k * 15 + Math.sin(t / 260) * 3, ax = pxs + Math.cos(a) * R, ay = pys + Math.sin(a) * R, sc = nt.tracked ? 1 : .8;
      cx.save(); cx.translate(ax, ay); cx.rotate(a); cx.scale(sc, sc);
      cx.fillStyle = NAV_COL; cx.strokeStyle = '#10262a'; cx.lineWidth = 3;
      cx.beginPath(); cx.moveTo(15, 0); cx.lineTo(-8, -10); cx.lineTo(-3, 0); cx.lineTo(-8, 10); cx.closePath(); cx.stroke(); cx.fill();
      cx.restore();
      badge(ax - Math.cos(a) * 17 * sc, ay - Math.sin(a) * 17 * sc, nt.n, nt.tracked);
      if (nt.tracked) {
        const l1 = nt.n + '. ' + nt.title, l2 = nt.name + ' · ' + Math.round(dist / TS) + ' m', up = Math.sin(a) > 0, ly = ay + (up ? -34 : 30);
        cx.font = '800 11px Nunito,sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.lineWidth = 3; cx.strokeStyle = '#10262a'; cx.fillStyle = '#f4efe0';
        cx.strokeText(l1, ax, ly); cx.fillText(l1, ax, ly); cx.strokeText(l2, ax, ly + 13); cx.fillText(l2, ax, ly + 13);
      }
    });
    cx.restore();
  }
  function updateNavBtn() {
    if (!navBtn) return;
    navBtn.textContent = tr('navBtn');
    navBtn.style.borderColor = S.nav === false ? '' : 'var(--gold)';
    navBtn.style.opacity = S.nav === false ? '.6' : '1';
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

  // ---- the tool in the character's hand (shows what is equipped) ----
  function drawHeld(g, x, y, dir, bob, tool) {
    const hx = dir === 'l' ? x - 8 : x + 8, hy = y - 10 + bob, flip = dir === 'l' ? -1 : 1;
    if (tool === 0) {                                      // hoe
      g.fillStyle = '#8a5a33'; g.fillRect(hx - 1, hy - 15, 2.5, 20);
      g.fillStyle = '#9aa3a8'; g.fillRect(hx - 1 - (flip > 0 ? 0 : 5), hy - 17, 7, 3.5);
    } else if (tool === 1) {                               // watering can
      g.fillStyle = '#5b8dd9'; g.fillRect(hx - 4, hy - 7, 9, 8);
      g.fillStyle = '#3f6bb0'; g.fillRect(flip > 0 ? hx + 5 : hx - 9, hy - 6, 4, 2.5);
      g.fillStyle = '#d8dde0'; g.fillRect(hx - 3, hy - 9, 7, 2);
    } else {                                               // seed packet (colour of the crop)
      const sub = SUBJ[ORDER[tool - 2]];
      g.fillStyle = '#f4efe0'; g.fillRect(hx - 4, hy - 10, 8, 11);
      g.fillStyle = sub ? sub.col : '#84cc7e'; g.fillRect(hx - 3, hy - 7, 6, 6);
    }
  }

  function darkness() { const h = S.min / 60; let a = 0; if (h < 7) a = .38 * (7 - h); else if (h >= 17.5) a = Math.min(.62, (h - 17.5) / 4.5 * .62); if (S.rain) a += .1; return Math.min(.7, a); }
  function render(t) {
    cx.setTransform(dpr * Z, 0, 0, dpr * Z, 0, 0);
    const vwW = vw / Z, vhW = vh / Z;
    cx.fillStyle = '#3f8fc4'; cx.fillRect(0, 0, vwW, vhW);
    cx.save(); cx.translate(-Math.round(cam.x), -Math.round(cam.y));
    const x0 = Math.max(0, Math.floor(cam.x / TS)), x1 = Math.min(W - 1, Math.floor((cam.x + vwW) / TS)), y0 = Math.max(0, Math.floor(cam.y / TS)), y1 = Math.min(H - 1, Math.floor((cam.y + vhW) / TS));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) drawTile(x, y, t);
    if (started && !modalOpen) { const [tx, ty] = target(), c0 = (tx >= 0 && ty >= 0 && tx < W && ty < H) ? S.crops[ty * W + tx] : null; if (S.tool >= 0 || (c0 && stageOf(c0) === 3)) { cx.strokeStyle = 'rgba(255,255,255,.85)'; cx.lineWidth = 2; cx.setLineDash([5, 4]); cx.strokeRect(tx * TS + 2, ty * TS + 2, TS - 4, TS - 4); cx.setLineDash([]); } }
    const spr = [];
    for (let y = Math.max(0, y0 - 1); y <= Math.min(H - 1, y1 + 1); y++) for (let x = x0; x <= x1; x++) if (tiles[y * W + x] === T.TREE) spr.push({ y:(y + 1) * TS, f:() => drawTree(x, y) });
    for (const b of BLD) { if ((b.x + b.w) * TS < cam.x - 40 || b.x * TS > cam.x + vwW + 40 || (b.y + b.h) * TS < cam.y - 60 || (b.y - 2) * TS > cam.y + vhW) continue; spr.push({ y:(b.y + b.h) * TS - 2, f:() => drawBuilding(b, t) }); }
    for (const n of NPCS) spr.push({ y:n.y, f:() => drawHeroSprite(cx, n.x, n.y, n.dir, n.dx || n.dy, t, n.skin) });
    const mv = !!(down.size || joyVec.active || tdir.up || tdir.down || tdir.left || tdir.right) && !modalOpen;
    spr.push({ y:S.py, f:() => drawHeroSprite(cx, S.px, S.py, S.dir, mv, t, S.skin, S.playerName, S.tool) });
    spr.sort((a, b) => a.y - b.y); spr.forEach(s => s.f());
    cx.font = '800 12px Nunito,sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'alphabetic'; cx.lineWidth = 3; cx.strokeStyle = '#10262a';
    for (const f of FX) { cx.globalAlpha = Math.min(1, f.t * 2); cx.strokeText(f.txt, f.x, f.y); cx.fillStyle = f.col; cx.fillText(f.txt, f.x, f.y); }
    cx.globalAlpha = 1; cx.restore();
    const a = darkness();
    if (a > 0) { cx.fillStyle = 'rgba(10,18,60,' + a.toFixed(3) + ')'; cx.fillRect(0, 0, vwW, vhW); }
    if (S.rain) { cx.strokeStyle = 'rgba(190,215,255,.5)'; cx.lineWidth = 1; cx.beginPath(); for (let i = 0; i < 110; i++) { const rx = (i * 97 + t * .25) % (vwW + 40), ry = (i * 53 + t * .9) % vhW; cx.moveTo(rx, ry); cx.lineTo(rx - 4, ry + 9); } cx.stroke(); }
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
      if (joyVec.active) {
        mx = joyVec.x;
        my = joyVec.y;
      } else {
        if (down.has('a') || down.has('arrowleft') || tdir.left) mx -= 1;
        if (down.has('d') || down.has('arrowright') || tdir.right) mx += 1;
        if (down.has('w') || down.has('arrowup') || tdir.up) my -= 1;
        if (down.has('s') || down.has('arrowdown') || tdir.down) my += 1;
      }
      if (mx || my) {
        const mag = Math.min(1, Math.hypot(mx, my));
        const l = Math.hypot(mx, my) || 1;
        mx = (mx / l) * mag;
        my = (my / l) * mag;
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
  addEventListener('blur', resetTouchInputs);

  (function setupJoystick() {
    const touchRoot = $('touch');
    const dpad = $('dpad');
    if (!touchRoot || !dpad) return;

    dpad.innerHTML = '';
    dpad.id = 'joystick';
    dpad.style.cssText = 'position:relative;width:118px;height:118px;border-radius:999px;background:rgba(16,38,42,.72);border:2px solid var(--line);touch-action:none;user-select:none;flex:0 0 auto';

    const knob = document.createElement('div');
    knob.id = 'joyKnob';
    knob.style.cssText = 'position:absolute;left:50%;top:50%;width:48px;height:48px;border-radius:999px;background:var(--gold);border:2px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,.35);transform:translate(-50%,-50%);pointer-events:none';
    dpad.appendChild(knob);

    const maxR = 34;
    let activePointerId = null;

    const updateStick = (clientX, clientY) => {
      const rect = dpad.getBoundingClientRect();
      const cx0 = rect.left + rect.width / 2;
      const cy0 = rect.top + rect.height / 2;
      let dx = clientX - cx0;
      let dy = clientY - cy0;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) {
        dx = (dx / dist) * maxR;
        dy = (dy / dist) * maxR;
      }
      knob.style.transform = `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px))`;
      if (dist < 6) {
        joyVec.x = 0;
        joyVec.y = 0;
        joyVec.active = false;
      } else {
        joyVec.x = dx / maxR;
        joyVec.y = dy / maxR;
        joyVec.active = true;
      }
    };

    dpad.addEventListener('pointerdown', e => {
      e.preventDefault();
      activePointerId = e.pointerId;
      dpad.setPointerCapture(e.pointerId);
      updateStick(e.clientX, e.clientY);
    });
    dpad.addEventListener('pointermove', e => {
      if (e.pointerId !== activePointerId) return;
      e.preventDefault();
      updateStick(e.clientX, e.clientY);
    });
    const releaseStick = e => {
      if (activePointerId !== null && e.pointerId !== activePointerId) return;
      activePointerId = null;
      joyVec.x = 0;
      joyVec.y = 0;
      joyVec.active = false;
      knob.style.transform = 'translate(-50%, -50%)';
    };
    dpad.addEventListener('pointerup', releaseStick);
    dpad.addEventListener('pointercancel', releaseStick);
    dpad.addEventListener('lostpointercapture', releaseStick);
  })();

  $('bUse').addEventListener('pointerdown', e => { e.preventDefault(); useTool(); useCd = .28; useHeld = true; });
  ['pointerup','pointerleave','pointercancel'].forEach(ev => $('bUse').addEventListener(ev, () => { useHeld = false; }));
  $('bTalk').addEventListener('pointerdown', e => { e.preventDefault(); interact(); });
  if (window.matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window) {
    $('touch').classList.add('show');
    document.body.classList.add('touchUI');
  }
  // Portrait phones: the on-screen controls are drawn on top of hotbar slots 1 and 3, so taps on them never reach the hotbar.
  // Lift the hotbar to the right, above the USE/TALK buttons (and the toast above it) so every slot can be tapped.
  (function () {
    const st = document.createElement('style');
    st.textContent = '@media (max-width:520px) and (min-height:541px){' +
      'body.touchUI #hotbar{left:auto;right:max(16px,env(safe-area-inset-right,16px));transform:none;bottom:calc(max(20px,env(safe-area-inset-bottom,20px)) + 114px)}' +
      'body.touchUI #toast{bottom:calc(max(20px,env(safe-area-inset-bottom,20px)) + 141px + 2*clamp(48px,13vw,60px))}' +
      '}';
    document.head.appendChild(st);
  })();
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
      </div>
      <div class="keys">
        <b>${escapeHtml(tr('kMove'))}</b><span>${escapeHtml(tr('kMoveV'))}</span>
        <b>${escapeHtml(tr('kFarm'))}</b><span>${escapeHtml(tr('kFarmV'))}</span>
        <b>${escapeHtml(tr('kBuild'))}</b><span>${escapeHtml(tr('kBuildV'))}</span>
      </div>`, btns, {
      noFocus:true,
      key:e => {
        if (e.key === 'Enter') {
          const typed = $('playerNameInp').value.trim();
          if (sv && savedName && (!typed || typed === savedName)) begin(sv, savedName);
          else if (typed) { try { localStorage.removeItem(KEY); } catch (err) {} S = defaults(); begin(null, typed); }
          else { toast(tr('enterNameAlert')); $('playerNameInp').focus(); }
        }
      }
    });
    $('pickEn').addEventListener('click', () => { setLanguage('en', true); intro(); });
    $('pickMs').addEventListener('click', () => { setLanguage('ms', true); intro(); });
    setTimeout(() => { const inp = $('playerNameInp'); if (inp) inp.focus(); }, 50);
  }

  applyLanguageChrome();
  resize(); buildHotbar(); refresh(); snapCam(); intro();
  requestAnimationFrame(loop);
  setInterval(() => {
    if (started && !modalOpen) autoSyncSheet(true);
  }, AUTO_SYNC_INTERVAL_MS);
})();
