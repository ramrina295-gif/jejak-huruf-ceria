/* =========================================================================
 * Jejak Huruf Ceria — Audio (pelafalan + efek suara)
 * - Pelafalan memakai Web Speech API (suara Bahasa Indonesia bila tersedia).
 * - Efek suara dibuat langsung dengan Web Audio API (tanpa file eksternal).
 * ========================================================================= */
(function () {
  'use strict';

  const STORAGE_KEY = 'jhc-muted';
  let muted = localStorage.getItem(STORAGE_KEY) === '1';
  let ctx = null;
  let voice = null;

  /* ---------- Pengaturan suara (disimpan di perangkat) ----------
   * Orang tua bisa memilih suara, kecepatan, dan nada di Area Orang Tua. */
  const SETTINGS_KEY = 'jhc-voice-settings';
  const RATE = { pelan: 0.82, sedang: 0.95, cepat: 1.08 };
  const PITCH = { normal: 1.0, ceria: 1.12 };
  let settings = { voiceURI: '', rate: 'sedang', pitch: 'normal' };
  try { Object.assign(settings, JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}')); } catch (e) { /* abaikan */ }

  /* ---------- Pemilihan suara (Indonesia & Inggris) ----------
   * Suara "Natural"/"Online" (Edge) dan suara Google (Chrome) jauh lebih luwes
   * daripada suara bawaan sistem, jadi diberi nilai lebih tinggi. */
  let voiceEN = null;
  function voiceScore(v) {
    const n = v.name || '';
    let sc = 0;
    if (/natural/i.test(n)) sc += 50;
    if (/online|neural|enhanced|premium/i.test(n)) sc += 30;
    if (/google/i.test(n)) sc += 25;
    if (/gadis|ardi|damayanti/i.test(n)) sc += 10;
    if (!v.localService) sc += 5;
    return sc;
  }
  function best(list) {
    return list.slice().sort((a, b) => voiceScore(b) - voiceScore(a))[0] || null;
  }
  function idVoices() {
    if (!('speechSynthesis' in window)) return [];
    const all = window.speechSynthesis.getVoices();
    // Android lama menamai Bahasa Indonesia "in-ID"/"in_ID" (kode bahasa versi lama)
    const id = all.filter((v) => /^(id|in)([-_]|$)/i.test(v.lang) || /indonesia/i.test(v.name));
    return id.length ? id : all.filter((v) => /^ms/i.test(v.lang)); // Melayu sebagai cadangan
  }
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    const ids = idVoices();
    voice = (settings.voiceURI && ids.find((v) => v.voiceURI === settings.voiceURI)) || best(ids);
    const en = voices.filter((v) => /^en(-|_)?US/i.test(v.lang));
    voiceEN = best(en.length ? en : voices.filter((v) => /^en/i.test(v.lang)));
  }
  if ('speechSynthesis' in window) {
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }

  function getSettings() {
    return { ...settings, voiceName: voice ? voice.name : '' };
  }
  function setSettings(patch) {
    Object.assign(settings, patch);
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) { /* abaikan */ }
    pickVoice();
  }

  /** Dipanggil pada sentuhan pertama (wajib di iOS/Android agar audio boleh berbunyi). */
  function unlock() {
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
    } catch (e) { /* tidak didukung */ }
    if ('speechSynthesis' in window) {
      // "Pemanasan" mesin suara dengan ucapan kosong
      const u = new SpeechSynthesisUtterance('');
      u.volume = 0;
      window.speechSynthesis.speak(u);
    }
  }

  function makeUtterance(text, lang) {
    // Beberapa browser (Safari/iOS, sebagian Android) memuat daftar suara terlambat
    // tanpa memanggil onvoiceschanged → tanpa ini kalimat Indonesia bisa dibacakan
    // oleh suara bawaan berbahasa Inggris (terdengar "berlogat Inggris").
    if (!voice || (lang === 'en' && !voiceEN)) pickVoice();
    const u = new SpeechSynthesisUtterance(text);
    const v = lang === 'en' ? voiceEN : voice;
    u.lang = v ? v.lang : (lang === 'en' ? 'en-US' : 'id-ID');
    if (v) u.voice = v;
    const r = RATE[settings.rate] || RATE.sedang;
    u.rate = lang === 'en' ? r * 0.92 : r;
    u.pitch = PITCH[settings.pitch] || 1;
    return u;
  }

  /** Pecah per kalimat: jeda antarkalimat jadi lebih alami, dan suara Google
   *  di Chrome tidak terpotong di tengah kalimat panjang. */
  function sentences(text) {
    return String(text).match(/[^.!?]+[.!?]*/g)?.map((t) => t.trim()).filter(Boolean) || [text];
  }

  /** Ucapkan satu kalimat. lang: 'id' (bawaan) atau 'en'. */
  function speak(text, lang = 'id') {
    speakSeq([{ text, lang }]);
  }

  /** Ucapkan beberapa kalimat berurutan, mis. [{text:'Apple', lang:'en'}, {text:'apel'}]. */
  function speakSeq(parts) {
    if (muted || !('speechSynthesis' in window)) return;
    stopVoice();
    afterPraise(() => parts.forEach((p) => sentences(p.text).forEach((t) => {
      if (t.trim()) window.speechSynthesis.speak(makeUtterance(t, p.lang || 'id'));
    })));
  }

  /* ---------- Rekaman pujian (mis. "Kamu berhasil, good job!") ----------
   * Daftar file ada di js/config.js → praise. Diputar setiap kali anak berhasil,
   * lalu kalimat berikutnya diucapkan setelah rekaman selesai. */
  let praiseAudio = null;
  let praisePending = null;  // timer saat menunggu fanfare selesai
  let praiseQueue = [];
  function praiseFiles(key = 'praise') {
    const c = window.JHC_CONFIG || {};
    return Array.isArray(c[key]) ? c[key].filter(Boolean) : [];
  }
  function flushPraise() {
    praiseAudio = null;
    const q = praiseQueue;
    praiseQueue = [];
    q.forEach((fn) => fn());
  }
  /** Dipanggil oleh success(): putar rekaman pujian setelah fanfare. */
  const missingPraise = new Set(); // file pujian yang belum ada (dilewati)
  /** key 'praise' = pujian saat berhasil, 'encourage' = penyemangat saat salah. */
  function queuePraise(key = 'praise', delay = 450) {
    if (muted || !praiseFiles(key).length) return;
    stopPraise();
    praisePending = setTimeout(() => {
      praisePending = null;
      playOnePraise(praiseFiles(key).length, key);
    }, delay);
  }
  function playOnePraise(triesLeft, key = 'praise') {
    const files = praiseFiles(key).filter((f) => !missingPraise.has(f));
    if (!files.length || triesLeft <= 0) { flushPraise(); return; }
    const file = files[Math.floor(Math.random() * files.length)];
    const a = new Audio(file);
    praiseAudio = a;
    let done = false;
    const finish = () => { if (!done && praiseAudio === a) { done = true; flushPraise(); } };
    const missing = () => {
      if (done || praiseAudio !== a) return;
      done = true;
      missingPraise.add(file);
      playOnePraise(triesLeft - 1, key); // coba file lain
    };
    a.onended = finish;
    a.onerror = missing;
    setTimeout(finish, 8000); // pengaman bila rekaman macet
    const pr = a.play();
    if (pr && pr.catch) pr.catch((e) => (e && e.name === 'NotAllowedError' ? finish() : missing()));
  }
  /** Jalankan fn setelah rekaman pujian selesai (atau langsung bila tidak ada). */
  function afterPraise(fn) {
    if (praisePending || praiseAudio) praiseQueue.push(fn);
    else fn();
  }
  function stopPraise() {
    praiseQueue = [];
    if (praisePending) { clearTimeout(praisePending); praisePending = null; }
    if (praiseAudio) { const a = praiseAudio; praiseAudio = null; a.onended = a.onerror = null; a.pause(); }
  }

  /* ---------- Rekaman suara sendiri (opsional, paling alami) ----------
   * Aktifkan di js/config.js (recordings.enabled = true) lalu taruh file MP3 di
   * folder audio/, mis. audio/huruf-a-besar.mp3 atau audio/angka-37.mp3.
   * File yang belum ada otomatis diganti suara komputer. */
  let clipAudio = null;
  let seqToken = 0;                 // naik setiap ucapan baru → urutan lama berhenti
  const missingClips = new Set();   // rekaman yang belum ada (langsung pakai suara komputer)
  function recCfg() { return (window.JHC_CONFIG && window.JHC_CONFIG.recordings) || {}; }
  function hasClip(id) { return !!(id && recCfg().enabled && !missingClips.has(id)); }

  function speakClip(id, text) {
    speakClipSeq([{ clip: id, text }]);
  }

  /**
   * Ucapkan beberapa bagian berurutan; tiap bagian memakai rekaman bila ada,
   * kalau tidak memakai suara komputer. Contoh "bo. la. bola!":
   *   [{clip:'suku-bo', text:'bo.'}, {clip:'suku-la', text:'la.'}, {clip:'kata-bola', text:'bola!'}]
   */
  function speakClipSeq(items, opts = {}) {
    if (muted) return;
    const gap = opts.gap == null ? 120 : opts.gap;
    if (!items.some((it) => hasClip(it.clip) || it.alt)) { speakSeq(items); return; } // semuanya suara komputer
    stopVoice();
    const token = seqToken;
    const run = (i) => {
      if (token !== seqToken || muted || i >= items.length) return;
      const it = items[i];
      const next = () => { if (token === seqToken) run(i + 1); };
      // it.alt = cadangan rekaman lain bila file ini belum ada (mis. potongan angka)
      const fallback = it.alt ? () => speakClipSeq(it.alt, opts) : () => sayOne(it, token, next);
      if (hasClip(it.clip)) playClipNow(it, token, () => setTimeout(next, gap), fallback);
      else if (it.alt) fallback();
      else sayOne(it, token, next);
    };
    afterPraise(() => run(0));
  }

  function playClipNow(it, token, onDone, onMissing) {
    let settled = false;
    const done = (fn) => () => { if (!settled && token === seqToken) { settled = true; fn(); } };
    const missing = () => { missingClips.add(it.clip); onMissing(); };
    const a = new Audio((recCfg().folder || 'audio/') + it.clip + '.mp3');
    clipAudio = a;
    a.onended = done(onDone);
    a.onerror = done(missing);
    const pr = a.play();
    if (pr && pr.catch) pr.catch(done((e) => missing(e)));
  }

  /** Satu bagian dengan suara komputer; lanjut setelah selesai diucapkan. */
  function sayOne(it, token, next) {
    if (!('speechSynthesis' in window) || !String(it.text || '').trim()) { next(); return; }
    const list = sentences(it.text).filter((t) => t.trim());
    let fired = false;
    const go = () => { if (!fired) { fired = true; next(); } };
    list.forEach((t, i) => {
      const u = makeUtterance(t, it.lang || 'id');
      if (i === list.length - 1) { u.onend = go; u.onerror = go; }
      window.speechSynthesis.speak(u);
    });
    // pengaman: beberapa browser tidak selalu memanggil onend
    setTimeout(go, 1200 + String(it.text).length * 110);
  }

  /** Hentikan ucapan & rekaman kata (rekaman pujian dibiarkan selesai). */
  function stopVoice() {
    seqToken++;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (clipAudio) { clipAudio.onerror = null; clipAudio.pause(); clipAudio = null; }
  }
  /** Hentikan semua suara (dipakai saat pindah layar atau mute). */
  function stopSpeech() {
    stopVoice();
    stopPraise();
  }

  /* ---------- Kalimat pelafalan per mode ---------- */

  /**
   * Huruf besar : "Huruf A besar. A untuk Apel."
   * Huruf kecil : "Huruf a kecil. a untuk apel."
   * Gabungan    : "Huruf A besar, dan a kecil. A untuk Apel."
   * Huruf tunggal ditulis dengan tanda kutip agar mesin suara membacanya
   * sebagai nama huruf, bukan sebagai kata.
   */
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const INTRO = ['Ini huruf', 'Yuk, tulis huruf', 'Sekarang, huruf'];

  function letterPhrase(letter, mode) {
    const up = letter.key.toUpperCase();
    const lo = letter.key.toLowerCase();
    const word = letter.word;
    const intro = pick(INTRO);
    if (mode === 'lower') {
      return `${intro} ${lo} kecil. ${lo}, untuk ${word.toLowerCase()}!`;
    }
    if (mode === 'pair') {
      return `${intro} ${up} besar, dan ${lo} kecil. ${up}, untuk ${word}!`;
    }
    return `${intro} ${up} besar. ${up}, untuk ${word}!`;
  }

  const MODE_CLIP = { upper: 'besar', lower: 'kecil', pair: 'gabungan' };
  function speakLetter(letter, mode) {
    speakClip(`huruf-${letter.key.toLowerCase()}-${MODE_CLIP[mode] || 'besar'}`, letterPhrase(letter, mode));
  }

  /** Angka: "Angka tiga. Ada tiga balon." / "Angka tiga puluh tujuh. Tiga puluh, ditambah tujuh." */
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function numberPhrase(num) {
    const n = num.count;
    if (n === 0) return `Angka nol. Nol artinya kosong, seperti ${num.thing}.`;
    if (!num.placeValue) return `Angka ${num.name}. Ada ${num.name} ${num.thing}.`;
    const names = (window.JHC_LETTERS && window.JHC_LETTERS.nameID) || String;
    const tens = Math.floor(n / 10), ones = n % 10;
    if (n === 100) return 'Angka seratus! Seratus itu sepuluh kelompok sepuluh.';
    if (ones === 0) return `Angka ${num.name}. Ada ${names(tens)} kelompok sepuluh.`;
    return `Angka ${num.name}. ${cap(names(tens * 10))}, ditambah ${names(ones)}.`;
  }
  /**
   * Potongan rekaman angka (hemat): cukup 15 file untuk semua angka 0–100,
   * mis. 37 = "tiga" + "puluh" + "tujuh". Aktifkan dengan
   * recordings.numberParts = true di js/config.js setelah semua file ada.
   */
  const UNIT_CLIP = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan'];
  function numberParts(n) {
    const c = (w) => ({ clip: `n-${w}`, text: w });
    if (n < 10) return [c(UNIT_CLIP[n])];
    if (n === 10) return [c('sepuluh')];
    if (n === 11) return [c('sebelas')];
    if (n < 20) return [c(UNIT_CLIP[n - 10]), c('belas')];
    if (n === 100) return [c('seratus')];
    const t = Math.floor(n / 10), u = n % 10;
    return [c(UNIT_CLIP[t]), c('puluh')].concat(u ? [c(UNIT_CLIP[u])] : []);
  }
  function speakNumber(num) {
    const full = `angka-${num.key}`;
    if (recCfg().numberParts) {
      // rekaman utuh angka-37.mp3 bila ada; kalau tidak: "Angka" + potongan angka
      const parts = [{ clip: 'n-angka', text: 'Angka' }].concat(numberParts(num.count));
      speakClipSeq([{ clip: full, text: numberPhrase(num), alt: parts }], { gap: 40 });
      return;
    }
    speakClip(full, numberPhrase(num));
  }
  /** Ucapkan angka saja (dipakai kegiatan Berhitung). */
  function sayNumberSeq(n) {
    return recCfg().numberParts ? numberParts(n) : [{ text: (window.JHC_LETTERS.nameID)(n) }];
  }

  const PRAISE = ['Hebat!', 'Pintar sekali!', 'Keren!', 'Bagus sekali!', 'Luar biasa!', 'Wah, rapi sekali!', 'Hore, berhasil!'];
  function randomPraise() {
    // rekaman pujian sudah diputar → jangan dobel
    if (!muted && praiseFiles().some((f) => !missingPraise.has(f))) return '';
    return PRAISE[Math.floor(Math.random() * PRAISE.length)];
  }

  function speakPraise(letter, mode) {
    const p = randomPraise();
    if (mode === 'number') {
      if (recCfg().numberParts && !p) {
        // setelah rekaman pujian: ulangi angkanya dengan suara rekaman
        speakClipSeq([{ clip: 'n-angka', text: 'Angka' }].concat(numberParts(letter.count)), { gap: 40 });
        return;
      }
      speak(`${p} Kamu sudah menulis angka ${letter.name}.`);
      return;
    }
    if (mode === 'pattern') {
      // rekaman gbr-<key>-ok ("Kamu sudah menggambar …!"), suara komputer bila belum ada
      speakClipSeq([{ clip: `gbr-${letter.key}-ok`, text: `${p} Kamu sudah menggambar ${letter.name}.` }]);
      return;
    }
    const ch = mode === 'lower' ? letter.key.toLowerCase() : letter.key.toUpperCase();
    const extra = mode === 'pair'
      ? `Kamu sudah menulis ${letter.key.toUpperCase()} besar dan ${letter.key.toLowerCase()} kecil.`
      : `Kamu sudah menulis huruf ${ch}.`;
    // rekaman huruf-<x>-ok / huruf-<x>-ok-gabungan, suara komputer bila belum ada
    const clip = `huruf-${letter.key.toLowerCase()}-ok${mode === 'pair' ? '-gabungan' : ''}`;
    speakClipSeq([{ clip, text: `${p} ${extra}` }]);
  }

  /* ---------- Efek suara sintetis ---------- */
  function tone(freq, start, dur, type = 'sine', gain = 0.18) {
    if (muted || !ctx) return;
    const t0 = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  /** Bunyi kecil tiap satu goresan selesai (nada naik sesuai urutan). */
  function chime(step = 0) {
    const base = [523, 587, 659, 784, 880, 988][step % 6];
    tone(base, 0, 0.25, 'triangle');
    tone(base * 2, 0.05, 0.2, 'sine', 0.06);
  }

  /** Fanfare saat satu huruf selesai. */
  function success() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.35, 'triangle', 0.2));
    queuePraise(); // rekaman pujian (bila ada) setelah fanfare
  }

  /** Bunyi lembut "salah" (tidak menakutkan). */
  let lastEncourage = 0;
  function oops() {
    tone(330, 0, 0.15, 'sine', 0.12);
    tone(262, 0.12, 0.2, 'sine', 0.1);
    // rekaman penyemangat ("Tidak apa-apa, kamu bisa…"), paling sering sekali tiap 15 detik
    // agar tidak berulang-ulang saat anak mencoba beberapa kali
    const now = Date.now();
    if (now - lastEncourage > 15000 && praiseFiles('encourage').some((f) => !missingPraise.has(f))) {
      lastEncourage = now;
      queuePraise('encourage', 300);
    }
  }

  /** Langkah kecil (untuk animasi coding). */
  function step() {
    tone(784, 0, 0.07, 'square', 0.04);
  }

  /** Bunyi lembut "pop" untuk tombol. */
  function pop() {
    tone(660, 0, 0.08, 'sine', 0.12);
  }

  /** Bunyi saat tombol tahan berhasil aktif. */
  function confirm() {
    tone(440, 0, 0.1, 'sine', 0.12);
    tone(660, 0.08, 0.14, 'sine', 0.12);
  }

  function setMuted(v) {
    muted = !!v;
    localStorage.setItem(STORAGE_KEY, muted ? '1' : '0');
    if (muted) stopSpeech();
  }

  /** Contoh kalimat untuk tombol "Coba Suara" di Area Orang Tua. */
  function testVoice() {
    speak('Halo! Ayo kita belajar menulis huruf dan angka. Kamu pasti bisa!');
  }

  window.JHC_AUDIO = {
    unlock,
    idVoices,
    getSettings,
    setSettings,
    testVoice,
    speakClip,
    speakClipSeq,
    speak,
    speakSeq,
    stopSpeech,
    numberPhrase,
    speakNumber,
    numberParts,
    sayNumberSeq,
    randomPraise,
    oops,
    step,
    letterPhrase,
    speakLetter,
    speakPraise,
    chime,
    success,
    pop,
    confirm,
    setMuted,
    isMuted: () => muted
  };
})();
