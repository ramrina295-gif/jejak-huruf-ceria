/* =========================================================================
 * Jejak Huruf Ceria — Logika permainan & tracing
 * ========================================================================= */
(function () {
  'use strict';

  const { GUIDE, LETTERS, NUMBERS, numberGlyphs, glyphsFor, displayChar, lettersForMode, glyphHasDescender } = window.JHC_LETTERS;
  const { PATTERNS, patternGlyphs } = window.JHC_PATTERNS;
  const AUDIO = window.JHC_AUDIO;
  const NAV = window.JHC_SAFE_NAV;

  /* ---------- Konstanta tracing (dalam satuan glyph, 1 huruf = 100) ---------- */
  const SAMPLE_STEP = 2;     // jarak antar titik sampel jalur
  const TOLERANCE = 11;      // seberapa jauh jari boleh melenceng dari jalur
  const START_TOLERANCE = 13;// radius titik mulai
  const LOOKAHEAD = 10;      // maks. sampel yang boleh dilompati per gerakan
  const PALM_SIZE = 75;      // sentuhan selebar ini (px) dianggap telapak tangan
  const STROKE_COLORS = ['#ff6b6b', '#ffa94d', '#ffd43b', '#51cf66', '#339af0', '#845ef7'];
  const VIEW_TOP = 2;        // batas atas area gambar
  const VIEW_BOTTOM_NORMAL = 88;
  const VIEW_BOTTOM_DESC = 106;

  /* ---------- State ---------- */
  const state = {
    set: 'letters',    // 'letters' (huruf), 'numbers' (angka) atau 'patterns' (gambar pola)
    mode: localStorage.getItem('jhc-mode') || 'upper',
    index: 0,
    strokes: [],       // { samples: [[x,y]...], color, isDot }
    strokeIdx: 0,
    progress: 0,       // indeks sampel yang sudah ditelusuri pada stroke aktif
    done: false,
    unitsWide: 100,
    hasDescender: false,
    // pointer
    activePointerId: null,
    finger: null,      // posisi jari (satuan glyph)
    offPath: false,
    sparkles: [],
    view: { scale: 1, ox: 0, oy: 0 }
  };
  if (!['upper', 'lower', 'pair'].includes(state.mode)) state.mode = 'upper';

  const stars = JSON.parse(localStorage.getItem('jhc-stars') || '{}');

  /* ---------- DOM ---------- */
  const $ = (id) => document.getElementById(id);
  const canvas = $('board');
  const ctx = canvas.getContext('2d');
  const wrap = $('canvasWrap');

  /* ---------- Persiapan stroke ---------- */
  function resample(points) {
    if (points.length === 1) return [points[0].slice()];
    const out = [points[0].slice()];
    let carry = 0;
    for (let i = 1; i < points.length; i++) {
      const [x0, y0] = points[i - 1];
      const [x1, y1] = points[i];
      const seg = Math.hypot(x1 - x0, y1 - y0);
      let d = SAMPLE_STEP - carry;
      while (d <= seg) {
        const t = d / seg;
        out.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]);
        d += SAMPLE_STEP;
      }
      carry = seg - (d - SAMPLE_STEP);
    }
    const last = points[points.length - 1];
    const tail = out[out.length - 1];
    if (Math.hypot(last[0] - tail[0], last[1] - tail[1]) > 0.3) out.push(last.slice());
    return out;
  }

  function currentLetters() {
    if (state.set === 'patterns') return PATTERNS;
    return state.set === 'numbers' ? NUMBERS : lettersForMode(state.mode);
  }
  function itemChar(item) {
    if (state.set === 'patterns') return item.icon;
    return state.set === 'numbers' ? item.key : displayChar(item, state.mode);
  }
  function starKey(item) {
    // format lama "mode:huruf" dipertahankan agar bintang yang sudah ada tetap terbaca
    if (state.set === 'patterns') return `gbr:${item.key}`;
    return state.set === 'numbers' ? `num:${item.key}` : `${state.mode}:${item.key}`;
  }
  const SET_TEXT = {
    letters: { menu: 'Pilih Huruf', skip: 'Lewati Huruf', retry: 'Ulangi Huruf', next: 'Huruf Berikutnya' },
    numbers: { menu: 'Pilih Angka', skip: 'Lewati Angka', retry: 'Ulangi Angka', next: 'Angka Berikutnya' },
    patterns: { menu: 'Pilih Pola', skip: 'Lewati Pola', retry: 'Ulangi Pola', next: 'Pola Berikutnya' }
  };
  function currentLetter() {
    return currentLetters()[state.index];
  }

  function loadLetter(index, { speak = true } = {}) {
    const list = currentLetters();
    state.index = ((index % list.length) + list.length) % list.length;
    const letter = list[state.index];
    const glyphs = state.set === 'patterns' ? patternGlyphs(letter)
      : state.set === 'numbers' ? numberGlyphs(letter) : glyphsFor(letter, state.mode);

    state.strokes = [];
    let colorIdx = 0;
    glyphs.forEach((g) => {
      g.strokes.forEach((s) => {
        const shifted = s.map(([x, y]) => [x + g.offsetX, y]);
        state.strokes.push({
          samples: resample(shifted),
          isDot: s.length === 1,
          color: STROKE_COLORS[colorIdx++ % STROKE_COLORS.length],
          glyphKind: g.kind
        });
      });
    });
    state.unitsWide = state.set === 'patterns' ? letter.width : glyphs.length * 100;
    state.hasDescender = glyphs.some(glyphHasDescender);
    state.strokeIdx = 0;
    state.progress = 0;
    state.done = false;
    state.finger = null;
    state.offPath = false;
    state.sparkles = [];
    releasePointer();

    $('letterBig').textContent = itemChar(letter);
    const emojiEl = $('emoji');
    if (state.set === 'patterns') {
      $('word').textContent = letter.name;
      emojiEl.textContent = letter.emoji;
      emojiEl.classList.remove('count', 'place');
      emojiEl.style.removeProperty('--cols');
    } else if (state.set === 'numbers') {
      $('word').textContent = letter.name;
      // benda disusun per baris 5 agar mudah dihitung (5 + 3 = 8)
      emojiEl.textContent = '';
      emojiEl.classList.remove('count', 'place');
      if (letter.placeValue) {
        // 11–100: tiap puluhan = satu batang berisi 10 kotak, satuan = emoji
        renderPlaceValue(emojiEl, letter);
      } else {
        const n = Math.max(1, letter.count);
        for (let i = 0; i < n; i++) emojiEl.appendChild(document.createElement('span')).textContent = letter.emoji;
        emojiEl.classList.toggle('count', letter.count > 1);
        emojiEl.style.setProperty('--cols', Math.min(5, n));
      }
    } else {
      $('word').textContent = state.mode === 'lower' ? letter.word.toLowerCase() : letter.word;
      emojiEl.textContent = letter.emoji;
      emojiEl.classList.remove('count', 'place');
      emojiEl.style.removeProperty('--cols');
    }
    $('wordCard').classList.toggle('lower', state.set === 'letters' && state.mode === 'lower');
    $('letterBig').classList.toggle('long', itemChar(letter).length >= 3);
    setCompleteUI(false);
    $('celebrate').innerHTML = '';
    layout();
    updateModeButtons();
    if (speak) setTimeout(() => speakItem(letter), 150);
  }

  /** Gambar nilai tempat: batang puluhan + emoji satuan. */
  function renderPlaceValue(box, num) {
    box.classList.add('place');
    const tens = Math.floor(num.count / 10);
    const ones = num.count % 10;
    const bars = document.createElement('span');
    bars.className = 'tens';
    for (let i = 0; i < tens; i++) {
      const bar = document.createElement('span');
      bar.className = 'ten-bar';
      for (let j = 0; j < 10; j++) bar.appendChild(document.createElement('i'));
      bars.appendChild(bar);
    }
    box.appendChild(bars);
    if (ones) {
      const o = document.createElement('span');
      o.className = 'ones';
      for (let i = 0; i < ones; i++) o.appendChild(document.createElement('span')).textContent = num.emoji;
      box.appendChild(o);
    }
  }

  function speakItem(item) {
    if (state.set === 'patterns') AUDIO.speakClipSeq([{ clip: `gbr-${item.key}`, text: `Yuk, gambar ${item.name}, ${item.hint}. Mulai dari titik hijau.` }]);
    else if (state.set === 'numbers') AUDIO.speakNumber(item);
    else AUDIO.speakLetter(item, state.mode);
  }

  /** Buka layar tracing untuk 'letters' atau 'numbers' (dipanggil dari Beranda). */
  function open(set) {
    if (state.set !== set) state.index = 0;
    state.set = set;
    // set-numbers = sembunyikan pilihan Huruf Besar/Kecil (juga untuk pola)
    document.body.classList.toggle('set-numbers', set !== 'letters');
    document.body.classList.toggle('set-patterns', set === 'patterns');
    const tx = SET_TEXT[set];
    $('menuLabel').textContent = tx.menu;
    $('btnMenu').setAttribute('aria-label', tx.menu + ' — tahan 1,5 detik');
    $('btnSkip').querySelector('.lbl').textContent = tx.skip;
    $('btnRetry').querySelector('.txt').textContent = tx.retry;
    $('btnNext').querySelector('.txt').textContent = tx.next;
    loadLetter(state.index);
  }

  /* ---------- Ukuran & proyeksi ---------- */
  function layout() {
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const rect = wrap.getBoundingClientRect();
    if (!rect.width || !rect.height) return; // layar tracing sedang tersembunyi
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bottom = state.hasDescender ? VIEW_BOTTOM_DESC : VIEW_BOTTOM_NORMAL;
    const unitsH = bottom - VIEW_TOP;
    const padX = 14;
    const unitsW = state.unitsWide + padX * 2;
    const scale = Math.min(rect.width / unitsW, rect.height / unitsH);
    state.view = {
      scale,
      ox: (rect.width - state.unitsWide * scale) / 2,
      oy: (rect.height - unitsH * scale) / 2 - VIEW_TOP * scale,
      w: rect.width,
      h: rect.height
    };
  }

  const toPx = (x, y) => [state.view.ox + x * state.view.scale, state.view.oy + y * state.view.scale];
  const toUnits = (px, py) => [(px - state.view.ox) / state.view.scale, (py - state.view.oy) / state.view.scale];

  /* ---------- Menggambar ---------- */
  function strokePath(points, upTo = points.length - 1) {
    ctx.beginPath();
    const [sx, sy] = toPx(points[0][0], points[0][1]);
    ctx.moveTo(sx, sy);
    for (let i = 1; i <= upTo && i < points.length; i++) {
      const [x, y] = toPx(points[i][0], points[i][1]);
      ctx.lineTo(x, y);
    }
  }

  function drawGuideLines() {
    if (state.set === 'patterns') return; // pola tidak memakai garis buku tulis
    const v = state.view;
    const x0 = 8;
    const x1 = v.w - 8;
    const s = v.scale;
    const lw = Math.max(1, s * 0.45);

    // area badan huruf kecil diberi warna sangat tipis
    const [, midY] = toPx(0, GUIDE.mid);
    const [, baseY] = toPx(0, GUIDE.base);
    ctx.fillStyle = 'rgba(255, 236, 153, 0.18)';
    ctx.fillRect(x0, midY, x1 - x0, baseY - midY);

    const hline = (y, color, dash, width) => {
      const [, py] = toPx(0, y);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(x0, py);
      ctx.lineTo(x1, py);
      ctx.stroke();
      ctx.restore();
    };
    hline(GUIDE.top, 'rgba(77, 171, 247, 0.55)', [], lw);                   // garis atas
    hline(GUIDE.mid, 'rgba(77, 171, 247, 0.55)', [s * 2.2, s * 1.8], lw);  // garis tengah putus-putus
    hline(GUIDE.base, 'rgba(250, 82, 82, 0.6)', [], lw * 1.5);             // garis dasar
    if (state.hasDescender) {
      hline(GUIDE.desc, 'rgba(77, 171, 247, 0.3)', [s, s * 1.5], lw);      // garis ekor
    }
  }

  function drawStroke(stroke, i) {
    const s = state.view.scale;
    const pts = stroke.samples;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // bayangan huruf
    if (stroke.isDot) {
      const [x, y] = toPx(pts[0][0], pts[0][1]);
      ctx.fillStyle = '#e9ecef';
      ctx.beginPath(); ctx.arc(x, y, s * 6.5, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = '#e9ecef';
      ctx.lineWidth = s * 12;
      strokePath(pts); ctx.stroke();
      // jalur bantu putus-putus
      ctx.save();
      ctx.strokeStyle = i === state.strokeIdx && !state.done ? '#adb5bd' : '#ced4da';
      ctx.lineWidth = s * 1.1;
      ctx.setLineDash([s * 2.5, s * 2.5]);
      strokePath(pts); ctx.stroke();
      ctx.restore();
    }
  }

  function drawFilled(stroke, upTo) {
    const s = state.view.scale;
    const pts = stroke.samples;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (stroke.isDot) {
      const [x, y] = toPx(pts[0][0], pts[0][1]);
      ctx.fillStyle = stroke.color;
      ctx.beginPath(); ctx.arc(x, y, s * 6.5, 0, Math.PI * 2); ctx.fill();
      return;
    }
    if (upTo < 1) return;
    ctx.strokeStyle = stroke.color;
    ctx.lineWidth = s * 10;
    strokePath(pts, upTo); ctx.stroke();
    // kilau
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = s * 3;
    strokePath(pts, upTo); ctx.stroke();
  }

  function drawStartMarker(stroke, number, t) {
    const s = state.view.scale;
    const pts = stroke.samples;
    const [x, y] = toPx(pts[0][0], pts[0][1]);
    const pulse = 1 + Math.sin(t / 250) * 0.12;

    if (state.progress === 0) {
      ctx.fillStyle = 'rgba(81, 207, 102, 0.25)';
      ctx.beginPath(); ctx.arc(x, y, s * 9 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2f9e44';
      ctx.beginPath(); ctx.arc(x, y, s * 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${Math.round(s * 6.5)}px "Baloo 2", "Comic Sans MS", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(number), x, y + s * 0.4);

      // panah arah
      if (!stroke.isDot && pts.length > 6) {
        const a = pts[Math.min(6, pts.length - 1)];
        const b = pts[Math.min(10, pts.length - 1)];
        const [ax, ay] = toPx(a[0], a[1]);
        const [bx, by] = toPx(b[0], b[1]);
        const ang = Math.atan2(by - ay, bx - ax);
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(ang);
        ctx.fillStyle = '#2f9e44';
        ctx.beginPath();
        ctx.moveTo(s * 4, 0);
        ctx.lineTo(-s * 2.5, -s * 3);
        ctx.lineTo(-s * 2.5, s * 3);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    } else if (!stroke.isDot) {
      // titik target berikutnya berdenyut
      const p = pts[Math.min(state.progress, pts.length - 1)];
      const [px, py] = toPx(p[0], p[1]);
      ctx.fillStyle = 'rgba(255, 212, 59, 0.45)';
      ctx.beginPath(); ctx.arc(px, py, s * 7 * pulse, 0, Math.PI * 2); ctx.fill();
    }
  }

  function drawFinger() {
    if (!state.finger) return;
    const s = state.view.scale;
    const [x, y] = toPx(state.finger[0], state.finger[1]);
    ctx.fillStyle = state.offPath ? 'rgba(250, 82, 82, 0.35)' : 'rgba(51, 154, 240, 0.35)';
    ctx.beginPath(); ctx.arc(x, y, s * 5, 0, Math.PI * 2); ctx.fill();
  }

  function drawSparkles(dt) {
    const s = state.view.scale;
    state.sparkles = state.sparkles.filter((p) => (p.life -= dt) > 0);
    state.sparkles.forEach((p) => {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 0.00004 * dt;
      const [x, y] = toPx(p.x, p.y);
      ctx.globalAlpha = Math.max(0, p.life / p.max);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(x, y, s * p.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function spawnSparkles(x, y, color, n = 6) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 0.01 + Math.random() * 0.025;
      state.sparkles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 0.8 + Math.random() * 1.2, color, life: 600, max: 600 });
    }
  }

  let lastT = performance.now();
  function render(t) {
    const dt = Math.min(64, t - lastT);
    lastT = t;
    if (document.body.dataset.screen !== 'trace') { requestAnimationFrame(render); return; }
    const v = state.view;
    ctx.clearRect(0, 0, v.w || canvas.width, v.h || canvas.height);
    drawGuideLines();
    state.strokes.forEach(drawStroke);
    state.strokes.forEach((st, i) => {
      if (i < state.strokeIdx || state.done) drawFilled(st, st.samples.length - 1);
      else if (i === state.strokeIdx) drawFilled(st, state.progress);
    });
    if (!state.done && state.strokes[state.strokeIdx]) {
      drawStartMarker(state.strokes[state.strokeIdx], state.strokeIdx + 1, t);
    }
    drawFinger();
    drawSparkles(dt);
    requestAnimationFrame(render);
  }

  /* ---------- Logika tracing ---------- */
  function advanceTo(pt) {
    const stroke = state.strokes[state.strokeIdx];
    if (!stroke) return;
    const pts = stroke.samples;

    if (stroke.isDot) {
      if (Math.hypot(pt[0] - pts[0][0], pt[1] - pts[0][1]) <= START_TOLERANCE) completeStroke();
      return;
    }

    let best = -1;
    const end = Math.min(pts.length - 1, state.progress + LOOKAHEAD);
    for (let i = state.progress; i <= end; i++) {
      if (Math.hypot(pt[0] - pts[i][0], pt[1] - pts[i][1]) <= TOLERANCE) best = i;
    }
    if (best > state.progress) {
      if (Math.random() < 0.3) spawnSparkles(pts[best][0], pts[best][1], stroke.color, 2);
      state.progress = best;
    }
    // apakah jari sudah terlalu jauh dari titik terakhir yang dilacak?
    const cur = pts[state.progress];
    state.offPath = Math.hypot(pt[0] - cur[0], pt[1] - cur[1]) > TOLERANCE * 2.2;

    if (state.progress >= pts.length - 2) completeStroke();
  }

  function completeStroke() {
    const stroke = state.strokes[state.strokeIdx];
    const last = stroke.samples[stroke.samples.length - 1];
    spawnSparkles(last[0], last[1], stroke.color, 10);
    AUDIO.chime(state.strokeIdx);
    state.strokeIdx++;
    state.progress = 0;
    state.offPath = false;
    if (state.strokeIdx >= state.strokes.length) {
      completeLetter();
    } else {
      // stroke berikutnya dimulai dengan jari baru (angkat dulu)
      releasePointer();
    }
  }

  function completeLetter() {
    state.done = true;
    releasePointer();
    const letter = currentLetter();
    const key = starKey(letter);
    stars[key] = (stars[key] || 0) + 1;
    localStorage.setItem('jhc-stars', JSON.stringify(stars));
    AUDIO.success();
    const praiseMode = state.set === 'patterns' ? 'pattern' : state.set === 'numbers' ? 'number' : state.mode;
    setTimeout(() => AUDIO.speakPraise(letter, praiseMode), 500);
    celebrate();
    setCompleteUI(true);
  }

  function celebrate() {
    const box = $('celebrate');
    box.innerHTML = '';
    const items = ['⭐', '🌟', '🎉', '✨', '🎈'];
    for (let i = 0; i < 26; i++) {
      const el = document.createElement('span');
      el.className = 'confetti';
      el.textContent = items[i % items.length];
      el.style.left = Math.random() * 100 + '%';
      el.style.animationDelay = Math.random() * 0.6 + 's';
      el.style.fontSize = 18 + Math.random() * 22 + 'px';
      box.appendChild(el);
    }
    const badge = document.createElement('div');
    badge.className = 'badge';
    badge.textContent = 'Hebat! ⭐';
    box.appendChild(badge);
  }

  function setCompleteUI(done) {
    $('btnNext').hidden = !done;
    $('btnSkip').hidden = done; // "Lewati" hanya relevan sebelum selesai
    document.body.classList.toggle('letter-done', done);
  }

  /* ---------- Pointer: hanya SATU jari utama ---------- */
  function isPalm(e) {
    return e.pointerType === 'touch' && (e.width > PALM_SIZE || e.height > PALM_SIZE);
  }

  function localPoint(e) {
    const r = canvas.getBoundingClientRect();
    return toUnits(e.clientX - r.left, e.clientY - r.top);
  }

  function releasePointer() {
    if (state.activePointerId !== null) {
      try { canvas.releasePointerCapture(state.activePointerId); } catch (err) { /* abaikan */ }
    }
    state.activePointerId = null;
    state.finger = null;
    state.offPath = false;
    NAV.setTracingLock(false);
  }

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    // Abaikan jari kedua/telapak bila sudah ada jari utama yang aktif
    if (state.activePointerId !== null) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (isPalm(e)) return;
    if (state.done) return;

    const pt = localPoint(e);
    const stroke = state.strokes[state.strokeIdx];
    if (!stroke) return;
    const anchor = stroke.samples[state.progress];
    const radius = state.progress === 0 ? START_TOLERANCE * 1.3 : TOLERANCE * 1.6;
    if (Math.hypot(pt[0] - anchor[0], pt[1] - anchor[1]) > radius) {
      // sentuhan jauh dari titik mulai → hanya beri petunjuk visual
      state.finger = pt;
      state.offPath = true;
      setTimeout(() => { if (state.activePointerId === null) state.finger = null; }, 300);
      return;
    }

    state.activePointerId = e.pointerId;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* abaikan */ }
    NAV.setTracingLock(true);
    state.finger = pt;
    advanceTo(pt);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerId !== state.activePointerId) return; // sentuhan lain diabaikan
    e.preventDefault();
    const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    (events.length ? events : [e]).forEach((ev) => {
      if (state.activePointerId === null) return;
      const pt = localPoint(ev);
      state.finger = pt;
      advanceTo(pt);
    });
  });

  const endPointer = (e) => {
    if (e.pointerId !== state.activePointerId) return;
    releasePointer();
  };
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);
  canvas.addEventListener('lostpointercapture', endPointer);

  // Cadangan untuk browser lama: cegah scroll/zoom dari sentuhan di kanvas
  canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
  canvas.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });

  /* ---------- Mode ---------- */
  const MODE_LABEL = { upper: 'Huruf Besar', lower: 'Huruf Kecil', pair: 'Gabungan' };

  function setMode(mode) {
    if (mode === state.mode) return;
    const key = currentLetter() ? currentLetter().key : null;
    state.mode = mode;
    localStorage.setItem('jhc-mode', mode);
    const list = currentLetters();
    const idx = Math.max(0, list.findIndex((l) => l.key === key));
    NAV.showHint(`Mode: ${MODE_LABEL[mode]}`);
    loadLetter(idx);
    buildMenu();
  }

  function updateModeButtons() {
    document.querySelectorAll('[data-mode]').forEach((b) => {
      const on = b.dataset.mode === state.mode;
      b.classList.toggle('active', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  }

  /* ---------- Menu pilih huruf ---------- */
  // Rentang angka di menu agar 101 kotak tidak menumpuk: 0–10, 11–20, ... 91–100
  const NUM_RANGES = [[0, 10]];
  for (let a = 11; a <= 91; a += 10) NUM_RANGES.push([a, a + 9]);
  let menuRange = 0;
  function rangeOf(index) {
    return Math.max(0, NUM_RANGES.findIndex(([a, b]) => index >= a && index <= b));
  }

  function buildRangeTabs() {
    const tabs = $('menuTabs');
    tabs.innerHTML = '';
    tabs.hidden = state.set !== 'numbers';
    if (tabs.hidden) return;
    NUM_RANGES.forEach(([a, b], r) => {
      const t = document.createElement('button');
      t.type = 'button';
      t.className = 'range-tab' + (r === menuRange ? ' active' : '');
      t.textContent = `${a}–${b}`;
      t.addEventListener('click', () => {
        AUDIO.pop();
        menuRange = r;
        buildMenu();
      });
      tabs.appendChild(t);
    });
  }

  function buildMenu() {
    const grid = $('letterGrid');
    grid.innerHTML = '';
    buildRangeTabs();
    const [lo, hi] = state.set === 'numbers' ? NUM_RANGES[menuRange] : [0, Infinity];
    currentLetters().forEach((l, i) => {
      if (i < lo || i > hi) return;
      const b = document.createElement('button');
      b.className = 'letter-tile' + (i === state.index ? ' current' : '');
      const count = stars[starKey(l)] || 0;
      b.innerHTML = `<span class="ch">${itemChar(l)}</span>` +
        `<span class="em">${l.emoji}</span>` +
        `<span class="st">${count ? '⭐'.repeat(Math.min(3, count)) : '·'}</span>`;
      b.setAttribute('aria-label', state.set === 'patterns' ? `Pola ${l.name}`
        : state.set === 'numbers' ? `Angka ${l.name}` : `Huruf ${itemChar(l)}, ${l.word}`);
      b.addEventListener('click', () => {
        AUDIO.pop();
        closeMenu();
        loadLetter(i);
      });
      grid.appendChild(b);
    });
    $('menuTitle').textContent = SET_TEXT[state.set].menu;
    $('menuMode').textContent = state.set === 'patterns' ? 'Garis & bentuk'
      : state.set === 'numbers' ? '0 – 100' : MODE_LABEL[state.mode];
  }

  function openMenu() {
    menuRange = rangeOf(state.index);
    buildMenu();
    $('menu').hidden = false;
  }
  function closeMenu() {
    $('menu').hidden = true;
  }

  /* ---------- Mute ---------- */
  function updateMuteBtn() {
    const m = AUDIO.isMuted();
    document.querySelectorAll('.mute-icon').forEach((el) => { el.textContent = m ? '🔇' : '🔊'; });
    document.querySelectorAll('.mute-btn').forEach((b) =>
      b.setAttribute('aria-label', (m ? 'Suara mati' : 'Suara hidup') + ' — tahan untuk mengubah'));
  }

  /* ---------- Sambungkan tombol ---------- */
  // Tombol navigasi/pengaturan: TEKAN & TAHAN 1,5 detik
  NAV.makeHoldButton($('btnMenu'), openMenu);
  document.querySelectorAll('.mute-btn').forEach((b) =>
    NAV.makeHoldButton(b, () => { AUDIO.setMuted(!AUDIO.isMuted()); updateMuteBtn(); }));
  NAV.makeHoldButton($('btnHomeTrace'), () => { AUDIO.stopSpeech(); window.JHC_HUB.show(); });
  NAV.makeHoldButton($('btnSkip'), () => loadLetter(state.index + 1), { enabled: () => !state.done });
  document.querySelectorAll('[data-mode]').forEach((b) => {
    NAV.makeHoldButton(b, () => setMode(b.dataset.mode), { enabled: () => b.dataset.mode !== state.mode });
  });

  // Tombol aksi utama anak: SEKALI SENTUH
  NAV.makeTapButton($('btnListen'), () => speakItem(currentLetter()));
  NAV.makeTapButton($('btnRetry'), () => loadLetter(state.index));
  NAV.makeTapButton($('btnNext'), () => loadLetter(state.index + 1));
  NAV.makeTapButton($('btnCloseMenu'), closeMenu);

  $('btnStart').addEventListener('click', () => {
    AUDIO.unlock();
    $('start').hidden = true;
    window.JHC_HUB.show({ greet: true });
  });

  window.addEventListener('resize', () => layout());
  if ('ResizeObserver' in window) new ResizeObserver(() => layout()).observe(wrap);
  window.addEventListener('orientationchange', () => setTimeout(layout, 200));

  /* ---------- Mulai ---------- */
  updateMuteBtn();
  loadLetter(0, { speak: false });
  requestAnimationFrame(render);

  // Untuk pengujian/debug
  window.JHC_GAME = { state, open, loadLetter, setMode, updateMuteBtn, stars, LETTERS, NUMBERS, PATTERNS };
})();
