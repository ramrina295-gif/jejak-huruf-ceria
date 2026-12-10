/* =========================================================================
 * Jejak Huruf Ceria — Data huruf & jalur stroke
 * -------------------------------------------------------------------------
 * Sistem koordinat setiap glyph (huruf) memakai "kotak buku tulis":
 *
 *   x : 0 .. 100  (lebar satu huruf)
 *   y : GUIDE.top      = 10   garis atas  (puncak huruf besar & tangkai tinggi)
 *       GUIDE.mid      = 45   garis tengah putus-putus (tinggi badan huruf kecil / x-height)
 *       GUIDE.base     = 80   garis dasar (semua huruf berdiri di sini)
 *       GUIDE.desc     = 100  garis ekor (untuk g, j, p, q, y)
 *
 * Huruf besar  : dari garis atas (10) sampai garis dasar (80).
 * Huruf kecil  : badan di antara garis tengah (45) dan garis dasar (80);
 *                tangkai tinggi (b, d, k) naik ke garis atas (10);
 *                t sedikit lebih pendek (≈20);
 *                ekor (g, p, q, y) turun ke garis ekor (100).
 *
 * Setiap stroke = array titik [x, y] berurutan sesuai arah menulis.
 * Stroke dengan satu titik saja = "titik" (mis. titik pada huruf i).
 *
 * MENAMBAH HURUF BARU: cukup tambahkan satu objek ke LETTERS dengan
 *   { key, upper: { strokes }, lower: { strokes }, word, emoji }.
 * Contoh huruf berekor: lihat huruf g, j, p, q, y.
 * ========================================================================= */
(function () {
  'use strict';

  const GUIDE = { top: 10, mid: 45, base: 80, desc: 100 };

  /* ---------- Helper pembuat jalur ---------- */

  /** Garis lurus dari (x1,y1) ke (x2,y2). */
  function line(x1, y1, x2, y2) {
    return [[x1, y1], [x2, y2]];
  }

  /**
   * Busur elips. Sudut dalam derajat, 0° = kanan, 90° = bawah (sumbu y kanvas ke bawah).
   * Sudut bertambah  = searah jarum jam.
   * Sudut berkurang  = berlawanan jarum jam.
   */
  function arc(cx, cy, rx, ry, fromDeg, toDeg) {
    const pts = [];
    const steps = Math.max(8, Math.ceil(Math.abs(toDeg - fromDeg) / 6));
    for (let i = 0; i <= steps; i++) {
      const a = ((fromDeg + (toDeg - fromDeg) * (i / steps)) * Math.PI) / 180;
      pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return pts;
  }

  /** Gabungkan beberapa potongan menjadi satu stroke (titik sambungan ganda dibuang). */
  function path(...parts) {
    const out = [];
    parts.forEach((p) => {
      p.forEach((pt) => {
        const last = out[out.length - 1];
        if (!last || Math.hypot(last[0] - pt[0], last[1] - pt[1]) > 0.01) out.push(pt);
      });
    });
    return out;
  }

  /** Stroke berupa titik (tinggal disentuh). */
  function dot(x, y) {
    return [[x, y]];
  }

  /* ---------- Data huruf ---------- */
  const LETTERS = [
    {
      key: 'a',
      word: 'Apel', emoji: '🍎',
      upper: {
        strokes: [
          line(50, 10, 20, 80),
          line(50, 10, 80, 80),
          line(32, 52, 68, 52)
        ]
      },
      lower: {
        strokes: [
          // badan bulat: mulai kanan-atas, berputar berlawanan jarum jam
          arc(48, 62.5, 16, 17.5, -15, -360),
          // garis tegak kanan
          line(64, 45, 64, 80)
        ]
      }
    },
    {
      key: 'b',
      word: 'Bola', emoji: '⚽',
      upper: {
        strokes: [
          line(28, 10, 28, 80),
          path(line(28, 10, 52, 10), arc(52, 27, 17, 17, -90, 90), line(52, 44, 28, 44),
               line(28, 44, 55, 44), arc(55, 62, 18, 18, -90, 90), line(55, 80, 28, 80))
        ]
      },
      lower: {
        strokes: [
          line(32, 10, 32, 80),                      // tangkai tinggi sampai garis atas
          arc(49, 62.5, 17, 17.5, 180, 540)          // perut bulat searah jarum jam
        ]
      }
    },
    {
      key: 'c',
      word: 'Cicak', emoji: '🦎',
      upper: {
        strokes: [arc(53, 45, 30, 35, -45, -315)]
      },
      lower: {
        strokes: [arc(50, 62.5, 17, 17.5, -40, -320)]
      }
    },
    {
      key: 'd',
      word: 'Domba', emoji: '🐑',
      upper: {
        strokes: [
          line(26, 10, 26, 80),
          path(line(26, 10, 42, 10), arc(42, 45, 34, 35, -90, 90), line(42, 80, 26, 80))
        ]
      },
      lower: {
        strokes: [
          arc(51, 62.5, 17, 17.5, 0, -360),          // perut bulat dulu
          line(68, 10, 68, 80)                       // lalu tangkai tinggi
        ]
      }
    },
    {
      key: 'e',
      word: 'Ember', emoji: '🪣',
      upper: {
        strokes: [
          line(30, 10, 30, 80),
          line(30, 10, 72, 10),
          line(30, 45, 66, 45),
          line(30, 80, 72, 80)
        ]
      },
      lower: {
        strokes: [
          path(line(33, 62.5, 67, 62.5), arc(50, 62.5, 17, 17.5, 0, -315))
        ]
      }
    },
    {
      key: 'i',
      word: 'Ikan', emoji: '🐟',
      upper: {
        strokes: [
          line(50, 10, 50, 80),
          line(32, 10, 68, 10),
          line(32, 80, 68, 80)
        ]
      },
      lower: {
        strokes: [
          line(50, 45, 50, 80),
          dot(50, 30)
        ]
      }
    },
    {
      key: 'k',
      word: 'Kucing', emoji: '🐱',
      upper: {
        strokes: [
          line(28, 10, 28, 80),
          line(72, 10, 28, 50),
          line(42, 38, 74, 80)
        ]
      },
      lower: {
        strokes: [
          line(34, 10, 34, 80),                      // tangkai tinggi
          line(66, 45, 34, 66),
          line(45, 59, 68, 80)
        ]
      }
    },
    {
      key: 'm',
      word: 'Mobil', emoji: '🚗',
      upper: {
        strokes: [
          line(18, 10, 18, 80),
          path(line(18, 10, 50, 58), line(50, 58, 82, 10), line(82, 10, 82, 80))
        ]
      },
      lower: {
        strokes: [
          line(24, 45, 24, 80),
          path(arc(37, 58, 13, 12, 180, 360), line(50, 58, 50, 80)),
          path(arc(63, 58, 13, 12, 180, 360), line(76, 58, 76, 80))
        ]
      }
    },
    {
      key: 'r',
      word: 'Rumah', emoji: '🏠',
      upper: {
        strokes: [
          line(28, 10, 28, 80),
          path(line(28, 10, 54, 10), arc(54, 28, 18, 18, -90, 90), line(54, 46, 28, 46)),
          line(46, 46, 74, 80)
        ]
      },
      lower: {
        strokes: [
          line(38, 45, 38, 80),
          arc(54, 60, 16, 13, 180, 310)
        ]
      }
    },
    {
      key: 's',
      word: 'Sapi', emoji: '🐄',
      upper: {
        strokes: [
          path(arc(50, 27.5, 22, 17.5, -20, -270), arc(50, 62.5, 24, 17.5, -90, 160))
        ]
      },
      lower: {
        strokes: [
          path(arc(50, 53.5, 13, 8.5, -20, -270), arc(50, 71, 14, 9, -90, 160))
        ]
      }
    },
    {
      key: 't',
      word: 'Topi', emoji: '👒',
      upper: {
        strokes: [
          line(20, 10, 80, 10),
          line(50, 10, 50, 80)
        ]
      },
      lower: {
        strokes: [
          // t kecil sedikit lebih pendek dari tangkai tinggi (berhenti di ±20)
          path(line(46, 20, 46, 70), arc(56, 70, 10, 10, 180, 90), line(56, 80, 64, 78)),
          line(34, 45, 60, 45)
        ]
      }
    },
    {
      key: 'u',
      word: 'Ulat', emoji: '🐛',
      upper: {
        strokes: [
          path(line(25, 10, 25, 55), arc(50, 55, 25, 25, 180, 0), line(75, 55, 75, 10))
        ]
      },
      lower: {
        strokes: [
          path(line(33, 45, 33, 64), arc(49, 64, 16, 16, 180, 0), line(65, 64, 65, 45)),
          line(65, 45, 65, 80)
        ]
      }
        },

    /* ---------- Huruf tambahan (melengkapi A–Z) ---------- */
    {
      key: 'f',
      word: 'Foto', emoji: '📷',
      upper: { strokes: [line(30, 10, 30, 80), line(30, 10, 72, 10), line(30, 45, 64, 45)] },
      lower: {
        strokes: [
          // kait di atas, lalu turun lurus ke garis dasar
          path(arc(57, 24, 13, 13, -20, -180), line(44, 24, 44, 80)),
          line(32, 45, 60, 45)
        ]
      }
    },
    {
      key: 'g',
      word: 'Gajah', emoji: '🐘',
      upper: { strokes: [path(arc(52, 45, 30, 35, -45, -360), line(82, 45, 58, 45))] },
      lower: {
        strokes: [
          arc(48, 62.5, 16, 17.5, -15, -360),
          // ekor turun melewati garis dasar sampai garis ekor (100)
          path(line(64, 45, 64, 90), arc(50, 90, 14, 10, 0, 160))
        ]
      }
    },
    {
      key: 'h',
      word: 'Harimau', emoji: '🐯',
      upper: { strokes: [line(26, 10, 26, 80), line(74, 10, 74, 80), line(26, 45, 74, 45)] },
      lower: {
        strokes: [
          line(32, 10, 32, 80),                                   // tangkai tinggi
          path(arc(48, 60, 16, 15, 180, 360), line(64, 60, 64, 80))
        ]
      }
    },
    {
      key: 'j',
      word: 'Jeruk', emoji: '🍊',
      upper: { strokes: [path(line(64, 10, 64, 60), arc(45, 60, 19, 20, 0, 165))] },
      lower: {
        strokes: [
          path(line(58, 45, 58, 90), arc(44, 90, 14, 10, 0, 160)), // berekor
          dot(58, 30)
        ]
      }
    },
    {
      key: 'l',
      word: 'Lampu', emoji: '💡',
      upper: { strokes: [path(line(30, 10, 30, 80), line(30, 80, 72, 80))] },
      lower: { strokes: [line(50, 10, 50, 80)] }
    },
    {
      key: 'n',
      word: 'Nanas', emoji: '🍍',
      upper: { strokes: [line(24, 10, 24, 80), path(line(24, 10, 76, 80), line(76, 80, 76, 10))] },
      lower: {
        strokes: [
          line(34, 45, 34, 80),
          path(arc(50, 60, 16, 15, 180, 360), line(66, 60, 66, 80))
        ]
      }
    },
    {
      key: 'o',
      word: 'Onta', emoji: '🐪',
      upper: { strokes: [arc(50, 45, 30, 35, -90, -450)] },
      lower: { strokes: [arc(50, 62.5, 17, 17.5, -90, -450)] }
    },
    {
      key: 'p',
      word: 'Pisang', emoji: '🍌',
      upper: {
        strokes: [
          line(28, 10, 28, 80),
          path(line(28, 10, 54, 10), arc(54, 28, 18, 18, -90, 90), line(54, 46, 28, 46))
        ]
      },
      lower: {
        strokes: [
          line(34, 45, 34, 100),                     // tangkai turun ke garis ekor
          arc(51, 62.5, 17, 17.5, 180, 540)
        ]
      }
    },
    {
      key: 'q',
      word: 'Quran', emoji: '📖',
      upper: { strokes: [arc(50, 45, 30, 35, -90, -450), line(58, 62, 80, 80)] },
      lower: {
        strokes: [
          arc(49, 62.5, 17, 17.5, 0, -360),
          line(66, 45, 66, 100)                      // tangkai turun ke garis ekor
        ]
      }
    },
    {
      key: 'v',
      word: 'Vas', emoji: '🏺',
      upper: { strokes: [path(line(22, 10, 50, 80), line(50, 80, 78, 10))] },
      lower: { strokes: [path(line(30, 45, 50, 80), line(50, 80, 70, 45))] }
    },
    {
      key: 'w',
      word: 'Wortel', emoji: '🥕',
      upper: {
        strokes: [path(line(14, 10, 30, 80), line(30, 80, 50, 30), line(50, 30, 70, 80), line(70, 80, 86, 10))]
      },
      lower: {
        strokes: [path(line(20, 45, 33, 80), line(33, 80, 50, 54), line(50, 54, 67, 80), line(67, 80, 80, 45))]
      }
    },
    {
      key: 'x',
      word: 'Xilofon', emoji: '🎶',
      upper: { strokes: [line(24, 10, 76, 80), line(76, 10, 24, 80)] },
      lower: { strokes: [line(32, 45, 68, 80), line(68, 45, 32, 80)] }
    },
    {
      key: 'y',
      word: 'Yoyo', emoji: '🪀',
      upper: { strokes: [line(24, 10, 50, 45), path(line(76, 10, 50, 45), line(50, 45, 50, 80))] },
      lower: { strokes: [line(32, 45, 51, 80), line(70, 45, 40, 100)] }   // ekor sampai garis ekor
    },
    {
      key: 'z',
      word: 'Zebra', emoji: '🦓',
      upper: { strokes: [path(line(24, 10, 76, 10), line(76, 10, 24, 80), line(24, 80, 76, 80))] },
      lower: { strokes: [path(line(32, 45, 68, 45), line(68, 45, 32, 80), line(32, 80, 68, 80))] }
    }
  ];
  LETTERS.sort((a, b) => a.key.localeCompare(b.key)); // urut A–Z

  /* ---------- Data angka (0–100) ----------
   * Memakai sistem koordinat yang sama: angka setinggi huruf besar (10 → 80).
   * NUMBERS menyusun angka yang ditelusuri; angka 10 = glyph "1" + "0". */
  const DIGITS = {
    '0': [arc(50, 45, 24, 35, -90, -450)],
    '1': [path(line(36, 24, 52, 10), line(52, 10, 52, 80))],
    '2': [path(arc(50, 30, 22, 20, 200, 400), line(66.9, 42.9, 26, 80), line(26, 80, 76, 80))],
    '3': [path(arc(48, 28, 20, 18, -160, 90), arc(48, 63, 22, 17, -90, 160))],
    '4': [path(line(60, 10, 22, 58), line(22, 58, 78, 58)), line(60, 10, 60, 80)],
    '5': [path(line(34, 10, 32, 42), arc(48, 58, 22, 22, -135, 150)), line(34, 10, 70, 10)],
    '6': [path(arc(60, 45, 30, 35, -110, -180), line(30, 45, 30, 62), arc(50, 62, 20, 18, 180, -180))],
    '7': [path(line(24, 10, 76, 10), line(76, 10, 42, 80))],
    '8': [path(arc(50, 27.5, 18, 17.5, -90, -270), arc(50, 62.5, 21, 17.5, -90, 270), arc(50, 27.5, 18, 17.5, 90, -90))],
    '9': [path(arc(50, 30, 20, 20, 0, -360), line(70, 30, 70, 80))]
  };

  const NUMBERS = [
    { key: '0', glyphs: ['0'], name: 'nol', en: 'zero', emoji: '🍽️', count: 0, thing: 'piring kosong' },
    { key: '1', glyphs: ['1'], name: 'satu', en: 'one', emoji: '🍎', count: 1, thing: 'apel' },
    { key: '2', glyphs: ['2'], name: 'dua', en: 'two', emoji: '🐤', count: 2, thing: 'anak ayam' },
    { key: '3', glyphs: ['3'], name: 'tiga', en: 'three', emoji: '🎈', count: 3, thing: 'balon' },
    { key: '4', glyphs: ['4'], name: 'empat', en: 'four', emoji: '🚗', count: 4, thing: 'mobil' },
    { key: '5', glyphs: ['5'], name: 'lima', en: 'five', emoji: '⭐', count: 5, thing: 'bintang' },
    { key: '6', glyphs: ['6'], name: 'enam', en: 'six', emoji: '🐟', count: 6, thing: 'ikan' },
    { key: '7', glyphs: ['7'], name: 'tujuh', en: 'seven', emoji: '🌸', count: 7, thing: 'bunga' },
    { key: '8', glyphs: ['8'], name: 'delapan', en: 'eight', emoji: '🍓', count: 8, thing: 'stroberi' },
    { key: '9', glyphs: ['9'], name: 'sembilan', en: 'nine', emoji: '🦋', count: 9, thing: 'kupu-kupu' },
    { key: '10', glyphs: ['1', '0'], name: 'sepuluh', en: 'ten', emoji: '🍪', count: 10, thing: 'kue' }
  ];

  /* ---------- Angka 11–100 (dibuat otomatis) ----------
   * Tampilannya memakai "nilai tempat": tiap puluhan = satu batang berisi 10,
   * satuan = emoji satu per satu (mis. 37 = 3 batang + 7 emoji). */
  const ID_UNIT = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan'];
  const EN_UNIT = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  /** Nama angka dalam Bahasa Indonesia (0–100). */
  function nameID(n) {
    if (n < 10) return ID_UNIT[n];
    if (n === 10) return 'sepuluh';
    if (n === 11) return 'sebelas';
    if (n < 20) return `${ID_UNIT[n - 10]} belas`;
    if (n === 100) return 'seratus';
    const t = Math.floor(n / 10), u = n % 10;
    return `${ID_UNIT[t]} puluh` + (u ? ` ${ID_UNIT[u]}` : '');
  }
  /** Nama angka dalam Bahasa Inggris (0–100). */
  function nameEN(n) {
    if (n < 20) return EN_UNIT[n];
    if (n === 100) return 'one hundred';
    const t = Math.floor(n / 10), u = n % 10;
    return EN_TENS[t] + (u ? `-${EN_UNIT[u]}` : '');
  }

  // Emoji bergantian per kelompok puluhan agar tiap rentang terasa berbeda
  const TENS_THEME = [
    null,
    { emoji: '🍊', thing: 'jeruk' },      // 11–19
    { emoji: '🐞', thing: 'kepik' },      // 20–29
    { emoji: '🍬', thing: 'permen' },     // 30–39
    { emoji: '🐠', thing: 'ikan' },       // 40–49
    { emoji: '🌼', thing: 'bunga' },      // 50–59
    { emoji: '🧁', thing: 'kue' },        // 60–69
    { emoji: '🐥', thing: 'anak ayam' },  // 70–79
    { emoji: '🍇', thing: 'anggur' },     // 80–89
    { emoji: '⭐', thing: 'bintang' },     // 90–99
    { emoji: '🎈', thing: 'balon' }       // 100
  ];
  for (let n = 11; n <= 100; n++) {
    const theme = TENS_THEME[Math.floor(n / 10)];
    NUMBERS.push({
      key: String(n),
      glyphs: String(n).split(''),
      name: nameID(n),
      en: nameEN(n),
      emoji: theme.emoji,
      count: n,
      thing: theme.thing,
      placeValue: true
    });
  }

  function numberGlyphs(num) {
    return num.glyphs.map((d, i) => ({ kind: 'digit', offsetX: i * 100, strokes: DIGITS[d] }));
  }

  /* ---------- Utilitas ---------- */

  /** Hitung batas vertikal glyph untuk mendeteksi apakah butuh garis ekor. */
  function glyphHasDescender(glyph) {
    return glyph.strokes.some((s) => s.some((p) => p[1] > GUIDE.base + 2));
  }

  /** Bentuk tampilan karakter (A / a / Aa) untuk tiap mode. */
  function displayChar(letter, mode) {
    const up = letter.key.toUpperCase();
    const lo = letter.key.toLowerCase();
    if (mode === 'lower') return lo;
    if (mode === 'pair') return up + lo;
    return up;
  }

  /** Huruf yang tersedia untuk sebuah mode (mendukung data yang hanya punya salah satu bentuk). */
  function lettersForMode(mode) {
    return LETTERS.filter((l) => {
      if (mode === 'upper') return !!l.upper;
      if (mode === 'lower') return !!l.lower;
      return !!(l.upper && l.lower);
    });
  }

  /**
   * Daftar glyph yang ditelusuri untuk mode tertentu.
   * Setiap glyph punya offsetX (satuan 100 per huruf) sehingga mode Gabungan
   * menampilkan huruf besar dan kecil berdampingan.
   */
  function glyphsFor(letter, mode) {
    if (mode === 'lower') return [{ kind: 'lower', offsetX: 0, strokes: letter.lower.strokes }];
    if (mode === 'pair') {
      return [
        { kind: 'upper', offsetX: 0, strokes: letter.upper.strokes },
        { kind: 'lower', offsetX: 100, strokes: letter.lower.strokes }
      ];
    }
    return [{ kind: 'upper', offsetX: 0, strokes: letter.upper.strokes }];
  }

  window.JHC_LETTERS = {
    GUIDE,
    LETTERS,
    DIGITS,
    NUMBERS,
    nameID,
    nameEN,
    numberGlyphs,
    glyphsFor,
    displayChar,
    lettersForMode,
    glyphHasDescender
  };
})();
