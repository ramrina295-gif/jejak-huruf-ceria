/* =========================================================================
 * Jejak Huruf Ceria — Beranda & kegiatan tambahan
 *   • Benda    : tebak gambar benda (kosakata Bahasa Indonesia)
 *   • English  : kartu kata + kuis "Find the …"
 *   • Pola     : lanjutkan pola (AB, AAB, ABB, ABC)
 *   • Coding   : susun panah agar kelinci sampai ke wortel
 * Semua tombol jawaban anak = SEKALI SENTUH.
 * Tombol Beranda / Suara / Orang Tua = TEKAN & TAHAN (safe-nav.js).
 * ========================================================================= */
(function () {
  'use strict';

  const AUDIO = window.JHC_AUDIO;
  const NAV = window.JHC_SAFE_NAV;
  const GAME = window.JHC_GAME;
  const CFG = window.JHC_CONFIG || {};
  const $ = (id) => document.getElementById(id);

  /* ---------- Penyimpanan aman ---------- */
  const store = {
    get(k, d) {
      try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; }
    },
    set(k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* penyimpanan penuh/diblokir */ }
    }
  };
  const actStars = store.get('jhc-act-stars', {});

  /* ---------- Utilitas ---------- */
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };

  /* Timer yang otomatis dibersihkan saat keluar dari kegiatan */
  let timers = [];
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  /* ---------- Kosakata (Benda & English) ---------- */
  const VOCAB = [
    { e: '🍎', id: 'apel', en: 'apple', cat: 'buah' },
    { e: '🍌', id: 'pisang', en: 'banana', cat: 'buah' },
    { e: '🍊', id: 'jeruk', en: 'orange', cat: 'buah' },
    { e: '🍇', id: 'anggur', en: 'grapes', cat: 'buah' },
    { e: '🍉', id: 'semangka', en: 'watermelon', cat: 'buah' },
    { e: '🍓', id: 'stroberi', en: 'strawberry', cat: 'buah' },
    { e: '🐱', id: 'kucing', en: 'cat', cat: 'hewan' },
    { e: '🐶', id: 'anjing', en: 'dog', cat: 'hewan' },
    { e: '🐟', id: 'ikan', en: 'fish', cat: 'hewan' },
    { e: '🐦', id: 'burung', en: 'bird', cat: 'hewan' },
    { e: '🐄', id: 'sapi', en: 'cow', cat: 'hewan' },
    { e: '🐔', id: 'ayam', en: 'chicken', cat: 'hewan' },
    { e: '🐘', id: 'gajah', en: 'elephant', cat: 'hewan' },
    { e: '🐰', id: 'kelinci', en: 'rabbit', cat: 'hewan' },
    { e: '🚗', id: 'mobil', en: 'car', cat: 'kendaraan' },
    { e: '🚌', id: 'bus', en: 'bus', cat: 'kendaraan' },
    { e: '🚆', id: 'kereta', en: 'train', cat: 'kendaraan' },
    { e: '✈️', id: 'pesawat', en: 'airplane', cat: 'kendaraan' },
    { e: '🚲', id: 'sepeda', en: 'bicycle', cat: 'kendaraan' },
    { e: '🚢', id: 'kapal', en: 'ship', cat: 'kendaraan' },
    { e: '⚽', id: 'bola', en: 'ball', cat: 'rumah' },
    { e: '📕', id: 'buku', en: 'book', cat: 'rumah' },
    { e: '👟', id: 'sepatu', en: 'shoe', cat: 'rumah' },
    { e: '⏰', id: 'jam', en: 'clock', cat: 'rumah' },
    { e: '☂️', id: 'payung', en: 'umbrella', cat: 'rumah' },
    { e: '🪑', id: 'kursi', en: 'chair', cat: 'rumah' },
    { e: '🛏️', id: 'tempat tidur', en: 'bed', cat: 'rumah' },
    { e: '🥛', id: 'susu', en: 'milk', cat: 'rumah' },
    // v2.5: lebih banyak benda
    { e: '🍞', id: 'roti', en: 'bread', cat: 'buah' },
    { e: '🍚', id: 'nasi', en: 'rice', cat: 'buah' },
    { e: '🥚', id: 'telur', en: 'egg', cat: 'buah' },
    { e: '🍪', id: 'biskuit', en: 'cookie', cat: 'buah' },
    { e: '🍦', id: 'es krim', en: 'ice cream', cat: 'buah' },
    { e: '🥕', id: 'wortel', en: 'carrot', cat: 'buah' },
    { e: '🦁', id: 'singa', en: 'lion', cat: 'hewan' },
    { e: '🐒', id: 'monyet', en: 'monkey', cat: 'hewan' },
    { e: '🐸', id: 'katak', en: 'frog', cat: 'hewan' },
    { e: '🦆', id: 'bebek', en: 'duck', cat: 'hewan' },
    { e: '🦒', id: 'jerapah', en: 'giraffe', cat: 'hewan' },
    { e: '🐢', id: 'kura-kura', en: 'turtle', cat: 'hewan' },
    { e: '🚑', id: 'ambulans', en: 'ambulance', cat: 'kendaraan' },
    { e: '🚒', id: 'mobil pemadam', en: 'fire truck', cat: 'kendaraan' },
    { e: '🚁', id: 'helikopter', en: 'helicopter', cat: 'kendaraan' },
    { e: '🏍️', id: 'motor', en: 'motorcycle', cat: 'kendaraan' },
    { e: '🧸', id: 'boneka', en: 'teddy bear', cat: 'rumah' },
    { e: '🪥', id: 'sikat gigi', en: 'toothbrush', cat: 'rumah' },
    { e: '🔑', id: 'kunci', en: 'key', cat: 'rumah' },
    { e: '💡', id: 'lampu', en: 'lamp', cat: 'rumah' },
    { e: '📺', id: 'televisi', en: 'TV', cat: 'rumah' },
    { e: '🥄', id: 'sendok', en: 'spoon', cat: 'rumah' },
    { e: '✏️', id: 'pensil', en: 'pencil', cat: 'sekolah' },
    { e: '🖍️', id: 'krayon', en: 'crayon', cat: 'sekolah' },
    { e: '✂️', id: 'gunting', en: 'scissors', cat: 'sekolah' },
    { e: '🎒', id: 'tas', en: 'bag', cat: 'sekolah' },
    { e: '📏', id: 'penggaris', en: 'ruler', cat: 'sekolah' },
    { e: '👕', id: 'baju', en: 'shirt', cat: 'pakaian' },
    { e: '👖', id: 'celana', en: 'pants', cat: 'pakaian' },
    { e: '🧢', id: 'topi', en: 'hat', cat: 'pakaian' },
    { e: '🧦', id: 'kaus kaki', en: 'socks', cat: 'pakaian' },
    { e: '👗', id: 'gaun', en: 'dress', cat: 'pakaian' },
    { e: '🧥', id: 'jaket', en: 'jacket', cat: 'pakaian' },
    { e: '👁️', id: 'mata', en: 'eye', cat: 'tubuh' },
    { e: '👂', id: 'telinga', en: 'ear', cat: 'tubuh' },
    { e: '👃', id: 'hidung', en: 'nose', cat: 'tubuh' },
    { e: '👄', id: 'mulut', en: 'mouth', cat: 'tubuh' },
    { e: '✋', id: 'tangan', en: 'hand', cat: 'tubuh' },
    { e: '🦶', id: 'kaki', en: 'foot', cat: 'tubuh' }
  ];

  /* ---------- Aktivitas (kata kerja) ----------
   * ing = bentuk "-ing" untuk kalimat "Who is running?" */
  const ACTIONS = [
    { e: '🏃', id: 'berlari', en: 'run', ing: 'running' },
    { e: '🚶', id: 'berjalan', en: 'walk', ing: 'walking' },
    { e: '🏊', id: 'berenang', en: 'swim', ing: 'swimming' },
    { e: '😴', id: 'tidur', en: 'sleep', ing: 'sleeping' },
    { e: '😋', id: 'makan', en: 'eat', ing: 'eating' },
    { e: '🥤', id: 'minum', en: 'drink', ing: 'drinking' },
    { e: '📖', id: 'membaca', en: 'read', ing: 'reading' },
    { e: '✍️', id: 'menulis', en: 'write', ing: 'writing' },
    { e: '🎨', id: 'menggambar', en: 'draw', ing: 'drawing' },
    { e: '💃', id: 'menari', en: 'dance', ing: 'dancing' },
    { e: '🎤', id: 'bernyanyi', en: 'sing', ing: 'singing' },
    { e: '🧗', id: 'memanjat', en: 'climb', ing: 'climbing' },
    { e: '🚴', id: 'bersepeda', en: 'ride a bike', ing: 'riding a bike' },
    { e: '😭', id: 'menangis', en: 'cry', ing: 'crying' },
    { e: '😂', id: 'tertawa', en: 'laugh', ing: 'laughing' },
    { e: '👏', id: 'bertepuk tangan', en: 'clap', ing: 'clapping' },
    { e: '👋', id: 'melambai', en: 'wave', ing: 'waving' },
    { e: '🧑‍🍳', id: 'memasak', en: 'cook', ing: 'cooking' },
    { e: '🧼', id: 'mencuci tangan', en: 'wash hands', ing: 'washing hands' },
    { e: '🪥', id: 'menggosok gigi', en: 'brush teeth', ing: 'brushing teeth' },
    { e: '🤔', id: 'berpikir', en: 'think', ing: 'thinking' }
  ].map((a) => ({ ...a, verb: true, cat: 'aktivitas' }));
  const CATS = [
    { key: 'semua', label: 'Semua', e: '🌈' },
    { key: 'buah', label: 'Makanan', e: '🍎' },
    { key: 'hewan', label: 'Hewan', e: '🐱' },
    { key: 'kendaraan', label: 'Kendaraan', e: '🚗' },
    { key: 'rumah', label: 'Di Rumah', e: '⚽' },
    { key: 'sekolah', label: 'Sekolah', e: '✏️' },
    { key: 'pakaian', label: 'Pakaian', e: '👕' },
    { key: 'tubuh', label: 'Tubuh', e: '👃' },
    { key: 'aktivitas', label: 'Aktivitas', e: '🏃' }
  ];
  const catCache = {};
  const byCat = (cat) => (catCache[cat] = catCache[cat] ||
    (cat === 'semua' ? VOCAB : cat === 'aktivitas' ? ACTIONS : VOCAB.filter((v) => v.cat === cat)));
  /** "kucing" atau "yang sedang tidur" (untuk aktivitas). */
  /** Rekaman nama benda/aktivitas: audio/nama-<id>.mp3 atau audio/aksi-<id>.mp3 */
  const nameClip = (v) => (v.verb ? 'aksi-' : 'nama-') + v.id.replace(/ /g, '-');
  /** "Mana …?" dengan rekaman (suara komputer bila rekaman belum ada). */
  const bendaAsk = (t) => [t.verb ? { clip: 'benda-mana-sedang', text: 'Mana yang sedang' } : { clip: 'benda-mana', text: 'Mana' },
    { clip: nameClip(t), text: `${t.id}?` }];
  const idName = (v) => (v.verb ? `yang sedang ${v.id}` : v.id);

  /* =====================================================================
   * Layar & bintang
   * ===================================================================== */
  let current = null; // { key, stop() }

  function showScreen(name) {
    document.body.dataset.screen = name;
    window.scrollTo(0, 0);
  }

  function addStar(act) {
    actStars[act] = (actStars[act] || 0) + 1;
    store.set('jhc-act-stars', actStars);
    $('actStars').textContent = `⭐ ${actStars[act]}`;
  }

  function celebrate(big = false) {
    const box = $('actCelebrate');
    box.innerHTML = '';
    const items = ['⭐', '🌟', '🎉', '✨', '🎈'];
    const n = big ? 30 : 12;
    for (let i = 0; i < n; i++) {
      const c = el('span', 'confetti', items[i % items.length]);
      c.style.left = Math.random() * 100 + '%';
      c.style.animationDelay = Math.random() * 0.4 + 's';
      c.style.fontSize = 18 + Math.random() * 22 + 'px';
      box.appendChild(c);
    }
    if (big) box.appendChild(el('div', 'badge', 'Hebat! ⭐'));
    later(() => { box.innerHTML = ''; }, 3200);
  }

  function setTabs(tabs, activeKey, onPick) {
    const wrap = $('actTabs');
    wrap.innerHTML = '';
    tabs.forEach((t) => {
      const b = el('button', 'tab' + (t.key === activeKey ? ' active' : ''));
      b.type = 'button';
      b.innerHTML = `<span aria-hidden="true">${t.e || ''}</span> `;
      b.appendChild(document.createTextNode(t.label));
      NAV.makeTapButton(b, () => {
        wrap.querySelectorAll('.tab').forEach((x) => x.classList.toggle('active', x === b));
        $('actCelebrate').innerHTML = '';
        AUDIO.stopSpeech();
        onPick(t.key);
      });
      wrap.appendChild(b);
    });
  }

  function openActivity(key) {
    stopActivity();
    const def = ACTIVITIES[key];
    showScreen('activity');
    $('activity').dataset.act = key;
    $('actTitle').textContent = def.title;
    $('actTabs').innerHTML = '';
    $('actBody').innerHTML = '';
    $('actStars').textContent = `⭐ ${actStars[key] || 0}`;
    current = { key, stop: def.start($('actBody')) || (() => {}) };
  }

  function stopActivity() {
    clearTimers();
    AUDIO.stopSpeech();
    if (current) current.stop();
    current = null;
    $('actCelebrate').innerHTML = '';
  }

  /* =====================================================================
   * Mesin kuis umum (dipakai Benda & English)
   * ===================================================================== */
  function runQuiz(body, opts) {
    // opts: { act, pool(), speakPrompt(t), promptText(t), onWrong(chosen,t), onRight(t), label(item) }
    body.innerHTML = '';
    const promptRow = el('div', 'prompt-row');
    const listenBtn = el('button', 'kid-btn');
    listenBtn.type = 'button';
    listenBtn.innerHTML = '<span class="ico" aria-hidden="true">🔈</span><span>Dengar Lagi</span>';
    const promptText = el('div', 'prompt-text');
    promptRow.append(listenBtn, promptText);
    const grid = el('div', 'choice-grid');
    body.append(promptRow, grid);

    let target = null;
    let locked = false;
    // "kantong acak": setiap benda keluar sekali dulu sebelum ada yang terulang
    let bag = [];
    let bagSrc = null;
    function nextTarget(pool) {
      if (bagSrc !== pool || !bag.length) {
        const last = target;
        bag = shuffle(pool);
        if (bag.length > 1 && bag[bag.length - 1] === last) bag.unshift(bag.pop());
        bagSrc = pool;
      }
      return bag.pop();
    }

    NAV.makeTapButton(listenBtn, () => target && opts.speakPrompt(target));

    function round() {
      locked = false;
      const pool = opts.pool();
      target = nextTarget(pool);
      const others = shuffle(pool.filter((v) => v !== target && v.e !== target.e)).slice(0, Math.min(2, pool.length - 1));
      const choices = shuffle([target, ...others]);
      promptText.innerHTML = '';
      opts.promptText(target, promptText);
      grid.innerHTML = '';
      choices.forEach((item) => {
        const b = el('button', 'choice');
        b.type = 'button';
        b.appendChild(el('span', 'pic', item.e));
        const lbl = opts.label ? opts.label(item) : '';
        b.appendChild(el('span', 'lbl', lbl));
        b.setAttribute('aria-label', lbl || item.id);
        NAV.makeTapButton(b, () => choose(item, b));
        grid.appendChild(b);
      });
      later(() => opts.speakPrompt(target), 250);
    }

    function choose(item, btn) {
      if (locked) return;
      if (item === target) {
        locked = true;
        btn.classList.add('right');
        grid.querySelectorAll('.choice').forEach((b) => { if (b !== btn) b.classList.add('fade'); });
        AUDIO.success();
        addStar(opts.act);
        celebrate(false);
        opts.onRight(target);
        later(round, 2600);
      } else {
        btn.classList.remove('wrong');
        void btn.offsetWidth; // ulang animasi
        btn.classList.add('wrong');
        AUDIO.oops();
        opts.onWrong(item, target);
      }
    }

    round();
    return () => { target = null; };
  }

  /* =====================================================================
   * Kegiatan: BENDA
   * ===================================================================== */
  function startBenda(body) {
    let cat = 'semua';
    setTabs(CATS, cat, (k) => { cat = k; clearTimers(); quizStop = go(); });
    function go() {
      return runQuiz(body, {
        act: 'benda',
        pool: () => byCat(cat),
        speakPrompt: (t) => AUDIO.speakClipSeq(bendaAsk(t)),
        promptText: (t, box) => { box.textContent = `Mana ${idName(t)}?`; },
        label: null,
        onWrong: (c, t) => AUDIO.speakClipSeq([
          c.verb ? { clip: 'benda-itu-sedang', text: 'Itu sedang' } : { clip: 'benda-itu', text: 'Itu' },
          { clip: nameClip(c), text: `${c.id}.` },
          t.verb ? { clip: 'benda-cari-sedang', text: 'Ayo cari yang sedang' } : { clip: 'benda-cari', text: 'Ayo cari' },
          { clip: nameClip(t), text: `${t.id}!` }
        ]),
        onRight: (t) => {
          const p = AUDIO.randomPraise(); // kosong bila rekaman pujian sudah diputar
          AUDIO.speakClipSeq((p ? [{ text: p }] : []).concat([
            t.verb ? { clip: 'benda-ini-sedang', text: 'Ini sedang' } : { clip: 'benda-ini', text: 'Ini' },
            { clip: nameClip(t), text: `${t.id}.` }
          ]));
        }
      });
    }
    let quizStop = go();
    return () => quizStop();
  }

  /* =====================================================================
   * Kegiatan: ENGLISH
   * ===================================================================== */
  function startEnglish(body) {
    const TABS = [
      { key: 'learn', label: 'Benda', e: '📖' },
      { key: 'play', label: 'Benda', e: '🎮' },
      { key: 'learnAct', label: 'Aktivitas', e: '📖' },
      { key: 'playAct', label: 'Aktivitas', e: '🎮' }
    ];
    let tab = store.get('jhc-english-tab', 'learn');
    if (!TABS.some((t) => t.key === tab)) tab = 'learn';
    const pos = { learn: 0, learnAct: 0 };
    setTabs(TABS, tab, (k) => { tab = k; store.set('jhc-english-tab', k); clearTimers(); render(); });

    // rekaman: en-<kata> (Inggris), nama-/aksi-<kata> (Indonesia), en-t-* (potongan kalimat)
    const enClip = (s) => 'en-' + s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const enW = (s, end = '.') => ({ clip: enClip(s), text: s + end, lang: 'en' });
    const enT = (key, text) => ({ clip: 'en-t-' + key, text, lang: 'en' });

    function sayCard(v) {
      const parts = [enW(v.en), { clip: nameClip(v), text: `${v.id}.`, lang: 'id' }];
      if (v.verb) parts.push(enT('ican', 'I can'), enW(v.en, '!'));
      else parts.push(enW(v.en));
      AUDIO.speakClipSeq(parts, { gap: 250 });
    }

    function learn(list, key) {
      body.innerHTML = '';
      const wrap = el('div', 'flash-wrap');
      const prev = el('button', 'kid-btn round-nav', '◀');
      const next = el('button', 'kid-btn round-nav', '▶');
      prev.setAttribute('aria-label', 'Kartu sebelumnya');
      next.setAttribute('aria-label', 'Kartu berikutnya');
      const card = el('button', 'flash-card');
      card.type = 'button';
      const counter = el('div', 'flash-count');
      wrap.append(prev, card, next);
      body.append(wrap, counter, el('p', 'hint', 'Sentuh kartunya untuk mendengar 🔈'));

      const cur = () => list[pos[key]];
      function show() {
        const v = cur();
        card.innerHTML = '';
        card.append(el('span', 'pic', v.e), el('span', 'en', v.en), el('span', 'idw', v.id));
        counter.textContent = `${pos[key] + 1} / ${list.length}`;
        card.classList.remove('flip');
        void card.offsetWidth;
        card.classList.add('flip');
        later(() => sayCard(v), 200);
      }
      NAV.makeTapButton(card, () => sayCard(cur()));
      NAV.makeTapButton(prev, () => { pos[key] = (pos[key] - 1 + list.length) % list.length; show(); });
      NAV.makeTapButton(next, () => {
        pos[key] = (pos[key] + 1) % list.length;
        if (pos[key] % 5 === 0) addStar('english'); // bintang tiap 5 kartu
        show();
      });
      show();
      return () => {};
    }

    // Kalimat perintah bervariasi agar tidak selalu "Find the …"
    // [kunci rekaman en-t-*, awal kalimat, kata yang dipakai, tanda akhir]
    const OBJ_ASK = [
      ['find', 'Find the', 'en', '!'],
      ['where', 'Where is the', 'en', '?'],
      ['show', 'Show me the', 'en', '!'],
      ['tap', 'Tap the', 'en', '!'],
      ['which', 'Which one is the', 'en', '?']
    ];
    const ACT_ASK = [
      ['who', 'Who is', 'ing', '?'],
      ['someone', 'Find someone', 'ing', '!'],
      ['whocan', 'Who can', 'en', '?']
    ];
    const askText = (a, t) => `${a[1]} ${t[a[2]]}${a[3]}`;
    const askSeq = (a, t) => [enT(a[0], a[1]), enW(t[a[2]], a[3])];

    function play(list, asks) {
      let ask = null;
      const say = (t) => AUDIO.speakClipSeq(askSeq(ask, t), { gap: 60 });
      return runQuiz(body, {
        act: 'english',
        pool: () => list,
        speakPrompt: say,
        promptText: (t, box) => {
          ask = pickOne(asks);
          box.append(el('span', 'en-prompt', askText(ask, t)));
          box.append(el('small', 'id-hint', `(Cari ${idName(t)})`));
        },
        label: (item) => item.en,
        onWrong: (c, t) => AUDIO.speakClipSeq([
          c.verb ? enT('that', 'That is') : enT('thatthe', 'That is the'),
          enW(c.verb ? c.ing : c.en)
        ].concat(askSeq(ask, t)), { gap: 60 }),
        onRight: (t) => {
          const p = AUDIO.randomPraise(); // kosong bila rekaman pujian sudah diputar
          AUDIO.speakClipSeq([
            t.verb ? enT('yes', 'Yes!') : enT('yesthe', 'Yes! The'),
            enW(t.verb ? t.ing : t.en, '!'),
            { clip: nameClip(t), text: `${t.verb ? 'sedang ' + t.id : t.id}.`, lang: 'id' }
          ].concat(p ? [{ text: p }] : []), { gap: 150 });
        }
      });
    }

    let stop = () => {};
    function render() {
      stop();
      stop = tab === 'learn' ? learn(VOCAB, 'learn')
        : tab === 'learnAct' ? learn(ACTIONS, 'learnAct')
        : tab === 'playAct' ? play(ACTIONS, ACT_ASK)
        : play(VOCAB, OBJ_ASK);
    }
    render();
    return () => stop();
  }

  /* =====================================================================
   * Kegiatan: POLA
   * ===================================================================== */
  const POLA_SETS = [
    { items: ['🔴', '🔵', '🟡', '🟢'], names: ['merah', 'biru', 'kuning', 'hijau'] },
    { items: ['🍎', '🍌', '🍇', '🍊'], names: ['apel', 'pisang', 'anggur', 'jeruk'] },
    { items: ['🐱', '🐶', '🐰', '🐻'], names: ['kucing', 'anjing', 'kelinci', 'beruang'] },
    { items: ['⭐', '🌙', '☀️', '☁️'], names: ['bintang', 'bulan', 'matahari', 'awan'] },
    { items: ['🟥', '🔺', '🟦', '🔷'], names: ['kotak merah', 'segitiga', 'kotak biru', 'belah ketupat'] }
  ];

  function startPola(body) {
    let streak = 0;
    let locked = false;

    function makePattern() {
      const level = streak >= 6 ? 3 : streak >= 3 ? 2 : 1;
      const types = level === 1 ? ['AB'] : level === 2 ? ['AB', 'AAB', 'ABB'] : ['AAB', 'ABB', 'ABC', 'ABC'];
      const type = pickOne(types);
      const set = pickOne(POLA_SETS);
      const order = shuffle([0, 1, 2, 3]);
      const letters = Array.from(new Set(type.split('')));
      const map = {};
      letters.forEach((L, i) => { map[L] = order[i]; });
      const unit = type.split('').map((L) => map[L]);
      const extra = Math.floor(Math.random() * unit.length);
      const len = unit.length * 2 + extra;
      const seq = Array.from({ length: len }, (_, i) => unit[i % unit.length]);
      const answer = unit[len % unit.length];
      const opts = new Set([answer]);
      shuffle(order).forEach((o) => { if (opts.size < 3) opts.add(o); });
      return { set, seq, answer, options: shuffle(Array.from(opts)) };
    }

    function round() {
      locked = false;
      const p = makePattern();
      body.innerHTML = '';
      const promptRow = el('div', 'prompt-row');
      const listen = el('button', 'kid-btn');
      listen.type = 'button';
      listen.innerHTML = '<span class="ico" aria-hidden="true">🔈</span><span>Dengar Lagi</span>';
      promptRow.append(listen, el('div', 'prompt-text', 'Apa selanjutnya?'));
      const polaClip = (i) => ({ clip: 'pola-' + p.set.names[i].replace(/ /g, '-'), text: p.set.names[i] + ',' });
      const say = () => AUDIO.speakClipSeq(p.seq.map(polaClip)
        .concat([{ clip: 'pola-apa', text: 'Apa selanjutnya?' }]), { gap: 60 });
      NAV.makeTapButton(listen, say);

      const row = el('div', 'pola-row');
      p.seq.forEach((i, n) => {
        const c = el('span', 'pola-cell', p.set.items[i]);
        c.style.animationDelay = n * 0.08 + 's';
        row.appendChild(c);
      });
      const slot = el('span', 'pola-cell slot', '?');
      row.appendChild(slot);

      const grid = el('div', 'choice-grid');
      p.options.forEach((o) => {
        const b = el('button', 'choice');
        b.type = 'button';
        b.appendChild(el('span', 'pic', p.set.items[o]));
        b.setAttribute('aria-label', p.set.names[o]);
        NAV.makeTapButton(b, () => {
          if (locked) return;
          if (o === p.answer) {
            locked = true;
            streak++;
            slot.textContent = p.set.items[o];
            slot.classList.add('filled');
            b.classList.add('right');
            AUDIO.success();
            addStar('pola');
            celebrate(streak % 5 === 0);
            const pr = AUDIO.randomPraise(); // kosong bila rekaman pujian sudah diputar
            AUDIO.speakClipSeq((pr ? [{ text: pr }] : []).concat([
              { clip: 'pola-selanjutnya', text: 'Selanjutnya' }, polaClip(o)]), { gap: 60 });
            later(round, 2800);
          } else {
            streak = Math.max(0, streak - 1);
            b.classList.remove('wrong');
            void b.offsetWidth;
            b.classList.add('wrong');
            AUDIO.oops();
            AUDIO.speakClipSeq([{ clip: 'pola-salah', text: 'Hmm, belum tepat. Lihat lagi polanya, ya.' }]);
          }
        });
        grid.appendChild(b);
      });
      body.append(promptRow, row, grid);
      later(say, 300);
    }
    round();
    return () => {};
  }

  /* =====================================================================
   * Kegiatan: CODING (kelinci mencari wortel)
   * S = mulai, G = wortel, # = batu, . = rumput
   * ===================================================================== */
  const LEVELS = [
    ['S.G'],
    ['S..', '..G'],
    ['S#.', '..G'],
    ['...G', '.##.', 'S...'],
    ['S..', '##.', 'G..'],
    ['S.#.', '#...', '..#G'],
    ['G..#', '##.#', 'S...'],
    ['S...', '###.', 'G...'],
    ['S.#G', '..#.', '#...'],
    ['....', '.##.', 'S#G.']
  ];
  const DIRS = {
    up: { dx: 0, dy: -1, ico: '⬆️', say: 'atas' },
    down: { dx: 0, dy: 1, ico: '⬇️', say: 'bawah' },
    left: { dx: -1, dy: 0, ico: '⬅️', say: 'kiri' },
    right: { dx: 1, dy: 0, ico: '➡️', say: 'kanan' }
  };
  const MAX_CMDS = 12;

  function parseLevel(rows) {
    const lv = { rows: rows.length, cols: rows[0].length, rocks: new Set(), start: null, goal: null };
    rows.forEach((r, y) => r.split('').forEach((ch, x) => {
      if (ch === 'S') lv.start = { x, y };
      if (ch === 'G') lv.goal = { x, y };
      if (ch === '#') lv.rocks.add(`${x},${y}`);
    }));
    return lv;
  }

  function startCoding(body) {
    let unlocked = store.get('jhc-coding-level', 0);
    let levelIdx = Math.min(unlocked, LEVELS.length - 1);
    let program = [];
    let running = false;
    let lv = null;
    let pos = null;

    body.innerHTML = '';
    const wrap = el('div', 'code-wrap');
    const boardBox = el('div', 'code-board-box');
    const levelBar = el('div', 'level-bar');
    const prevLv = el('button', 'mini-btn', '◀');
    const nextLv = el('button', 'mini-btn', '▶');
    const lvLabel = el('span', 'lv-label');
    levelBar.append(prevLv, lvLabel, nextLv);
    const board = el('div', 'code-board');
    boardBox.append(levelBar, board);

    const panel = el('div', 'code-panel');
    const progBox = el('div', 'program');
    const pad = el('div', 'arrow-pad');
    const ctrl = el('div', 'code-ctrl');
    const runBtn = el('button', 'kid-btn run', '▶ Jalan!');
    const undoBtn = el('button', 'kid-btn undo', '⌫ Hapus');
    const clearBtn = el('button', 'kid-btn clear', '🗑️ Ulang');
    ctrl.append(undoBtn, clearBtn, runBtn);
    panel.append(el('div', 'panel-title', 'Perintah untuk kelinci:'), progBox, pad, ctrl);
    wrap.append(boardBox, panel);
    body.appendChild(wrap);

    ['up', 'left', 'right', 'down'].forEach((d) => {
      const b = el('button', `arrow a-${d}`, DIRS[d].ico);
      b.type = 'button';
      b.setAttribute('aria-label', DIRS[d].say);
      NAV.makeTapButton(b, () => {
        if (running || program.length >= MAX_CMDS) return;
        program.push(d);
        AUDIO.speakClipSeq([{ clip: 'kode-' + DIRS[d].say, text: DIRS[d].say }]);
        drawProgram();
      });
      pad.appendChild(b);
    });

    function drawBoard() {
      board.innerHTML = '';
      board.style.setProperty('--cols', lv.cols);
      board.style.setProperty('--rows', lv.rows);
      for (let y = 0; y < lv.rows; y++) {
        for (let x = 0; x < lv.cols; x++) {
          const t = el('div', 'tile' + ((x + y) % 2 ? ' alt' : ''));
          if (lv.rocks.has(`${x},${y}`)) t.textContent = '🪨';
          if (lv.goal.x === x && lv.goal.y === y) { t.textContent = '🥕'; t.classList.add('goal'); }
          board.appendChild(t);
        }
      }
      const bunny = el('div', 'bunny', '🐰');
      bunny.id = 'bunny';
      board.appendChild(bunny);
      placeBunny(lv.start);
    }

    function placeBunny(p) {
      pos = { x: p.x, y: p.y };
      const b = $('bunny');
      if (b) {
        b.style.setProperty('--x', p.x);
        b.style.setProperty('--y', p.y);
      }
    }

    function drawProgram(activeIdx = -1) {
      progBox.innerHTML = '';
      if (!program.length) {
        progBox.appendChild(el('span', 'prog-empty', 'Tekan panah di bawah ⬇️'));
      }
      program.forEach((d, i) => {
        progBox.appendChild(el('span', 'cmd' + (i === activeIdx ? ' active' : ''), DIRS[d].ico));
      });
    }

    function loadLevel(i) {
      levelIdx = i;
      lv = parseLevel(LEVELS[i]);
      program = [];
      running = false;
      lvLabel.textContent = `Level ${i + 1}`;
      prevLv.disabled = i === 0;
      nextLv.disabled = i >= unlocked || i >= LEVELS.length - 1;
      wrap.classList.remove('running');
      drawBoard();
      drawProgram();
      later(() => AUDIO.speakClipSeq(i === 0
        ? [{ clip: 'kode-mulai', text: 'Bantu kelinci mengambil wortel! Tekan panah, lalu tekan tombol jalan.' }]
        : [{ clip: 'kode-level', text: 'Level' }].concat(AUDIO.sayNumberSeq(i + 1),
          [{ clip: 'kode-bantu', text: 'Bantu kelinci mengambil wortel!' }])), 250);
    }

    function fail(clip, msg) {
      AUDIO.oops();
      const b = $('bunny');
      if (b) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
      AUDIO.speakClipSeq([{ clip, text: msg }]);
      later(() => {
        running = false;
        wrap.classList.remove('running');
        placeBunny(lv.start);
        drawProgram();
      }, 1600);
    }

    function win() {
      AUDIO.success();
      const b = $('bunny');
      if (b) b.classList.add('happy');
      celebrate(true);
      if (levelIdx >= unlocked && levelIdx < LEVELS.length - 1) {
        unlocked = levelIdx + 1;
        store.set('jhc-coding-level', unlocked);
      }
      addStar('coding');
      const pr = AUDIO.randomPraise(); // kosong bila rekaman pujian sudah diputar
      AUDIO.speakClipSeq((pr ? [{ text: pr }] : []).concat([{ clip: 'kode-menang', text: 'Kelinci dapat wortel!' }]));
      later(() => {
        running = false;
        if (levelIdx < LEVELS.length - 1) loadLevel(levelIdx + 1);
        else {
          AUDIO.speakClipSeq([{ clip: 'kode-selesai', text: 'Kamu sudah menyelesaikan semua level! Hebat sekali!' }]);
          loadLevel(0);
        }
      }, 3000);
    }

    function run() {
      if (running) return;
      if (!program.length) { AUDIO.speakClipSeq([{ clip: 'kode-tekan', text: 'Tekan panah dulu, ya.' }]); return; }
      running = true;
      wrap.classList.add('running');
      placeBunny(lv.start);
      let i = 0;
      const stepFn = () => {
        if (i >= program.length) {
          drawProgram();
          fail('kode-belum', 'Belum sampai. Coba tambah panahnya!');
          return;
        }
        drawProgram(i);
        const d = DIRS[program[i]];
        const nx = pos.x + d.dx;
        const ny = pos.y + d.dy;
        if (nx < 0 || ny < 0 || nx >= lv.cols || ny >= lv.rows) { fail('kode-habis', 'Aduh, jalannya habis. Coba lagi!'); return; }
        if (lv.rocks.has(`${nx},${ny}`)) { fail('kode-batu', 'Aduh, ada batu! Coba jalan lain.'); return; }
        AUDIO.step();
        placeBunny({ x: nx, y: ny });
        i++;
        if (nx === lv.goal.x && ny === lv.goal.y) { later(win, 450); return; }
        later(stepFn, 550);
      };
      later(stepFn, 300);
    }

    NAV.makeTapButton(runBtn, run);
    NAV.makeTapButton(undoBtn, () => { if (!running) { program.pop(); drawProgram(); } });
    NAV.makeTapButton(clearBtn, () => { if (!running) { program = []; placeBunny(lv.start); drawProgram(); } });
    NAV.makeTapButton(prevLv, () => { if (!running && levelIdx > 0) loadLevel(levelIdx - 1); });
    NAV.makeTapButton(nextLv, () => { if (!running && levelIdx < unlocked) loadLevel(levelIdx + 1); });

    loadLevel(levelIdx);
    return () => { running = false; };
  }

  /* =====================================================================
   * Kegiatan: MEMBACA (suku kata: bo - la, man - di, se - pa - tu)
   * Untuk menambah kata, cukup tambahkan { w: ['bo','la'], e: '⚽' } ke level.
   * ===================================================================== */
  const BACA_LEVELS = [
    {
      key: 1, label: 'Mudah', sample: 'bo-la',
      words: [
        { w: ['bo', 'la'], e: '⚽' }, { w: ['bu', 'ku'], e: '📖' }, { w: ['sa', 'pi'], e: '🐄' },
        { w: ['ku', 'da'], e: '🐴' }, { w: ['ba', 'ju'], e: '👕' }, { w: ['to', 'pi'], e: '👒' },
        { w: ['ka', 'ki'], e: '🦶' }, { w: ['ma', 'ta'], e: '👁️' }, { w: ['su', 'su'], e: '🥛' },
        { w: ['ro', 'ti'], e: '🍞' }, { w: ['na', 'si'], e: '🍚' }, { w: ['gi', 'gi'], e: '🦷' },
        { w: ['ma', 'du'], e: '🍯' }, { w: ['pi', 'ta'], e: '🎀' }, { w: ['ba', 'tu'], e: '🪨' }
      ]
    },
    {
      key: 2, label: 'Sedang', sample: 'man-di',
      words: [
        { w: ['man', 'di'], e: '🛁' }, { w: ['ma', 'kan'], e: '🍽️' }, { w: ['i', 'kan'], e: '🐟' },
        { w: ['ru', 'mah'], e: '🏠' }, { w: ['mo', 'bil'], e: '🚗' }, { w: ['be', 'bek'], e: '🦆' },
        { w: ['ku', 'cing'], e: '🐱' }, { w: ['pi', 'sang'], e: '🍌' }, { w: ['li', 'lin'], e: '🕯️' },
        { w: ['je', 'ruk'], e: '🍊' }, { w: ['bu', 'nga'], e: '🌸' }, { w: ['ti', 'dur'], e: '😴' },
        { w: ['mi', 'num'], e: '🥤' }, { w: ['te', 'lur'], e: '🥚' }, { w: ['ga', 'jah'], e: '🐘' },
        { w: ['pa', 'yung'], e: '☂️' }, { w: ['a', 'pel'], e: '🍎' }, { w: ['ja', 'gung'], e: '🌽' }
      ]
    },
    {
      key: 3, label: 'Sulit', sample: 'se-pa-tu',
      words: [
        { w: ['se', 'pa', 'tu'], e: '👟' }, { w: ['bo', 'ne', 'ka'], e: '🧸' }, { w: ['ke', 'la', 'pa'], e: '🥥' },
        { w: ['ke', 'lin', 'ci'], e: '🐰' }, { w: ['se', 'mang', 'ka'], e: '🍉' }, { w: ['se', 'pe', 'da'], e: '🚲' },
        { w: ['ha', 'ri', 'mau'], e: '🐯' }, { w: ['pe', 'sa', 'wat'], e: '✈️' }, { w: ['ke', 're', 'ta'], e: '🚆' },
        { w: ['ke', 'pi', 'ting'], e: '🦀' }
      ]
    },
    {
      // kata dengan bunyi "ng" (n dan g dibaca bersama)
      key: 4, label: 'Bunyi ng', sample: 'bu-rung',
      words: [
        { w: ['bu', 'rung'], e: '🐦' }, { w: ['bin', 'tang'], e: '⭐' }, { w: ['si', 'nga'], e: '🦁' },
        { w: ['ku', 'ning'], e: '🟡' }, { w: ['u', 'ngu'], e: '🟣' }, { w: ['ba', 'wang'], e: '🧅' },
        { w: ['hi', 'dung'], e: '👃' }, { w: ['gu', 'nung'], e: '⛰️' }, { w: ['ta', 'ngan'], e: '✋' },
        { w: ['mang', 'ga'], e: '🥭' }, { w: ['ang', 'gur'], e: '🍇' }, { w: ['ang', 'sa'], e: '🦢' },
        { w: ['la', 'ngit'], e: '🌌' }, { w: ['ka', 'cang'], e: '🥜' }, { w: ['jang', 'kar'], e: '⚓' },
        { w: ['ka', 'ngu', 'ru'], e: '🦘' }, { w: ['ke', 'ran', 'jang'], e: '🧺' }
      ]
    }
  ];

  /** Kalimat pendek untuk tab Kalimat, dikelompokkan menurut bunyi yang dilatih.
   * re = bagian kata yang diberi warna (agar anak melihat huruf yang dibaca bersama). */
  const KAL_GROUPS = [
    { key: 'ng', label: 'ng', re: /ng/gi, list: [
      { w: ['Ini', 'bunga.'], e: '🌸' },
      { w: ['Kucing', 'makan', 'ikan.'], e: '🐱🐟' },
      { w: ['Bunga', 'itu', 'kuning.'], e: '🌼' },
      { w: ['Adik', 'makan', 'pisang.'], e: '👧🍌' },
      { w: ['Burung', 'terbang', 'tinggi.'], e: '🐦☁️' },
      { w: ['Ibu', 'bawa', 'payung.'], e: '👩☂️' },
      { w: ['Ada', 'bintang', 'di', 'langit.'], e: '⭐🌙' },
      { w: ['Singa', 'sedang', 'tidur.'], e: '🦁😴' },
      { w: ['Ayah', 'makan', 'jagung.'], e: '👨🌽' },
      { w: ['Kakak', 'cuci', 'tangan.'], e: '🧒🙌' },
      { w: ['Monyet', 'suka', 'mangga.'], e: '🐒🥭' },
      { w: ['Angsa', 'berenang', 'di', 'kolam.'], e: '🦢💧' }
    ] },
    { key: 'nya', label: 'nya', re: /ny/gi, list: [
      { w: ['Bajunya', 'merah.'], e: '👕❤️' },
      { w: ['Kucingnya', 'lucu.'], e: '🐱😺' },
      { w: ['Ayo', 'bernyanyi.'], e: '🎤🎵' },
      { w: ['Nyamuk', 'terbang.'], e: '🦟' },
      { w: ['Topinya', 'biru.'], e: '🧢💙' },
      { w: ['Bonekanya', 'cantik.'], e: '🧸✨' },
      { w: ['Lilinnya', 'menyala.'], e: '🕯️🔥' }
    ] },
    { key: 'ua', label: 'ua', re: /ua/gi, list: [
      { w: ['Ada', 'dua', 'apel.'], e: '🍎🍎' },
      { w: ['Buaya', 'di', 'sungai.'], e: '🐊🌊' },
      { w: ['Kakek', 'sudah', 'tua.'], e: '👴' },
      { w: ['Ayah', 'kuat', 'sekali.'], e: '👨💪' },
      { w: ['Adik', 'makan', 'buah.'], e: '👧🍇' },
      { w: ['Semua', 'senang.'], e: '😊😊' },
      { w: ['Ibu', 'punya', 'uang.'], e: '👩💰' }
    ] },
    { key: 'ik', label: 'ik', re: /ik(?=[^a-z]*$)/gi, list: [
      { w: ['Adik', 'naik', 'sepeda.'], e: '👧🚲' },
      { w: ['Itik', 'berenang.'], e: '🦆💧' },
      { w: ['Kakak', 'anak', 'baik.'], e: '🧒💛' },
      { w: ['Batik', 'itu', 'cantik.'], e: '👘✨' },
      { w: ['Tarik', 'talinya!'], e: '🪢' },
      { w: ['Ibu', 'petik', 'bunga.'], e: '👩🌸' }
    ] },
    { key: 'aiau', label: 'ai · au', re: /a[iu](?=[^a-z]*$)/gi, list: [
      { w: ['Kami', 'ke', 'pantai.'], e: '🏖️' },
      { w: ['Kerbau', 'makan', 'rumput.'], e: '🐃🌿' },
      { w: ['Daun', 'warna', 'hijau.'], e: '🍃💚' },
      { w: ['Ada', 'pulau', 'kecil.'], e: '🏝️' },
      { w: ['Harimau', 'mengaum.'], e: '🐯' },
      { w: ['Adik', 'pakai', 'topi.'], e: '👧👒' }
    ] }
  ];
  const KALIMAT = KAL_GROUPS.flatMap((g) => g.list);

  /** Cerita pendek: tiap halaman satu kalimat + gambar. Rekaman cerita-<key>-<n>. */
  const CERITA = [
    { key: 'belang', title: 'Kucing Belang', e: '🐱', pages: [
      { t: 'Ini Belang, kucing kecil.', e: '🐱' },
      { t: 'Belang suka main bola.', e: '🐱⚽' },
      { t: 'Bolanya jatuh ke kolam.', e: '⚽💧' },
      { t: 'Adik menolong Belang.', e: '👧🤲🐱' },
      { t: 'Belang senang sekali!', e: '😺💛' }
    ] },
    { key: 'burung', title: 'Burung Kecil', e: '🐦', pages: [
      { t: 'Ada burung di pohon.', e: '🌳🐦' },
      { t: 'Burung itu bernyanyi.', e: '🐦🎵' },
      { t: 'Ia terbang ke langit.', e: '🐦☁️' },
      { t: 'Langit biru dan terang.', e: '☀️💙' },
      { t: 'Burung pulang ke sarang.', e: '🐦🪺' }
    ] },
    { key: 'pantai', title: 'Ke Pantai', e: '🏖️', pages: [
      { t: 'Hari ini kami ke pantai.', e: '👨👩👧🏖️' },
      { t: 'Ombaknya besar.', e: '🌊' },
      { t: 'Adik main pasir.', e: '👧🏰' },
      { t: 'Ayah cari kerang.', e: '👨🐚' },
      { t: 'Kami pulang dengan gembira.', e: '🚗😊' }
    ] },
    { key: 'mangga', title: 'Dua Buah Mangga', e: '🥭', pages: [
      { t: 'Ada dua buah mangga.', e: '🥭🥭' },
      { t: 'Satu untuk Kakak.', e: '🧒🥭' },
      { t: 'Satu untuk Adik.', e: '👧🥭' },
      { t: 'Mangganya manis sekali.', e: '😋🥭' },
      { t: 'Ayo kita berbagi!', e: '🧒🤝👧' }
    ] }
  ];
  const wordId = (w) => w.toLowerCase().replace(/[^a-z]/g, '');
  KALIMAT.forEach((k) => { k.id = k.w.map(wordId).join('-'); k.text = k.w.join(' '); });

  /** Tandai "ng" agar anak melihat n dan g dibaca bersama. */
  const ngHTML = (t) => markHTML(t, /ng/gi);
  /** Beri warna pada bagian kata yang cocok dengan pola (mis. ng, ny, ua). */
  function markHTML(t, re) { return String(t).replace(re, (m) => `<b class="ng">${m}</b>`); }
  /** Cerita: tandai ng dan ny (dua huruf, satu bunyi). */
  const storyHTML = (t) => markHTML(t, /ng|ny/gi);
  BACA_LEVELS.forEach((L) => L.words.forEach((x) => { x.id = x.w.join(''); x.level = L.key; }));

  /* Metode fonik: kata dipecah jadi bunyi huruf (b-o / l-a), digabung jadi suku kata, lalu kata.
   * Hanya kata tanpa huruf "e" (bunyinya bisa é atau ə), dari level Mudah, Sedang, dan Bunyi ng. */
  const FONIK_WORDS = [1, 2, 4].flatMap((k) => BACA_LEVELS[k - 1].words).filter((x) => !x.w.join('').includes('e'));
  const fonikLetters = (sy) => sy.match(/ng|./g); // "ng" satu bunyi
  const fonikPart = (l) => ({ clip: `fonik-${l}`, text: `${l}.` });

  /** "bo. la. bola!" — dibaca per suku kata lalu digabung. */
  function sayBlend(word, after) {
    // memakai rekaman suku-xx.mp3 / kata-xxxx.mp3 bila ada, selain itu suara komputer
    const parts = word.w.map((sy) => ({ clip: `suku-${sy}`, text: `${sy}.` }));
    parts.push({ clip: `kata-${word.id}`, text: `${word.id}!` });
    if (after) parts.push({ text: after });
    AUDIO.speakClipSeq(parts);
  }

  function sylRow(word, cls = '') {
    const row = el('div', 'syl-row ' + cls);
    word.w.forEach((sy, i) => {
      if (i) row.appendChild(el('span', 'syl-dash', '-'));
      const s = el('span', `syl c${i % 3}`);
      s.innerHTML = ngHTML(sy);
      row.appendChild(s);
    });
    return row;
  }

  function startBaca(body) {
    let tab = 'eja';
    let level = store.get('jhc-baca-level', 1);
    if (!BACA_LEVELS.some((L) => L.key === level)) level = 1;
    const idx = { 1: 0, 2: 0, 3: 0, 4: 0 };
    let kGroup = store.get('jhc-baca-kalgrp', 'ng');
    if (!KAL_GROUPS.some((g) => g.key === kGroup)) kGroup = 'ng';
    const kIdx = {};
    KAL_GROUPS.forEach((g) => { kIdx[g.key] = store.get(g.key === 'ng' ? 'jhc-baca-kalimat' : `jhc-baca-kal-${g.key}`, 0); });
    let kalTold = false;
    let ceritaTold = false;
    let story = null; // cerita yang sedang dibaca
    let page = 0;
    let fIdx = store.get('jhc-baca-fonik', 0);
    let fonikTold = false;
    let gabungTold = false; // "Bunyinya digabung!" sekali saja
    let ngTold = false; // penjelasan bunyi "ng" sekali tiap level ng dipilih
    let stop = () => {};

    setTabs(
      [{ key: 'eja', label: 'Baca', e: '🔤' }, { key: 'fonik', label: 'Fonik', e: '🔊' }, { key: 'susun', label: 'Susun', e: '🧩' }, { key: 'pilih', label: 'Tebak', e: '🖼️' },
        { key: 'kalimat', label: 'Kalimat', e: '📝' }, { key: 'cerita', label: 'Cerita', e: '📚' }],
      tab,
      (k) => { tab = k; story = null; clearTimers(); render(); }
    );

    const words = () => BACA_LEVELS[level - 1].words;

    function levelBar() {
      const bar = el('div', 'chips baca-levels');
      BACA_LEVELS.forEach((L) => {
        const b = el('button', L.key === level ? 'active' : '');
        b.type = 'button';
        b.innerHTML = `<b>${L.label}</b> <small>${L.sample}</small>`;
        NAV.makeTapButton(b, () => {
          level = L.key;
          if (level === 4) ngTold = false;
          store.set('jhc-baca-level', level);
          clearTimers();
          render();
        });
        bar.appendChild(b);
      });
      return bar;
    }

    /* --- Baca: sentuh tiap suku kata, lalu gabungkan --- */
    function eja() {
      const list = words();
      const word = list[idx[level] % list.length];
      body.innerHTML = '';
      body.appendChild(levelBar());
      const card = el('div', 'baca-card');
      const pic = el('div', 'baca-pic hidden-pic', '❓');
      const row = el('div', 'syl-row big');
      const joined = el('div', 'baca-word', '');
      const hint = el('p', 'hint', 'Sentuh suku katanya satu per satu 👆');
      let next = 0;
      word.w.forEach((sy, i) => {
        if (i) row.appendChild(el('span', 'syl-dash', '-'));
        const t = el('button', `syl c${i % 3}` + (i === 0 ? ' next' : ''));
        t.innerHTML = ngHTML(sy);
        t.type = 'button';
        NAV.makeTapButton(t, () => {
          AUDIO.speakClip(`suku-${sy}`, `${sy}.`);
          if (i !== next) return; // urut dari kiri ke kanan
          t.classList.remove('next');
          t.classList.add('heard');
          next++;
          const nt = row.querySelectorAll('button.syl')[next];
          if (nt) nt.classList.add('next');
          else later(done, 700);
        });
        row.appendChild(t);
      });
      function done() {
        joined.innerHTML = ngHTML(word.id);
        pic.textContent = word.e;
        pic.classList.remove('hidden-pic');
        hint.textContent = '';
        AUDIO.success();
        addStar('baca');
        celebrate(false);
        later(() => sayBlend(word, AUDIO.randomPraise()), 300);
        nextBtn.hidden = false;
      }
      const actions = el('div', 'baca-actions');
      const help = el('button', 'kid-btn');
      help.type = 'button';
      help.innerHTML = '<span class="ico" aria-hidden="true">🔈</span><span>Bantu Aku</span>';
      NAV.makeTapButton(help, () => sayBlend(word));
      const nextBtn = el('button', 'kid-btn next');
      nextBtn.type = 'button';
      nextBtn.innerHTML = '<span>Kata Berikutnya</span><span class="ico" aria-hidden="true">▶</span>';
      nextBtn.hidden = true;
      NAV.makeTapButton(nextBtn, () => { idx[level]++; eja(); });
      actions.append(help, nextBtn);
      card.append(pic, row, joined);
      body.append(card, hint, actions);
      if (level === 4 && !ngTold) {
        ngTold = true;
        later(() => AUDIO.speakClipSeq([
          { clip: 'baca-ng', text: 'Ingat ya, en dan ge dibaca bersama. Seperti pada bunga, dan pisang.' },
          { clip: 'baca-ayo', text: 'Ayo baca! Sentuh suku katanya.' }]), 250);
      } else later(() => AUDIO.speakClip('baca-ayo', 'Ayo baca! Sentuh suku katanya.'), 250);
      return () => {};
    }

    /* --- Fonik: sentuh tiap huruf (bunyinya), huruf bergabung jadi suku kata, lalu kata --- */
    function fonik() {
      const word = FONIK_WORDS[fIdx % FONIK_WORDS.length];
      body.innerHTML = '';
      const card = el('div', 'baca-card');
      const pic = el('div', 'baca-pic hidden-pic', '❓');
      const row = el('div', 'fon-row');
      const joined = el('div', 'baca-word', '');
      const hint = el('p', 'hint', 'Sentuh hurufnya satu per satu, dengarkan bunyinya 👆');
      const btns = [];
      word.w.forEach((sy, si) => {
        const g = el('div', `fon-syl c${si % 3}`);
        const ls = fonikLetters(sy);
        ls.forEach((l, li) => {
          const t = el('button', 'fon-l');
          t.type = 'button';
          t.innerHTML = ngHTML(l);
          t._info = { l, sy, si, last: li === ls.length - 1, g };
          btns.push(t);
          g.appendChild(t);
        });
        row.appendChild(g);
      });
      btns[0].classList.add('next');
      let next = 0;
      let busy = false;
      btns.forEach((t, i) => NAV.makeTapButton(t, () => {
        const { l, sy, si, last, g } = t._info;
        if (busy) return; // tunggu bunyi gabungan selesai
        if (i !== next) { AUDIO.speakClipSeq([fonikPart(l)]); return; } // urut dari kiri ke kanan
        t.classList.remove('next');
        t.classList.add('heard');
        next++;
        if (btns[next]) btns[next].classList.add('next');
        if (!last) { AUDIO.speakClipSeq([fonikPart(l)]); return; }
        // huruf terakhir suku kata: bunyinya digabung
        const seq = [fonikPart(l)];
        const explain = !gabungTold;
        if (explain) { gabungTold = true; seq.push({ clip: 'fonik-gabung', text: 'Bunyinya digabung!' }); }
        seq.push({ clip: `suku-${sy}`, text: `${sy}.` });
        AUDIO.speakClipSeq(seq);
        busy = true;
        later(() => { busy = false; }, explain ? 3000 : 1300);
        later(() => g.classList.add('joined'), 500);
        if (!btns[next]) later(done, explain ? 3200 : 1500);
      }));
      function done() {
        joined.innerHTML = ngHTML(word.id);
        pic.textContent = word.e;
        pic.classList.remove('hidden-pic');
        hint.textContent = '';
        AUDIO.success();
        addStar('baca');
        celebrate(false);
        later(() => sayBlend(word, AUDIO.randomPraise()), 300);
        nextBtn.hidden = false;
      }
      const actions = el('div', 'baca-actions');
      const help = el('button', 'kid-btn');
      help.type = 'button';
      help.innerHTML = '<span class="ico" aria-hidden="true">🔈</span><span>Bantu Aku</span>';
      NAV.makeTapButton(help, () => AUDIO.speakClipSeq(word.w.flatMap((sy) =>
        fonikLetters(sy).map(fonikPart).concat([{ clip: `suku-${sy}`, text: `${sy}.` }]))
        .concat([{ clip: `kata-${word.id}`, text: `${word.id}!` }])));
      const nextBtn = el('button', 'kid-btn next');
      nextBtn.type = 'button';
      nextBtn.innerHTML = '<span>Kata Berikutnya</span><span class="ico" aria-hidden="true">▶</span>';
      nextBtn.hidden = true;
      NAV.makeTapButton(nextBtn, () => { fIdx++; store.set('jhc-baca-fonik', fIdx); fonik(); });
      actions.append(help, nextBtn);
      card.append(pic, row, joined);
      body.append(card, hint, actions);
      if (!fonikTold) {
        fonikTold = true;
        later(() => AUDIO.speakClip('baca-fonik', 'Ayo baca dengan bunyi huruf! Sentuh hurufnya satu per satu, lalu dengarkan bunyinya bergabung.'), 250);
      }
      return () => {};
    }

    /* --- Kalimat: sentuh kata satu per satu, lalu dengar kalimatnya --- */
    function kalimat() {
      const G = KAL_GROUPS.find((g) => g.key === kGroup);
      const k = G.list[kIdx[G.key] % G.list.length];
      const mark = (t) => markHTML(t, G.re);
      body.innerHTML = '';
      const bar = el('div', 'chips baca-levels');
      KAL_GROUPS.forEach((g) => {
        const b = el('button', g.key === kGroup ? 'active' : '');
        b.type = 'button';
        b.innerHTML = `<b>${g.label}</b>`;
        NAV.makeTapButton(b, () => {
          if (g.key === kGroup) return;
          kGroup = g.key;
          store.set('jhc-baca-kalgrp', kGroup);
          clearTimers();
          kalimat();
        });
        bar.appendChild(b);
      });
      body.appendChild(bar);
      const card = el('div', 'baca-card');
      const pic = el('div', 'baca-pic hidden-pic', k.e);
      const row = el('div', 'kal-row');
      const hint = el('p', 'hint', 'Sentuh katanya satu per satu 👆');
      const sayAll = () => AUDIO.speakClipSeq([{ clip: `kalimat-${k.id}`, text: k.text }]);
      let next = 0;
      k.w.forEach((wd, i) => {
        const id = wordId(wd);
        const t = el('button', 'kal-word' + (i === 0 ? ' next' : ''));
        t.type = 'button';
        t.innerHTML = mark(wd);
        NAV.makeTapButton(t, () => {
          AUDIO.speakClip(`kata-${id}`, `${id}.`);
          if (i !== next) return; // urut dari kiri ke kanan
          t.classList.remove('next');
          t.classList.add('heard');
          next++;
          const nt = row.querySelectorAll('.kal-word')[next];
          if (nt) nt.classList.add('next');
          else later(done, 800);
        });
        row.appendChild(t);
      });
      function done() {
        pic.classList.remove('hidden-pic');
        hint.textContent = '';
        AUDIO.success();
        addStar('baca');
        celebrate(false);
        later(sayAll, 300);
        nextBtn.hidden = false;
      }
      const actions = el('div', 'baca-actions');
      const help = el('button', 'kid-btn');
      help.type = 'button';
      help.innerHTML = '<span class="ico" aria-hidden="true">🔈</span><span>Bantu Aku</span>';
      NAV.makeTapButton(help, sayAll);
      const nextBtn = el('button', 'kid-btn next');
      nextBtn.type = 'button';
      nextBtn.innerHTML = '<span>Kalimat Berikutnya</span><span class="ico" aria-hidden="true">▶</span>';
      nextBtn.hidden = true;
      NAV.makeTapButton(nextBtn, () => {
        kIdx[G.key]++;
        store.set(G.key === 'ng' ? 'jhc-baca-kalimat' : `jhc-baca-kal-${G.key}`, kIdx[G.key]);
        kalimat();
      });
      actions.append(help, nextBtn);
      card.append(pic, row);
      body.append(card, hint, actions);
      if (!kalTold) {
        kalTold = true;
        later(() => AUDIO.speakClipSeq([
          { clip: 'baca-kalimat', text: 'Ayo baca kalimat! Sentuh katanya satu per satu.' },
          { clip: 'baca-kal-pilih', text: 'Pilih bunyinya, lalu baca kalimatnya.' }
        ]), 250);
      }
      return () => {};
    }

    /* --- Cerita: pilih cerita, baca halaman demi halaman --- */
    function cerita() {
      body.innerHTML = '';
      if (!story) {
        const grid = el('div', 'cerita-list');
        CERITA.forEach((c) => {
          const b = el('button', 'cerita-cover');
          b.type = 'button';
          b.innerHTML = `<span class="cerita-cover-pic" aria-hidden="true">${c.e}</span><b>${storyHTML(c.title)}</b>`;
          NAV.makeTapButton(b, () => {
            story = c;
            page = 0;
            clearTimers();
            cerita();
            AUDIO.speakClipSeq([
              { clip: `cerita-${c.key}-judul`, text: `${c.title}.` },
              { clip: `cerita-${c.key}-1`, text: c.pages[0].t }
            ]);
          });
          grid.appendChild(b);
        });
        body.appendChild(grid);
        if (!ceritaTold) {
          ceritaTold = true;
          later(() => AUDIO.speakClip('baca-cerita', 'Ayo baca cerita! Pilih ceritanya.'), 250);
        }
        return () => {};
      }
      const c = story;
      const pg = c.pages[page];
      const sayPage = () => AUDIO.speakClip(`cerita-${c.key}-${page + 1}`, pg.t);
      const head = el('div', 'cerita-head');
      head.innerHTML = `<b>${storyHTML(c.title)}</b><span class="cerita-dots">${c.pages.map((_, i) => `<i class="${i === page ? 'on' : i < page ? 'seen' : ''}"></i>`).join('')}</span>`;
      const card = el('div', 'baca-card cerita-page');
      const pic = el('div', 'baca-pic', pg.e);
      const row = el('div', 'kal-row');
      pg.t.split(' ').forEach((wd) => {
        const id = wordId(wd);
        const t = el('button', 'kal-word');
        t.type = 'button';
        t.innerHTML = storyHTML(wd);
        NAV.makeTapButton(t, () => {
          AUDIO.speakClip(`kata-${id}`, `${id}.`);
          t.classList.add('heard');
        });
        row.appendChild(t);
      });
      card.append(pic, row);
      const hint = el('p', 'hint', 'Sentuh kata untuk mendengar, atau dengarkan ceritanya 🔈');
      const actions = el('div', 'baca-actions');
      const prev = el('button', 'kid-btn');
      prev.type = 'button';
      prev.innerHTML = '<span class="ico" aria-hidden="true">◀</span><span>Kembali</span>';
      NAV.makeTapButton(prev, () => {
        clearTimers();
        if (page > 0) { page--; cerita(); sayPageAt(); } else { story = null; cerita(); }
      });
      const listen = el('button', 'kid-btn');
      listen.type = 'button';
      listen.innerHTML = '<span class="ico" aria-hidden="true">🔈</span><span>Dengarkan</span>';
      NAV.makeTapButton(listen, sayPage);
      const nextBtn = el('button', 'kid-btn next');
      nextBtn.type = 'button';
      const last = page === c.pages.length - 1;
      nextBtn.innerHTML = last ? '<span>Selesai</span><span class="ico" aria-hidden="true">⭐</span>'
        : '<span>Lanjut</span><span class="ico" aria-hidden="true">▶</span>';
      NAV.makeTapButton(nextBtn, () => {
        clearTimers();
        if (!last) { page++; cerita(); sayPageAt(); return; }
        AUDIO.success();
        addStar('baca');
        celebrate(true);
        later(() => AUDIO.speakClip('cerita-tamat', 'Tamat! Ceritanya bagus, ya?'), 300);
        story = null;
        later(cerita, 2600);
      });
      function sayPageAt() {
        const p = story.pages[page];
        AUDIO.speakClip(`cerita-${story.key}-${page + 1}`, p.t);
      }
      actions.append(prev, listen, nextBtn);
      body.append(head, card, hint, actions);
      return () => {};
    }

    /* --- Susun: dengar kata, susun suku katanya --- */
    function susun() {
      let locked = false;
      function round() {
        locked = false;
        const list = words();
        const word = list[idx[level] % list.length];
        idx[level]++;
        body.innerHTML = '';
        body.appendChild(levelBar());
        const promptRow = el('div', 'prompt-row');
        const listen = el('button', 'kid-btn');
        listen.type = 'button';
        listen.innerHTML = '<span class="ico" aria-hidden="true">🔈</span><span>Dengar Lagi</span>';
        const say = () => AUDIO.speakClipSeq([{ clip: 'baca-susun', text: 'Susun kata:' }, { clip: `kata-${word.id}`, text: `${word.id}.` }]);
        NAV.makeTapButton(listen, say);
        promptRow.append(listen, el('div', 'prompt-text', 'Susun katanya!'));

        const card = el('div', 'baca-card');
        const slots = el('div', 'syl-row big');
        const slotEls = word.w.map((_, i) => {
          if (i) slots.appendChild(el('span', 'syl-dash', '-'));
          const s = el('span', 'syl slot', '');
          slots.appendChild(s);
          return s;
        });
        card.append(el('div', 'baca-pic', word.e), slots);

        // satu suku kata pengecoh dari kata lain (level Sedang & Sulit)
        const tiles = word.w.slice();
        if (level > 1) {
          const others = list.filter((x) => x !== word).flatMap((x) => x.w).filter((sy) => !word.w.includes(sy));
          if (others.length) tiles.push(pickOne(others));
        }
        const bank = el('div', 'syl-bank');
        let next = 0;
        shuffle(tiles).forEach((sy) => {
          const t = el('button', 'syl tile');
          t.innerHTML = ngHTML(sy);
          t.type = 'button';
          NAV.makeTapButton(t, () => {
            if (locked || t.classList.contains('used')) return;
            if (sy === word.w[next]) {
              AUDIO.speakClip(`suku-${sy}`, `${sy}.`);
              slotEls[next].innerHTML = ngHTML(sy);
              slotEls[next].classList.add('filled', `c${next % 3}`);
              t.classList.add('used');
              next++;
              if (next === word.w.length) {
                locked = true;
                AUDIO.success();
                addStar('baca');
                celebrate(false);
                later(() => sayBlend(word, AUDIO.randomPraise()), 500);
                later(round, 3400);
              }
            } else {
              t.classList.remove('wrong');
              void t.offsetWidth;
              t.classList.add('wrong');
              AUDIO.oops();
              AUDIO.speakClipSeq([{ clip: `suku-${sy}`, text: `${sy}.` }, { clip: 'baca-dengar', text: 'Belum tepat. Dengar lagi:' }, { clip: `kata-${word.id}`, text: `${word.id}.` }]);
            }
          });
          bank.appendChild(t);
        });
        body.append(promptRow, card, bank);
        later(say, 300);
      }
      round();
      return () => { locked = true; };
    }

    /* --- Tebak: baca tulisannya, pilih gambarnya --- */
    function pilih() {
      body.innerHTML = '';
      const lv = levelBar();
      const quizBox = el('div', 'baca-quiz');
      body.append(lv, quizBox);
      return runQuiz(quizBox, {
        act: 'baca',
        pool: () => words(),
        speakPrompt: () => AUDIO.speakClip('baca-tebak', 'Ayo baca kata ini. Mana gambarnya?'),
        promptText: (t, box) => { box.appendChild(sylRow(t)); },
        label: null,
        onWrong: (c) => AUDIO.speakClipSeq([{ clip: 'baca-itu', text: 'Itu gambar' }, { clip: `kata-${c.id}`, text: `${c.id}.` }, { clip: 'baca-coba', text: 'Coba baca lagi, pelan-pelan.' }]),
        onRight: (t) => sayBlend(t, AUDIO.randomPraise())
      });
    }

    function render() {
      stop();
      stop = tab === 'eja' ? eja() : tab === 'fonik' ? fonik() : tab === 'susun' ? susun() : tab === 'kalimat' ? kalimat() : tab === 'cerita' ? cerita() : pilih();
    }
    render();
    return () => stop();
  }

  /* =====================================================================
   * Kegiatan: BERHITUNG (tambah & kurang dengan gambar)
   * ===================================================================== */
  const HITUNG_THEMES = [
    { e: '🍎', w: 'apel' }, { e: '🍌', w: 'pisang' }, { e: '🐟', w: 'ikan' }, { e: '🐥', w: 'anak ayam' },
    { e: '🍬', w: 'permen' }, { e: '⭐', w: 'bintang' }, { e: '🎈', w: 'balon' }, { e: '🚗', w: 'mobil' },
    { e: '🌼', w: 'bunga' }, { e: '🧁', w: 'kue' }, { e: '🐞', w: 'kepik' }, { e: '🍓', w: 'stroberi' }
  ];
  const HITUNG_TABS = [
    { key: 'tambah5', label: 'sampai 5', e: '➕', op: '+', max: 5 },
    { key: 'tambah10', label: 'sampai 10', e: '➕', op: '+', max: 10 },
    { key: 'kurang5', label: 'sampai 5', e: '➖', op: '-', max: 5 },
    { key: 'kurang10', label: 'sampai 10', e: '➖', op: '-', max: 10 }
  ];
  const numID = (n) => window.JHC_LETTERS.nameID(n);
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  function startHitung(body) {
    let tab = store.get('jhc-hitung-tab', 'tambah5');
    if (!HITUNG_TABS.some((t) => t.key === tab)) tab = 'tambah5';
    let q = null;
    let locked = false;
    let lastKey = '';

    setTabs(HITUNG_TABS, tab, (k) => { tab = k; store.set('jhc-hitung-tab', k); clearTimers(); round(); });

    function makeQuestion() {
      const t = HITUNG_TABS.find((x) => x.key === tab);
      let a, b, ans, key, guard = 0;
      do {
        if (t.op === '+') { ans = rnd(2, t.max); a = rnd(1, ans - 1); b = ans - a; }
        else { a = rnd(2, t.max); b = rnd(1, a - 1); ans = a - b; }
        key = `${a}${t.op}${b}`;
      } while (key === lastKey && ++guard < 10);
      lastKey = key;
      return { op: t.op, a, b, ans, max: t.max, theme: pickOne(HITUNG_THEMES) };
    }

    function choicesFor(ans, max) {
      const set = new Set([ans]);
      const near = shuffle([ans - 1, ans + 1, ans - 2, ans + 2, ans + 3, ans - 3]);
      near.forEach((n) => { if (set.size < 3 && n >= 0 && n <= max) set.add(n); });
      for (let n = 0; set.size < 3; n++) set.add(n);
      return shuffle([...set]).sort((x, y) => x - y); // urut kecil→besar agar mudah dibaca
    }

    function group(n, emoji, cls) {
      const g = el('div', 'h-group ' + (cls || ''));
      const items = el('div', 'h-items');
      items.style.setProperty('--cols', Math.min(5, n));
      for (let i = 0; i < n; i++) items.appendChild(el('span', 'h-item', emoji));
      g.append(items, el('div', 'h-num', String(n)));
      return g;
    }

    // rekaman hitung-*: potongan kalimat + angka n-* + nama benda
    const H = (k, text) => ({ clip: 'hitung-' + k, text });
    const num = (n) => AUDIO.sayNumberSeq(n);
    function prompt() {
      const w = q.theme.w;
      const thing = H(w.replace(/ /g, '-'), w + '.');
      if (q.op === '+') {
        return [H('ada', 'Ada'), ...num(q.a), thing,
          H('ditambah', 'Ditambah'), ...num(q.b), thing,
          H('berapa', 'Jadi, semuanya ada berapa?')];
      }
      return [H('ada', 'Ada'), ...num(q.a), thing,
        w === 'balon' ? H('terbang', 'Terbang') : H('diambil', 'Diambil'), ...num(q.b),
        H('sisa', 'Sisa berapa?')];
    }
    const speakPrompt = () => AUDIO.speakClipSeq(prompt(), { gap: 70 });

    /** Hitung bersama: benda menyala satu per satu sambil diucapkan. */
    let countTimers = [];
    function countAlong(items, onDone, keepPraise) {
      countTimers.forEach(clearTimeout);
      items.forEach((it) => it.classList.remove('lit'));
      if (!keepPraise) AUDIO.stopSpeech();
      countTimers = items.map((it, i) => later(() => {
        it.classList.add('lit');
        AUDIO.pop();
        AUDIO.speakClipSeq(AUDIO.sayNumberSeq(i + 1));
      }, i * 850));
      if (onDone) later(onDone, items.length * 850 + 300);
    }

    function round() {
      locked = false;
      q = makeQuestion();
      body.innerHTML = '';
      const top = el('div', 'prompt-row');
      const listen = el('button', 'kid-btn');
      listen.type = 'button';
      listen.innerHTML = '<span class="ico" aria-hidden="true">🔈</span><span>Dengar Lagi</span>';
      const countBtn = el('button', 'kid-btn');
      countBtn.type = 'button';
      countBtn.innerHTML = '<span class="ico" aria-hidden="true">👆</span><span>Hitung Bersama</span>';
      top.append(listen, countBtn);

      const eq = el('div', 'h-eq');
      let countItems;
      if (q.op === '+') {
        const g1 = group(q.a, q.theme.e, 'g-a');
        const g2 = group(q.b, q.theme.e, 'g-b');
        eq.append(g1, el('div', 'h-op', '+'), g2, el('div', 'h-op', '='), el('div', 'h-ask', '?'));
        countItems = () => [...eq.querySelectorAll('.h-item')];
      } else {
        const g1 = group(q.a, q.theme.e, 'g-a');
        // benda yang "pergi" ditandai dari belakang
        const all = [...g1.querySelectorAll('.h-item')];
        all.slice(q.a - q.b).forEach((it) => it.classList.add('leaving'));
        eq.append(g1, el('div', 'h-op', '−'), el('div', 'h-num big', String(q.b)), el('div', 'h-op', '='), el('div', 'h-ask', '?'));
        countItems = () => [...eq.querySelectorAll('.h-item:not(.leaving)')];
      }

      const grid = el('div', 'choice-grid h-choices');
      choicesFor(q.ans, q.max).forEach((n) => {
        const b = el('button', 'choice num-choice');
        b.type = 'button';
        b.appendChild(el('span', 'pic', String(n)));
        b.setAttribute('aria-label', numID(n));
        NAV.makeTapButton(b, () => choose(n, b));
        grid.appendChild(b);
      });
      body.append(top, eq, grid);

      NAV.makeTapButton(listen, speakPrompt);
      NAV.makeTapButton(countBtn, () => countAlong(countItems()));
      later(speakPrompt, 300);
    }

    function choose(n, btn) {
      if (locked) return;
      if (n === q.ans) {
        locked = true;
        btn.classList.add('right');
        body.querySelectorAll('.num-choice').forEach((b) => { if (b !== btn) b.classList.add('fade'); });
        const ask = body.querySelector('.h-ask');
        if (ask) { ask.textContent = String(q.ans); ask.classList.add('done'); }
        AUDIO.success();
        addStar('hitung');
        celebrate(false);
        const pr = AUDIO.randomPraise(); // kosong bila rekaman pujian sudah diputar
        AUDIO.speakClipSeq((pr ? [{ text: pr }] : []).concat(num(q.a),
          [q.op === '+' ? H('tambah', 'tambah') : H('kurang', 'kurang')], num(q.b),
          [H('sama', 'sama dengan')], num(q.ans)), { gap: 70 });
        later(round, 4200);
      } else {
        btn.classList.remove('wrong');
        void btn.offsetWidth;
        btn.classList.add('wrong');
        AUDIO.oops();
        // bantu: hitung bersama benda yang tersisa / semuanya
        const items = q.op === '+' ? [...body.querySelectorAll('.h-item')] : [...body.querySelectorAll('.h-item:not(.leaving)')];
        AUDIO.speakClipSeq([H('yuk', 'Yuk, kita hitung bersama.')]);
        later(() => countAlong(items, null, true), 3400);
      }
    }

    round();
    return () => { q = null; };
  }

  /* =====================================================================
   * Kegiatan: MEWARNAI
   *   Kuas  : usap di gambar; cat tidak keluar dari bagian yang disentuh
   *   Isi   : satu sentuhan mengisi satu bagian
   *   Hapus : satu sentuhan membersihkan satu bagian
   *   Contoh: gambar berwarna untuk ditiru; bagiannya bisa disentuh untuk mengambil warna
   * Simpanan per gambar: { f: [warna dasar], s: { bagian: [[warna, tebal, [x,y,…]]] } }
   * ===================================================================== */
  function startWarna(body) {
    const { PICTURES, COLORS } = window.JHC_COLORING;
    const SVGNS = 'http://www.w3.org/2000/svg';
    const SIZES = [['kecil', 8], ['sedang', 16], ['besar', 28]];
    const TOOLS = [
      ['kuas', '🖌️', 'Kuas', 'Pakai kuas. Usap-usap gambarnya!'],
      ['isi', '🪣', 'Isi', 'Sentuh gambarnya, warnanya langsung penuh!'],
      ['hapus', '🧽', 'Hapus', 'Sentuh bagian yang mau dihapus.']
    ];
    const GRID = 4;          // jarak titik contoh untuk mengukur luas yang sudah dicat
    const FULL = 0.88;       // hampir penuh → sisanya terisi sendiri
    const MAX_UNDO = 30;

    const saved = store.get('jhc-warna', {});
    Object.keys(saved).forEach((k) => { // simpanan versi lama: daftar warna saja
      if (Array.isArray(saved[k])) saved[k] = { f: saved[k], s: {} };
    });
    let picKey = store.get('jhc-warna-pic', PICTURES[0].key);
    if (!PICTURES.some((p) => p.key === picKey)) picKey = PICTURES[0].key;
    let tool = store.get('jhc-warna-alat', 'kuas');
    if (!TOOLS.some((t) => t[0] === tool)) tool = 'kuas';
    let size = store.get('jhc-warna-tebal', 16);
    if (!SIZES.some((z) => z[1] === size)) size = 16;
    let color = COLORS[0];
    let changed = false;
    let undo = [];

    const picOf = (k) => PICTURES.find((p) => p.key === k);
    const colorOf = (k) => COLORS.find((c) => c[0] === k);
    const exampleOf = (p) => p.contoh.split(' ').map(colorOf);
    const dataOf = (k) => saved[k] || (saved[k] = { f: [], s: {} });
    const svgOf = (p) => `<svg viewBox="0 0 200 200" xmlns="${SVGNS}" aria-hidden="true">${p.svg}</svg>`;
    const sayPic = (p) => ({ clip: `warna-g-${p.key}`, text: `Ayo warnai ${p.name}!` });
    const sayColor = (c) => AUDIO.speakClip(`warna-c-${c[0]}`, `${c[1]}.`);

    /* ---------- Menggambar SVG ---------- */
    const pathOf = (pts) => {
      let d = `M${pts[0]} ${pts[1]}`;
      if (pts.length === 2) return `${d}h0.01`;
      for (let i = 2; i < pts.length; i += 2) d += `L${pts[i]} ${pts[i + 1]}`;
      return d;
    };
    function strokeEl(s) {
      const p = document.createElementNS(SVGNS, 'path');
      p.setAttribute('class', 'cat');
      p.setAttribute('d', pathOf(s[2]));
      p.setAttribute('stroke', s[0]);
      p.setAttribute('stroke-width', s[1]);
      return p;
    }
    /** Lapisan cat bagian ke-i, dipotong mengikuti bentuknya, tepat di bawah bagian yang lebih depan. */
    function layerOf(svg, r, i) {
      if (r.catLayer) return r.catLayer;
      const id = `${svg.dataset.id}-${i}`;
      const clip = document.createElementNS(SVGNS, 'clipPath');
      clip.id = id;
      const shape = r.cloneNode(false);
      ['class', 'style'].forEach((a) => shape.removeAttribute(a));
      clip.appendChild(shape);
      const g = document.createElementNS(SVGNS, 'g');
      g.setAttribute('clip-path', `url(#${id})`);
      const line = shape.cloneNode(false);
      line.setAttribute('class', 'garis');
      r.after(clip, g, line);
      r.catLayer = g;
      return g;
    }
    function paint(svg, data) {
      svg.querySelectorAll('.r').forEach((r, i) => {
        r.style.fill = (data && data.f[i]) || '';
        const list = (data && data.s[i]) || [];
        if (!list.length && !r.catLayer) return;
        layerOf(svg, r, i).replaceChildren(...list.map(strokeEl));
      });
    }
    let svgCount = 0;
    function putSvg(box, p) {
      box.innerHTML = svgOf(p);
      const svg = box.querySelector('svg');
      svg.dataset.id = `cat${svgCount++}`;
      return svg;
    }

    /* ---------- Tata letak ---------- */
    body.innerHTML = '';
    const root = el('div', 'warna');
    const thumbs = el('div', 'warna-thumbs');
    const stage = el('div', 'warna-stage');
    const canvas = el('div', 'warna-canvas');
    const exBtn = el('button', 'warna-contoh');
    const tools = el('div', 'warna-tools');
    const palette = el('div', 'warna-palette');
    const actions = el('div', 'warna-actions');
    stage.appendChild(canvas);
    root.append(thumbs, exBtn, tools, stage, palette, actions);
    body.appendChild(root);

    const thumbEls = {};
    PICTURES.forEach((p) => {
      const b = el('button', 'warna-thumb');
      b.type = 'button';
      b.setAttribute('aria-label', p.name);
      paint(putSvg(b, p), saved[p.key]);
      NAV.makeTapButton(b, () => { if (p.key !== picKey) { load(p.key); AUDIO.speakClipSeq([sayPic(p)]); } });
      thumbs.appendChild(b);
      thumbEls[p.key] = b;
    });

    const colorEls = new Map();
    COLORS.forEach((c) => {
      const b = el('button', 'warna-color');
      b.type = 'button';
      b.style.setProperty('--c', c[2]);
      b.setAttribute('aria-label', c[1]);
      NAV.makeTapButton(b, () => { pickColor(c); sayColor(c); });
      palette.appendChild(b);
      colorEls.set(c, b);
    });
    function pickColor(c) {
      color = c;
      colorEls.forEach((b, k) => b.classList.toggle('active', k === c));
      root.style.setProperty('--cat', c[2]);
      if (tool === 'hapus') pickTool('kuas');
    }

    const toolEls = {};
    TOOLS.forEach(([key, ico, label, text]) => {
      const b = el('button', 'warna-tool');
      b.type = 'button';
      b.append(el('span', 'ico', ico), el('span', 'txt', label));
      NAV.makeTapButton(b, () => { pickTool(key); AUDIO.speakClip(`warna-alat-${key}`, text); });
      tools.appendChild(b);
      toolEls[key] = b;
    });
    const sizes = el('div', 'warna-sizes');
    const sizeEls = SIZES.map(([name, w]) => {
      const b = el('button', 'warna-size');
      b.type = 'button';
      b.setAttribute('aria-label', `Kuas ${name}`);
      b.style.setProperty('--d', `${w}px`);
      NAV.makeTapButton(b, () => { size = w; store.set('jhc-warna-tebal', w); showSize(); });
      sizes.appendChild(b);
      return b;
    });
    tools.appendChild(sizes);
    function showSize() { sizeEls.forEach((b, i) => b.classList.toggle('active', SIZES[i][1] === size)); }
    function pickTool(key) {
      tool = key;
      store.set('jhc-warna-alat', key);
      root.dataset.alat = key;
      Object.entries(toolEls).forEach(([k, b]) => b.classList.toggle('active', k === key));
      hideBrush();
    }

    const undoBtn = el('button', 'kid-btn undo', '↩️');
    const clearBtn = el('button', 'kid-btn clear', '🗑️');
    const doneBtn = el('button', 'kid-btn next', '✅');
    undoBtn.setAttribute('aria-label', 'Batalkan');
    clearBtn.setAttribute('aria-label', 'Ulang dari awal');
    doneBtn.append(el('span', 'txt', 'Selesai'));
    doneBtn.setAttribute('aria-label', 'Selesai');
    actions.append(undoBtn, clearBtn, doneBtn);

    /* ---------- Kuas yang mengikuti jari ---------- */
    const brush = el('div', 'warna-kuas');
    brush.innerHTML = `<svg viewBox="0 0 60 60" aria-hidden="true">
      <path d="M22 30 L30 38 L57 9 Q59 3 54 2 Q51 1 49 4 Z" fill="#e8a04c" stroke="#7a4a12" stroke-width="1.5"/>
      <path d="M15 34 L22 28 L32 38 L26 45 Z" fill="#ced4da" stroke="#495057" stroke-width="1.5"/>
      <path class="ujung" d="M2 58 Q2 40 15 34 L26 45 Q20 58 2 58 Z" stroke="#343a40" stroke-width="1.5"/></svg>`;
    stage.appendChild(brush);
    function moveBrush(e) {
      if (tool !== 'kuas') return;
      const b = stage.getBoundingClientRect();
      brush.style.transform = `translate(${e.clientX - b.left}px, ${e.clientY - b.top}px)`;
      brush.classList.add('show');
    }
    function hideBrush() { brush.classList.remove('show'); }

    /* ---------- Mengukur bagian yang sudah dicat ---------- */
    let svg = null;
    let regions = [];
    let samples = null;     // samples[i] = titik bagian ke-i yang terlihat
    let cover = [];         // cover[i][n] = warna cat di titik ke-n
    function buildSamples() {
      if (samples) return;
      samples = regions.map(() => []);
      const inverse = regions.map((r) => {
        const t = r.transform.baseVal.consolidate();
        return t ? t.matrix.inverse() : null;
      });
      const boxes = regions.map((r) => r.getBBox());
      const inside = (i, x, y) => {
        let p = svg.createSVGPoint();
        p.x = x; p.y = y;
        if (inverse[i]) p = p.matrixTransform(inverse[i]);
        const b = boxes[i];
        if (p.x < b.x || p.x > b.x + b.width || p.y < b.y || p.y > b.y + b.height) return false;
        return regions[i].isPointInFill(p);
      };
      for (let y = 2; y < 200; y += GRID) {
        for (let x = 2; x < 200; x += GRID) {
          for (let i = regions.length - 1; i >= 0; i--) {
            if (inside(i, x, y)) { samples[i].push([x, y]); break; }
          }
        }
      }
      const data = dataOf(picKey);
      cover = regions.map(() => []);
      Object.entries(data.s).forEach(([i, list]) => list.forEach((s) => addCover(+i, s)));
    }
    function addCover(i, s) {
      const pts = s[2];
      const lim = (s[1] / 2) ** 2;
      samples[i].forEach(([x, y], n) => {
        for (let k = 0; k < pts.length; k += 2) {
          const ax = pts[k], ay = pts[k + 1];
          const bx = k + 2 < pts.length ? pts[k + 2] : ax, by = k + 2 < pts.length ? pts[k + 3] : ay;
          const dx = bx - ax, dy = by - ay;
          const len = dx * dx + dy * dy;
          const t = len ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / len)) : 0;
          if ((x - ax - t * dx) ** 2 + (y - ay - t * dy) ** 2 <= lim) { cover[i][n] = s[0]; return; }
        }
      });
    }
    function coverage(i) {
      const list = dataOf(picKey).s[i];
      if (!list || !list.length) return 0;
      buildSamples();
      if (!samples[i].length) return 1; // bagian sangat kecil: satu sapuan sudah cukup
      return cover[i].filter(Boolean).length / samples[i].length;
    }
    /** Warna yang paling banyak terlihat di bagian ke-i. */
    function mainColor(i) {
      const data = dataOf(picKey);
      const list = data.s[i] || [];
      const base = data.f[i] || '';
      if (!list.length) return base;
      buildSamples();
      if (!samples[i].length) return list[list.length - 1][0];
      const n = {};
      samples[i].forEach((_, k) => { const c = cover[i][k] || base; n[c] = (n[c] || 0) + 1; });
      return Object.keys(n).sort((a, b) => n[b] - n[a])[0];
    }

    /* ---------- Simpan & batalkan ---------- */
    function remember() {
      undo.push(JSON.stringify(dataOf(picKey)));
      if (undo.length > MAX_UNDO) undo.shift();
      undoBtn.disabled = false;
    }
    function save() {
      store.set('jhc-warna', saved);
      paint(thumbEls[picKey].querySelector('svg'), saved[picKey]);
    }
    function redraw() {
      samples = null;
      paint(svg, saved[picKey]);
      save();
    }

    /* ---------- Menyentuh gambar ---------- */
    let stroke = null; // { id, i, s, el } sapuan yang sedang berjalan
    const pointOf = (e) => {
      const p = svg.createSVGPoint();
      p.x = e.clientX; p.y = e.clientY;
      const q = p.matrixTransform(svg.getScreenCTM().inverse());
      return [Math.round(q.x), Math.round(q.y)];
    };
    const regionAt = (e) => {
      const t = document.elementFromPoint(e.clientX, e.clientY);
      return t ? regions.indexOf(t) : -1;
    };
    function beginStroke(e) {
      const i = regionAt(e);
      if (i < 0) return;
      remember();
      const data = dataOf(picKey);
      const s = [color[2], size, pointOf(e)];
      (data.s[i] || (data.s[i] = [])).push(s);
      const node = strokeEl(s);
      layerOf(svg, regions[i], i).appendChild(node);
      Object.assign(stroke, { i, s, el: node });
      changed = true;
    }
    function endStroke() {
      if (!stroke) return;
      const { i, s } = stroke;
      stroke = null;
      if (!s) return;
      const data = dataOf(picKey);
      buildSamples();
      addCover(i, s);
      if (coverage(i) >= FULL) {
        // Hampir penuh: isi sisanya. Satu warna saja → cukup simpan warna dasarnya.
        const list = data.s[i];
        if (!data.f[i] || list.every((x) => x[0] === s[0])) data.f[i] = s[0];
        if (list.every((x) => x[0] === data.f[i])) { delete data.s[i]; cover[i] = []; }
        paint(svg, data);
        AUDIO.pop();
      }
      save();
    }
    canvas.addEventListener('pointerdown', (e) => {
      if (stroke || e.button > 0) return; // satu jari saja; telapak tangan diabaikan
      e.preventDefault();
      moveBrush(e);
      if (tool === 'kuas') {
        stroke = { id: e.pointerId };
        try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* abaikan */ }
        beginStroke(e);
        return;
      }
      const i = regionAt(e);
      if (i < 0) return;
      const data = dataOf(picKey);
      const fill = tool === 'hapus' ? '' : color[2];
      if (!data.s[i] && (data.f[i] || '') === fill) return;
      remember();
      data.f[i] = fill;
      delete data.s[i];
      changed = changed || tool === 'isi';
      AUDIO.pop();
      redraw();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (stroke ? e.pointerId === stroke.id : e.pointerType === 'mouse') moveBrush(e);
      if (!stroke || e.pointerId !== stroke.id) return;
      if (!stroke.s) { beginStroke(e); return; } // mulai dari luar gambar
      const [x, y] = pointOf(e);
      const pts = stroke.s[2];
      if (Math.hypot(x - pts[pts.length - 2], y - pts[pts.length - 1]) < 2) return;
      pts.push(x, y);
      stroke.el.setAttribute('d', pathOf(pts));
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => canvas.addEventListener(t, (e) => {
      if (!stroke || e.pointerId !== stroke.id) return;
      if (e.pointerType !== 'mouse') hideBrush();
      endStroke();
    }));
    canvas.addEventListener('pointerleave', () => { if (!stroke) hideBrush(); });

    /* ---------- Contoh ---------- */
    const big = el('div', 'warna-besar');
    big.hidden = true;
    stage.appendChild(big);
    function fillExample(box, p) {
      const s = putSvg(box, p);
      const ex = exampleOf(p);
      s.querySelectorAll('.r').forEach((r, i) => { r.style.fill = ex[i][2]; });
    }
    NAV.makeTapButton(exBtn, () => {
      if (!big.hidden) { big.hidden = true; return; }
      big.hidden = false;
      AUDIO.speakClip('warna-lihat', 'Ini contohnya. Sentuh warnanya untuk meniru.');
    });
    big.addEventListener('click', (e) => {
      const i = [...big.querySelectorAll('.r')].indexOf(e.target);
      big.hidden = true;
      if (i < 0) return;
      const c = exampleOf(picOf(picKey))[i];
      AUDIO.pop();
      pickColor(c);
      sayColor(c);
    });

    function load(key) {
      endStroke();
      picKey = key;
      store.set('jhc-warna-pic', key);
      changed = false;
      undo = [];
      undoBtn.disabled = true;
      samples = null;
      const p = picOf(key);
      svg = putSvg(canvas, p);
      regions = [...svg.querySelectorAll('.r')];
      paint(svg, saved[key]);
      fillExample(exBtn, p);
      exBtn.appendChild(el('span', 'txt', '👀 Contoh'));
      exBtn.setAttribute('aria-label', `Contoh ${p.name}`);
      fillExample(big, p);
      big.appendChild(el('span', 'txt', '👆 Sentuh warnanya'));
      big.hidden = true;
      Object.entries(thumbEls).forEach(([k, b]) => b.classList.toggle('active', k === key));
      const t = thumbEls[key];
      thumbs.scrollTo({
        left: t.offsetLeft - (thumbs.clientWidth - t.offsetWidth) / 2,
        top: t.offsetTop - (thumbs.clientHeight - t.offsetHeight) / 2
      });
    }

    NAV.makeTapButton(undoBtn, () => {
      if (!undo.length) return;
      saved[picKey] = JSON.parse(undo.pop());
      undoBtn.disabled = !undo.length;
      redraw();
    });
    NAV.makeTapButton(clearBtn, () => {
      const d = dataOf(picKey);
      if (!d.f.some(Boolean) && !Object.keys(d.s).length) return;
      remember();
      saved[picKey] = { f: [], s: {} };
      redraw();
    });
    NAV.makeTapButton(doneBtn, () => {
      big.hidden = true;
      const ex = exampleOf(picOf(picKey));
      const data = dataOf(picKey);
      const done = regions.map((_, i) => !!data.f[i] || coverage(i) >= 0.5);
      // bagian putih pada contoh boleh dibiarkan kosong
      const need = regions.map((_, i) => i).filter((i) => ex[i][0] !== 'putih');
      if (need.filter((i) => done[i]).length >= Math.ceil(need.length * 0.6)) {
        const same = need.filter((i) => mainColor(i) === ex[i][2]).length >= need.length * 0.9;
        AUDIO.success();
        celebrate(true);
        if (changed) addStar('warna');
        changed = false;
        if (same) AUDIO.speakClip('warna-sama', 'Hebat! Warnanya sama seperti contohnya!');
        else AUDIO.speakClip('warna-bagus', 'Wah, gambarmu indah sekali!');
      } else {
        need.filter((i) => !done[i]).forEach((i) => {
          const r = regions[i];
          r.classList.remove('hint'); void r.getBBox(); r.classList.add('hint');
        });
        AUDIO.speakClip('warna-lagi', 'Masih ada yang putih. Ayo warnai lagi!');
      }
    });

    showSize();
    pickTool(tool);
    pickColor(color);
    load(picKey);
    later(() => AUDIO.speakClipSeq([{ clip: 'warna-mulai', text: 'Ayo mewarnai! Lihat contohnya, lalu warnai gambarnya.' }, sayPic(picOf(picKey))]), 300);
    return () => { endStroke(); };
  }

  const ACTIVITIES = {
    warna: { title: 'Mewarnai', start: startWarna },
    baca: { title: 'Membaca', start: startBaca },
    hitung: { title: 'Berhitung', start: startHitung },
    benda: { title: 'Tebak Benda', start: startBenda },
    english: { title: 'English', start: startEnglish },
    pola: { title: 'Pola', start: startPola },
    coding: { title: 'Coding Kelinci', start: startCoding }
  };

  /* =====================================================================
   * Beranda
   * ===================================================================== */
  /** Jenis bintang tracing dari kuncinya: num:… = angka, gbr:… = gambar pola, lainnya huruf. */
  const traceKind = (k) => (k.startsWith('num:') ? 'numbers' : k.startsWith('gbr:') ? 'gambar' : 'letters');
  function traceStars(kind) {
    return Object.entries(GAME.stars).reduce((sum, [k, v]) => sum + (traceKind(k) === kind ? v : 0), 0);
  }

  function refreshHubStars() {
    const counts = {
      letters: traceStars('letters'),
      numbers: traceStars('numbers'),
      gambar: traceStars('gambar'),
      hitung: actStars.hitung || 0,
      baca: actStars.baca || 0,
      benda: actStars.benda || 0,
      english: actStars.english || 0,
      pola: actStars.pola || 0,
      coding: actStars.coding || 0,
      warna: actStars.warna || 0
    };
    document.querySelectorAll('[data-stars]').forEach((s) => {
      const n = counts[s.dataset.stars] || 0;
      s.textContent = n ? `⭐ ${n}` : '';
    });
    return counts;
  }

  const HUB = {
    show(opts = {}) {
      stopActivity();
      showScreen('hub');
      refreshHubStars();
      if (opts.greet) later(() => AUDIO.speakClip('sapa-halo', 'Halo! Mau main apa hari ini?'), 300);
    }
  };

  document.querySelectorAll('[data-activity]').forEach((card) => {
    NAV.makeTapButton(card, () => {
      const key = card.dataset.activity;
      if (key === 'letters' || key === 'numbers' || key === 'patterns') {
        showScreen('trace');
        GAME.open(key);
      } else {
        openActivity(key);
      }
    });
  });

  NAV.makeHoldButton($('btnHomeAct'), () => HUB.show());

  /* =====================================================================
   * Area Orang Tua
   * ===================================================================== */
  function openParents() {
    const counts = refreshHubStars();
    const list = $('progressList');
    list.innerHTML = '';
    const letterKeys = Object.keys(GAME.stars).filter((k) => traceKind(k) === 'letters');
    const numKeys = Object.keys(GAME.stars).filter((k) => traceKind(k) === 'numbers');
    const gbrKeys = Object.keys(GAME.stars).filter((k) => traceKind(k) === 'gambar');
    const codingLevel = store.get('jhc-coding-level', 0);
    const rows = [
      ['✏️ Huruf', `${new Set(letterKeys.map((k) => k.split(':')[1])).size} huruf dikuasai · ⭐ ${counts.letters}`],
      ['🔢 Angka', `${numKeys.length} dari ${GAME.NUMBERS.length} angka · ⭐ ${counts.numbers}`],
      ['🖍️ Gambar Pola', `${gbrKeys.length} dari ${GAME.PATTERNS.length} pola · ⭐ ${counts.gambar}`],
      ['➕ Berhitung', `⭐ ${counts.hitung} soal benar`],
      ['📖 Membaca', `⭐ ${counts.baca} kata dibaca`],
      ['🧸 Benda', `⭐ ${counts.benda} jawaban benar`],
      ['🗣️ English', `⭐ ${counts.english}`],
      ['🔴 Pola', `⭐ ${counts.pola} pola benar`],
      ['🎨 Mewarnai', `⭐ ${counts.warna} gambar selesai`],
      ['🐰 Coding', `Level ${Math.min(codingLevel + 1, LEVELS.length)} dari ${LEVELS.length} terbuka`]
    ];
    rows.forEach(([a, b]) => {
      const li = el('li');
      li.append(el('b', null, a), el('span', null, b));
      list.appendChild(li);
    });

    const sup = CFG.support || {};
    const links = (sup.links || []).filter((l) => l && l.url);
    $('supportBox').hidden = links.length === 0;
    $('supportTitle').textContent = sup.title || '';
    $('supportText').textContent = sup.text || '';
    const box = $('supportLinks');
    box.innerHTML = '';
    links.forEach((l) => {
      const a = el('a', 'support-link', l.label);
      a.href = l.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      box.appendChild(a);
    });
    $('appVersion').textContent = `v${CFG.version || ''}`;
    $('parents').hidden = false;
  }

  /* ---------- Pengaturan suara ---------- */
  function buildVoiceSettings() {
    const cur = AUDIO.getSettings();
    const sel = $('voiceSelect');
    sel.innerHTML = '';
    const voices = AUDIO.idVoices();
    const auto = el('option', null, 'Otomatis (terbaik yang tersedia)');
    auto.value = '';
    sel.appendChild(auto);
    voices.forEach((v) => {
      const o = el('option', null, v.name.replace(/^Microsoft |\s*-\s*Indonesian.*$/g, ''));
      o.value = v.voiceURI;
      sel.appendChild(o);
    });
    if (!voices.length) auto.textContent = 'Tidak ada suara Indonesia di perangkat ini';
    sel.value = cur.voiceURI || '';
    document.querySelectorAll('.chips[data-setting] button').forEach((b) => {
      const key = b.parentElement.dataset.setting;
      b.classList.toggle('active', cur[key] === b.dataset.val);
    });
  }
  $('voiceSelect').addEventListener('change', (e) => {
    AUDIO.setSettings({ voiceURI: e.target.value });
    AUDIO.testVoice();
  });
  document.querySelectorAll('.chips[data-setting] button').forEach((b) => {
    b.addEventListener('click', () => {
      AUDIO.setSettings({ [b.parentElement.dataset.setting]: b.dataset.val });
      buildVoiceSettings();
      AUDIO.testVoice();
    });
  });
  $('btnTestVoice').addEventListener('click', () => { AUDIO.unlock(); AUDIO.testVoice(); });

  NAV.makeHoldButton($('btnParents'), () => { openParents(); buildVoiceSettings(); });
  NAV.makeTapButton($('btnCloseParents'), () => { $('parents').hidden = true; });
  NAV.makeHoldButton($('btnResetProgress'), () => {
    ['jhc-stars', 'jhc-act-stars', 'jhc-coding-level'].forEach((k) => {
      try { localStorage.removeItem(k); } catch (e) { /* abaikan */ }
    });
    location.reload();
  });

  /* ---------- Sinkronkan ikon suara di semua layar ---------- */
  GAME.updateMuteBtn();

  /* ---------- PWA: mode offline (hanya di situs http/https biasa) ---------- */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => { /* mis. di dalam sandbox */ });
    });
  }

  window.JHC_HUB = HUB;
  window.JHC_ACT = { openActivity, VOCAB, LEVELS, parseLevel };
})();
