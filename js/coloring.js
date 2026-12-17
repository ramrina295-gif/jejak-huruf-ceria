/* =========================================================================
 * Jejak Huruf Ceria — Gambar untuk kegiatan Mewarnai
 * -------------------------------------------------------------------------
 * Setiap gambar = isi SVG (viewBox 0 0 200 200).
 *   class="r"  → bagian yang bisa diwarnai (disentuh anak)
 *   class="d"  → garis hiasan (tidak bisa diwarnai)
 *   class="dot"→ titik hitam (mata, gagang pintu)
 * Urutan elemen = urutan gambar: yang belakang ditulis lebih dulu.
 * ========================================================================= */
(function () {
  'use strict';

  /** Pita pelangi di antara jari-jari R (luar) dan r (dalam). */
  function band(R, r) {
    return `<path class="r" d="M${100 - R} 160 A${R} ${R} 0 0 1 ${100 + R} 160 L${100 + r} 160 A${r} ${r} 0 0 0 ${100 - r} 160 Z"/>`;
  }
  const petals = [0, 60, 120, 180, 240, 300]
    .map((a) => `<ellipse class="r" cx="100" cy="46" rx="14" ry="22" transform="rotate(${a} 100 70)"/>`).join('');

  const PICTURES = [
    {
      key: 'rumah', name: 'rumah', e: '🏠',
      svg: `<rect class="r" x="0" y="165" width="200" height="35"/>
        <circle class="r" cx="165" cy="32" r="20"/>
        <rect class="r" x="125" y="45" width="16" height="40"/>
        <rect class="r" x="40" y="95" width="120" height="70"/>
        <polygon class="r" points="28,100 100,40 172,100"/>
        <rect class="r" x="88" y="120" width="26" height="45" rx="3"/>
        <rect class="r" x="52" y="110" width="26" height="24"/>
        <rect class="r" x="124" y="110" width="26" height="24"/>
        <path class="d" d="M65 110v24M52 122h26M137 110v24M124 122h26"/>
        <circle class="dot" cx="108" cy="143" r="2.5"/>`
    },
    {
      key: 'ikan', name: 'ikan', e: '🐟',
      svg: `<circle class="r" cx="165" cy="42" r="8"/>
        <circle class="r" cx="180" cy="20" r="5"/>
        <circle class="r" cx="152" cy="22" r="5"/>
        <polygon class="r" points="42,100 8,68 8,132"/>
        <path class="r" d="M80 66 Q98 30 125 66 Z"/>
        <path class="r" d="M88 134 Q100 162 118 134 Z"/>
        <ellipse class="r" cx="100" cy="100" rx="65" ry="40"/>
        <circle class="r" cx="135" cy="90" r="9"/>
        <path class="d" d="M112 72 Q100 100 112 128M150 113 Q156 118 163 111"/>
        <circle class="dot" cx="137" cy="91" r="3.5"/>`
    },
    {
      key: 'bunga', name: 'bunga', e: '🌸',
      svg: `<rect class="r" x="97" y="88" width="6" height="64"/>
        <ellipse class="r" cx="80" cy="125" rx="18" ry="8" transform="rotate(-30 80 125)"/>
        <ellipse class="r" cx="120" cy="112" rx="18" ry="8" transform="rotate(30 120 112)"/>
        <polygon class="r" points="70,152 130,152 122,195 78,195"/>
        <rect class="r" x="64" y="144" width="72" height="12" rx="3"/>
        ${petals}
        <circle class="r" cx="100" cy="70" r="14"/>`
    },
    {
      key: 'kupu', name: 'kupu-kupu', e: '🦋',
      svg: `<ellipse class="r" cx="65" cy="75" rx="40" ry="30" transform="rotate(-20 65 75)"/>
        <ellipse class="r" cx="135" cy="75" rx="40" ry="30" transform="rotate(20 135 75)"/>
        <ellipse class="r" cx="70" cy="128" rx="28" ry="24" transform="rotate(20 70 128)"/>
        <ellipse class="r" cx="130" cy="128" rx="28" ry="24" transform="rotate(-20 130 128)"/>
        <circle class="r" cx="60" cy="72" r="11"/>
        <circle class="r" cx="140" cy="72" r="11"/>
        <circle class="r" cx="72" cy="130" r="8"/>
        <circle class="r" cx="128" cy="130" r="8"/>
        <path class="d" d="M96 62 Q88 32 75 24M104 62 Q112 32 125 24"/>
        <ellipse class="r" cx="100" cy="102" rx="9" ry="45"/>
        <circle class="r" cx="75" cy="24" r="5"/>
        <circle class="r" cx="125" cy="24" r="5"/>`
    },
    {
      key: 'mobil', name: 'mobil', e: '🚗',
      svg: `<rect class="r" x="0" y="170" width="200" height="30"/>
        <path class="r" d="M50 106 L70 70 H135 L160 106 Z"/>
        <polygon class="r" points="64,102 77,76 100,76 100,102"/>
        <polygon class="r" points="106,102 106,76 131,76 148,102"/>
        <path class="r" d="M15 140 V116 Q15 106 25 106 H175 Q185 106 185 116 V140 Q185 150 175 150 H25 Q15 150 15 140 Z"/>
        <circle class="r" cx="55" cy="152" r="20"/>
        <circle class="r" cx="145" cy="152" r="20"/>
        <circle class="r" cx="55" cy="152" r="8"/>
        <circle class="r" cx="145" cy="152" r="8"/>
        <circle class="r" cx="175" cy="120" r="6"/>
        <path class="d" d="M103 108 V145M88 118 H98"/>`
    },
    {
      key: 'apel', name: 'apel', e: '🍎',
      svg: `<path class="r" d="M97 62 Q95 40 103 22 L110 25 Q102 42 104 62 Z"/>
        <path class="r" d="M107 42 Q135 14 162 30 Q136 56 107 42 Z"/>
        <path class="r" d="M100 60 C70 40 30 55 32 100 C34 150 70 186 100 170 C130 186 166 150 168 100 C170 55 130 40 100 60 Z"/>
        <path class="d" d="M58 95 Q60 78 74 70"/>`
    },
    {
      key: 'balon', name: 'balon', e: '🎈',
      svg: `<path class="d" d="M55 114 Q70 150 100 184M100 96 Q94 140 100 184M147 116 Q130 150 100 184"/>
        <polygon class="r" points="100,184 84,176 84,194"/>
        <polygon class="r" points="100,184 116,176 116,194"/>
        <ellipse class="r" cx="55" cy="76" rx="28" ry="36"/>
        <ellipse class="r" cx="147" cy="78" rx="28" ry="36"/>
        <ellipse class="r" cx="100" cy="58" rx="28" ry="36"/>
        <polygon class="r" points="55,112 49,119 61,119"/>
        <polygon class="r" points="100,94 94,101 106,101"/>
        <polygon class="r" points="147,114 141,121 153,121"/>
        <path class="d" d="M40 62 Q42 52 50 48M85 44 Q87 34 95 30M132 64 Q134 54 142 50"/>`
    },
    {
      key: 'kucing', name: 'kucing', e: '🐱',
      svg: `<path class="r" d="M138 172 Q188 162 176 118 Q170 110 164 118 Q172 150 136 156 Z"/>
        <ellipse class="r" cx="100" cy="160" rx="45" ry="35"/>
        <polygon class="r" points="55,72 60,20 92,50"/>
        <polygon class="r" points="145,72 140,20 108,50"/>
        <polygon class="r" points="64,58 65,34 82,50"/>
        <polygon class="r" points="136,58 135,34 118,50"/>
        <circle class="r" cx="100" cy="82" r="45"/>
        <ellipse class="r" cx="82" cy="76" rx="8" ry="11"/>
        <ellipse class="r" cx="118" cy="76" rx="8" ry="11"/>
        <polygon class="r" points="93,93 107,93 100,101"/>
        <path class="d" d="M100 101 Q93 111 86 105M100 101 Q107 111 114 105M72 96 H40M72 103 L42 112M128 96 H160M128 103 L158 112"/>
        <circle class="dot" cx="82" cy="78" r="3.5"/>
        <circle class="dot" cx="118" cy="78" r="3.5"/>`
    },
    {
      key: 'pelangi', name: 'pelangi', e: '🌈',
      svg: `<circle class="r" cx="172" cy="32" r="18"/>
        ${band(92, 80)}${band(80, 68)}${band(68, 56)}${band(56, 44)}${band(44, 32)}
        <path class="r" d="M2 172 Q-2 150 20 150 Q26 132 46 142 Q60 134 66 152 Q82 154 74 172 Z"/>
        <path class="r" d="M126 172 Q118 154 134 152 Q140 134 154 142 Q174 132 180 150 Q202 150 198 172 Z"/>`
    },
    {
      key: 'pohon', name: 'pohon', e: '🌳',
      svg: `<rect class="r" x="0" y="175" width="200" height="25"/>
        <path class="r" d="M86 180 L91 108 H109 L114 180 Z"/>
        <path class="r" d="M60 118 Q28 112 40 80 Q28 50 64 44 Q74 14 104 24 Q136 14 146 44 Q178 54 162 86 Q172 116 140 118 Z"/>
        <circle class="r" cx="72" cy="72" r="8"/>
        <circle class="r" cx="120" cy="52" r="8"/>
        <circle class="r" cx="138" cy="92" r="8"/>
        <circle class="r" cx="96" cy="96" r="8"/>
        <path class="d" d="M100 150 Q104 140 100 130"/>`
    }
  ];

  // Warna di palet: [kunci rekaman, nama, kode warna]
  const COLORS = [
    ['merah', 'merah', '#fa5252'], ['oranye', 'oranye', '#fd7e14'], ['kuning', 'kuning', '#fcc419'],
    ['hijau', 'hijau', '#40c057'], ['biru', 'biru', '#339af0'], ['ungu', 'ungu', '#9c36b5'],
    ['merahmuda', 'merah muda', '#f783ac'], ['cokelat', 'cokelat', '#a0522d'],
    ['hitam', 'hitam', '#343a40'], ['putih', 'putih', '#ffffff']
  ];

  window.JHC_COLORING = { PICTURES, COLORS };
})();
