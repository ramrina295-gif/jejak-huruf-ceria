/* =========================================================================
 * Jejak Huruf Ceria — Gambar Pola (latihan pra-menulis)
 * -------------------------------------------------------------------------
 * Garis & bentuk dasar yang melatih otot jari sebelum menulis huruf:
 * garis datar, tegak, miring, zig-zag, ombak, lengkung, lingkaran, dst.
 * Memakai mesin tracing yang sama dengan huruf (koordinat y 10..80).
 *
 * Setiap pola: { key, name, hint, icon, emoji, width, strokes }
 *   width   = lebar area gambar (100 = selebar satu huruf)
 *   strokes = daftar goresan, tiap goresan = array titik [x, y]
 * ========================================================================= */
(function () {
  'use strict';

  const line = (x1, y1, x2, y2) => [[x1, y1], [x2, y2]];
  function arc(cx, cy, rx, ry, fromDeg, toDeg) {
    const pts = [];
    const steps = Math.max(8, Math.ceil(Math.abs(toDeg - fromDeg) / 6));
    for (let i = 0; i <= steps; i++) {
      const a = ((fromDeg + (toDeg - fromDeg) * (i / steps)) * Math.PI) / 180;
      pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return pts;
  }
  function join(...parts) {
    const out = [];
    parts.forEach((p) => p.forEach((pt) => {
      const last = out[out.length - 1];
      if (!last || Math.hypot(last[0] - pt[0], last[1] - pt[1]) > 0.01) out.push(pt);
    }));
    return out;
  }
  function curve(fn, t0, t1, steps) {
    const pts = [];
    for (let i = 0; i <= steps; i++) pts.push(fn(t0 + (t1 - t0) * (i / steps)));
    return pts;
  }

  const PATTERNS = [
    {
      key: 'datar', name: 'garis datar', hint: 'seperti jalan mobil', icon: '—', emoji: '🚗', width: 200,
      strokes: [line(5, 30, 195, 30), line(5, 65, 195, 65)]
    },
    {
      key: 'tegak', name: 'garis tegak', hint: 'seperti hujan turun', icon: '|||', emoji: '🌧️', width: 200,
      strokes: [20, 60, 100, 140, 180].map((x) => line(x, 18, x, 76))
    },
    {
      key: 'miring', name: 'garis miring', hint: 'seperti perosotan', icon: '///', emoji: '🛝', width: 200,
      strokes: [10, 60, 110, 160].map((x) => line(x, 18, x + 30, 76))
    },
    {
      key: 'zigzag', name: 'zig-zag', hint: 'naik turun seperti gunung', icon: '/\\/\\', emoji: '⛰️', width: 200,
      strokes: [[[0, 75], [25, 20], [50, 75], [75, 20], [100, 75], [125, 20], [150, 75], [175, 20], [200, 75]]]
    },
    {
      key: 'benteng', name: 'benteng', hint: 'naik, jalan, turun', icon: '⊓⊓', emoji: '🏰', width: 200,
      strokes: [[[0, 75], [0, 28], [40, 28], [40, 75], [80, 75], [80, 28], [120, 28], [120, 75], [160, 75], [160, 28], [200, 28], [200, 75]]]
    },
    {
      key: 'ombak', name: 'ombak', hint: 'bergelombang seperti air laut', icon: '∿∿', emoji: '🌊', width: 200,
      strokes: [curve((t) => [t, 47 - 20 * Math.sin((t / 200) * Math.PI * 6)], 0, 200, 120)]
    },
    {
      key: 'bukit', name: 'bukit', hint: 'melengkung seperti pelangi', icon: '⌒⌒', emoji: '🌈', width: 200,
      strokes: [join(...[25, 75, 125, 175].map((cx) => arc(cx, 76, 25, 50, 180, 360)))]
    },
    {
      key: 'mangkuk', name: 'mangkuk', hint: 'turun lalu naik seperti mangkuk', icon: '◡◡', emoji: '🥣', width: 200,
      strokes: [join(...[25, 75, 125, 175].map((cx) => arc(cx, 24, 25, 50, 180, 0)))]
    },
    {
      key: 'lingkaran', name: 'lingkaran', hint: 'bulat seperti bola', icon: '◯', emoji: '⚽', width: 200,
      strokes: [arc(50, 47, 30, 30, 300, -55), arc(150, 47, 30, 30, 300, -55)]
    },
    {
      key: 'segitiga', name: 'segitiga', hint: 'seperti atap rumah', icon: '△', emoji: '🔺', width: 100,
      strokes: [[[50, 15], [12, 78], [88, 78], [50, 15]]]
    },
    {
      key: 'kotak', name: 'kotak', hint: 'seperti kado', icon: '□', emoji: '🎁', width: 100,
      strokes: [[[18, 18], [18, 78], [82, 78], [82, 18], [18, 18]]]
    },
    {
      key: 'per', name: 'per', hint: 'berputar-putar seperti per', icon: 'ℓℓℓ', emoji: '🌀', width: 200,
      strokes: [curve((t) => [12 + 9 * t - 20 * Math.sin(t), 74 - 26 * (1 - Math.cos(t))], 0, Math.PI * 6, 200)]
    },
    {
      key: 'spiral', name: 'spiral', hint: 'seperti rumah siput', icon: '@', emoji: '🐌', width: 100,
      strokes: [curve((t) => [50 + (5 + t * 2.55) * Math.cos(t), 47 + (5 + t * 2.55) * Math.sin(t)], 0, Math.PI * 3.5, 160)]
    }
  ];

  function patternGlyphs(p) {
    return [{ kind: 'pattern', offsetX: 0, strokes: p.strokes }];
  }

  window.JHC_PATTERNS = { PATTERNS, patternGlyphs };
})();
