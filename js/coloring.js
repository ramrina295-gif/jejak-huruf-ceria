/* =========================================================================
 * Jejak Huruf Ceria — Gambar untuk kegiatan Mewarnai
 * -------------------------------------------------------------------------
 * Setiap gambar = isi SVG (viewBox 0 0 200 200).
 *   class="r"  → bagian yang bisa diwarnai (disentuh anak)
 *   class="d"  → garis hiasan (tidak bisa diwarnai)
 *   class="dot"→ titik hitam (mata, gagang pintu)
 * contoh = warna contoh untuk setiap class="r", sesuai urutannya (kunci dari COLORS).
 *          Bagian "putih" boleh dibiarkan kosong oleh anak.
 * Jangan mengubah urutan bagian gambar lama: hasil warna anak disimpan per urutan.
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
      contoh: 'hijau kuning cokelat krem merah cokelat birumuda birumuda',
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
      contoh: 'birumuda birumuda birumuda merah kuning kuning oranye putih',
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
      contoh: 'hijau hijau hijau cokelat oranye merahmuda merahmuda merahmuda merahmuda merahmuda merahmuda kuning',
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
      contoh: 'ungu ungu merahmuda merahmuda kuning kuning birumuda birumuda cokelat oranye oranye',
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
      contoh: 'abu merah birumuda birumuda merah hitam hitam abu abu kuning',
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
      contoh: 'cokelat hijau merah',
      svg: `<path class="r" d="M97 62 Q95 40 103 22 L110 25 Q102 42 104 62 Z"/>
        <path class="r" d="M107 42 Q135 14 162 30 Q136 56 107 42 Z"/>
        <path class="r" d="M100 60 C70 40 30 55 32 100 C34 150 70 186 100 170 C130 186 166 150 168 100 C170 55 130 40 100 60 Z"/>
        <path class="d" d="M58 95 Q60 78 74 70"/>`
    },
    {
      key: 'balon', name: 'balon', e: '🎈',
      contoh: 'merahmuda merahmuda merah kuning biru merah biru kuning',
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
      contoh: 'oranye oranye oranye oranye merahmuda merahmuda oranye hijaumuda hijaumuda merahmuda',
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
      contoh: 'kuning merah oranye kuning hijau biru birumuda birumuda',
      svg: `<circle class="r" cx="172" cy="32" r="18"/>
        ${band(92, 80)}${band(80, 68)}${band(68, 56)}${band(56, 44)}${band(44, 32)}
        <path class="r" d="M2 172 Q-2 150 20 150 Q26 132 46 142 Q60 134 66 152 Q82 154 74 172 Z"/>
        <path class="r" d="M126 172 Q118 154 134 152 Q140 134 154 142 Q174 132 180 150 Q202 150 198 172 Z"/>`
    },
    {
      key: 'pohon', name: 'pohon', e: '🌳',
      contoh: 'hijaumuda cokelat hijau merah merah merah merah',
      svg: `<rect class="r" x="0" y="175" width="200" height="25"/>
        <path class="r" d="M86 180 L91 108 H109 L114 180 Z"/>
        <path class="r" d="M60 118 Q28 112 40 80 Q28 50 64 44 Q74 14 104 24 Q136 14 146 44 Q178 54 162 86 Q172 116 140 118 Z"/>
        <circle class="r" cx="72" cy="72" r="8"/>
        <circle class="r" cx="120" cy="52" r="8"/>
        <circle class="r" cx="138" cy="92" r="8"/>
        <circle class="r" cx="96" cy="96" r="8"/>
        <path class="d" d="M100 150 Q104 140 100 130"/>`
    },
    {
      key: 'gajah', name: 'gajah', e: '🐘',
      contoh: 'hijaumuda abu abu abu abu abu abu merahmuda abu putih',
      svg: `<rect class="r" x="0" y="172" width="200" height="28"/>
        <path class="r" d="M22 108 Q6 116 10 140 L17 139 Q16 122 28 118 Z"/>
        <rect class="r" x="36" y="130" width="24" height="50" rx="6"/>
        <rect class="r" x="92" y="130" width="24" height="50" rx="6"/>
        <ellipse class="r" cx="78" cy="112" rx="58" ry="42"/>
        <path class="r" d="M154 92 Q190 104 182 150 Q180 168 164 164 Q158 158 166 152 Q172 130 146 120 Z"/>
        <circle class="r" cx="134" cy="84" r="36"/>
        <ellipse class="r" cx="108" cy="82" rx="16" ry="22"/>
        <path class="r" d="M108 50 Q74 44 74 84 Q76 116 108 116 Q94 82 108 50 Z"/>
        <path class="r" d="M146 116 Q150 132 164 134 Q158 124 158 112 Z"/>
        <path class="d" d="M134 104 Q140 110 147 106"/>
        <circle class="dot" cx="142" cy="78" r="4"/>`
    },
    {
      key: 'bebek', name: 'bebek', e: '🦆',
      contoh: 'biru kuning kuning kuning oranye oranye birumuda birumuda',
      svg: `<path class="r" d="M0 150 Q16 138 33 150 T66 150 T100 150 T133 150 T166 150 T200 150 V200 H0 Z"/>
        <path class="r" d="M22 92 Q34 98 48 108 Q92 118 112 98 L148 96 Q166 160 104 164 Q34 166 22 92 Z"/>
        <circle class="r" cx="130" cy="68" r="32"/>
        <path class="r" d="M62 122 Q86 104 112 122 Q104 148 80 146 Q66 142 62 122 Z"/>
        <path class="r" d="M160 62 Q178 60 190 70 Q176 76 160 74 Z"/>
        <path class="r" d="M160 74 Q176 76 184 78 Q172 86 157 82 Z"/>
        <circle class="r" cx="30" cy="40" r="9"/>
        <circle class="r" cx="54" cy="22" r="6"/>
        <path class="d" d="M20 176 Q30 168 40 176 T60 176M120 182 Q130 174 140 182 T160 182"/>
        <circle class="dot" cx="140" cy="60" r="4.5"/>`
    },
    {
      key: 'kura', name: 'kura-kura', e: '🐢',
      contoh: 'krem hijaumuda hijaumuda hijaumuda hijaumuda hijau hijautua hijautua hijautua cokelat',
      svg: `<rect class="r" x="0" y="164" width="200" height="36"/>
        <path class="r" d="M24 138 Q6 140 4 150 Q18 154 34 148 Z"/>
        <rect class="r" x="42" y="136" width="26" height="38" rx="10"/>
        <rect class="r" x="106" y="136" width="26" height="38" rx="10"/>
        <path class="r" d="M136 138 Q148 128 146 104 Q146 80 168 80 Q190 82 188 104 Q184 124 168 124 Q162 146 138 150 Z"/>
        <path class="r" d="M22 138 Q26 58 88 56 Q148 58 152 138 Z"/>
        <polygon class="r" points="88,72 108,86 102,110 74,110 68,86"/>
        <path class="r" d="M38 128 Q38 104 52 90 L64 112 L58 128 Z"/>
        <path class="r" d="M136 128 Q136 104 124 90 L112 112 L118 128 Z"/>
        <rect class="r" x="18" y="132" width="138" height="14" rx="7"/>
        <path class="d" d="M170 112 Q178 116 184 108"/>
        <circle class="dot" cx="172" cy="96" r="4"/>`
    },
    {
      key: 'dino', name: 'dinosaurus', e: '🦕',
      contoh: 'krem oranye oranye oranye oranye toska toska toska hijaumuda merahmuda',
      svg: `<rect class="r" x="0" y="172" width="200" height="28"/>
        <polygon class="r" points="34,126 38,98 58,110"/>
        <polygon class="r" points="54,112 64,82 82,100"/>
        <polygon class="r" points="78,102 94,74 106,98"/>
        <polygon class="r" points="104,94 108,64 128,78"/>
        <rect class="r" x="54" y="140" width="26" height="40" rx="8"/>
        <rect class="r" x="102" y="140" width="26" height="40" rx="8"/>
        <path class="r" d="M6 158 Q26 150 34 126 Q60 96 100 98 Q122 92 124 62 Q124 24 160 24 Q194 26 192 48 Q190 66 156 64 Q160 156 104 158 Q60 162 42 148 Q26 166 6 158 Z"/>
        <path class="r" d="M144 82 Q148 142 104 144 Q84 146 74 140 Q112 138 126 116 Q138 100 144 82 Z"/>
        <circle class="r" cx="146" cy="54" r="6"/>
        <path class="d" d="M168 54 Q178 56 186 50"/>
        <circle class="dot" cx="158" cy="40" r="4.5"/>`
    },
    {
      key: 'gurita', name: 'gurita', e: '🐙',
      contoh: 'krem ungu ungu ungu ungu ungu ungumuda ungumuda putih putih birumuda birumuda',
      svg: `<path class="r" d="M0 178 Q50 164 100 176 T200 174 V200 H0 Z"/>
        <path class="r" d="M58 112 Q40 150 14 142 Q4 136 10 126 Q28 132 42 100 Z"/>
        <path class="r" d="M142 112 Q160 150 186 142 Q196 136 190 126 Q172 132 158 100 Z"/>
        <path class="r" d="M66 118 Q66 160 46 176 Q52 188 64 182 Q88 164 92 122 Z"/>
        <path class="r" d="M134 118 Q134 160 154 176 Q148 188 136 182 Q112 164 108 122 Z"/>
        <path class="r" d="M40 82 Q40 22 100 22 Q160 22 160 82 Q160 132 100 132 Q40 132 40 82 Z"/>
        <circle class="r" cx="76" cy="42" r="8"/>
        <circle class="r" cx="126" cy="44" r="6"/>
        <ellipse class="r" cx="80" cy="80" rx="13" ry="16"/>
        <ellipse class="r" cx="120" cy="80" rx="13" ry="16"/>
        <circle class="r" cx="22" cy="40" r="9"/>
        <circle class="r" cx="180" cy="28" r="7"/>
        <path class="d" d="M84 106 Q100 120 116 106"/>
        <circle class="dot" cx="83" cy="83" r="6"/>
        <circle class="dot" cx="117" cy="83" r="6"/>`
    },
    {
      key: 'roket', name: 'roket', e: '🚀',
      contoh: 'oranye kuning merah merah abu merah birumuda biru kuning kuning ungumuda',
      svg: `<path class="r" d="M80 150 Q74 176 100 196 Q126 176 120 150 Z"/>
        <path class="r" d="M90 150 Q88 166 100 178 Q112 166 110 150 Z"/>
        <path class="r" d="M70 104 Q42 122 44 156 L76 140 Z"/>
        <path class="r" d="M130 104 Q158 122 156 156 L124 140 Z"/>
        <path class="r" d="M74 150 Q58 100 72 58 H128 Q142 100 126 150 Z"/>
        <path class="r" d="M72 58 Q80 24 100 8 Q120 24 128 58 Z"/>
        <circle class="r" cx="100" cy="84" r="16"/>
        <rect class="r" x="72" y="120" width="56" height="14"/>
        <polygon class="r" points="30,30 34,41 46,41 36,48 40,60 30,53 20,60 24,48 14,41 26,41"/>
        <polygon class="r" points="172,70 175,79 185,79 177,85 180,95 172,89 164,95 167,85 159,79 169,79"/>
        <circle class="r" cx="166" cy="30" r="14"/>
        <path class="d" d="M91 78 Q94 72 101 72"/>`
    },
    {
      key: 'kapal', name: 'kapal', e: '⛵',
      contoh: 'kuning birumuda cokelat merah oranye merah cokelat putih putih biru',
      svg: `<circle class="r" cx="34" cy="34" r="18"/>
        <path class="r" d="M140 46 Q138 32 152 32 Q158 20 172 28 Q188 26 188 42 Q190 48 184 48 H144 Z"/>
        <rect class="r" x="95" y="18" width="8" height="112"/>
        <polygon class="r" points="103,18 134,27 103,38"/>
        <path class="r" d="M92 34 L92 116 H34 Q74 86 92 34 Z"/>
        <path class="r" d="M106 48 Q150 78 158 116 H106 Z"/>
        <path class="r" d="M20 126 H180 Q174 170 146 172 H54 Q26 170 20 126 Z"/>
        <circle class="r" cx="70" cy="144" r="8"/>
        <circle class="r" cx="130" cy="144" r="8"/>
        <path class="r" d="M0 164 Q12 154 25 164 T50 164 T75 164 T100 164 T125 164 T150 164 T175 164 T200 164 V200 H0 Z"/>
        <path class="d" d="M24 182 Q34 174 44 182 T64 182M126 184 Q136 176 146 184 T166 184"/>`
    },
    {
      key: 'kereta', name: 'kereta', e: '🚂',
      contoh: 'cokelat abu abu biru merah birumuda hijau kuning merah hitam hitam hitam oranye',
      svg: `<rect class="r" x="0" y="172" width="200" height="12"/>
        <circle class="r" cx="142" cy="24" r="12"/>
        <circle class="r" cx="116" cy="14" r="8"/>
        <path class="r" d="M34 62 H96 V150 H34 Z"/>
        <rect class="r" x="26" y="48" width="78" height="16" rx="5"/>
        <rect class="r" x="48" y="76" width="34" height="32" rx="4"/>
        <path class="r" d="M96 94 H160 Q176 94 176 112 V150 H96 Z"/>
        <circle class="r" cx="168" cy="112" r="10"/>
        <polygon class="r" points="132,94 126,52 162,52 156,94"/>
        <circle class="r" cx="54" cy="152" r="20"/>
        <circle class="r" cx="104" cy="158" r="14"/>
        <circle class="r" cx="146" cy="158" r="14"/>
        <polygon class="r" points="172,150 178,140 196,172 164,172"/>
        <path class="d" d="M54 152 H104 H146"/>`
    },
    {
      key: 'eskrim', name: 'es krim', e: '🍦',
      contoh: 'krem merahmuda hijaumuda cokelat merah hijau',
      svg: `<polygon class="r" points="56,104 144,104 100,194"/>
        <path class="r" d="M46 104 Q34 68 72 62 Q100 58 104 104 Q96 118 86 106 Q76 120 66 106 Q56 118 46 104 Z"/>
        <path class="r" d="M96 104 Q92 60 128 62 Q166 68 154 104 Q144 118 134 106 Q124 120 114 106 Q104 118 96 104 Z"/>
        <path class="r" d="M62 72 Q56 28 100 28 Q144 28 138 72 Q128 84 118 74 Q108 88 98 74 Q88 86 80 74 Q70 84 62 72 Z"/>
        <circle class="r" cx="100" cy="22" r="13"/>
        <path class="r" d="M104 10 Q116 -2 132 6 Q122 18 104 10 Z"/>
        <path class="d" d="M74 126 L118 156M88 118 L128 138M126 126 L82 156M112 118 L72 138"/>`
    },
    {
      key: 'kue', name: 'kue ulang tahun', e: '🎂',
      contoh: 'birumuda cokelat merahmuda krem merahmuda hijau biru ungu kuning kuning kuning merah merah merah',
      svg: `<ellipse class="r" cx="100" cy="176" rx="92" ry="14"/>
        <rect class="r" x="28" y="116" width="144" height="60" rx="8"/>
        <path class="r" d="M28 122 Q28 110 40 110 H160 Q172 110 172 122 V130 Q160 146 148 130 Q136 146 124 130 Q112 146 100 130 Q88 146 76 130 Q64 146 52 130 Q40 146 28 130 Z"/>
        <rect class="r" x="52" y="68" width="96" height="42" rx="6"/>
        <path class="r" d="M52 74 Q52 64 62 64 H138 Q148 64 148 74 V80 Q140 94 132 80 Q124 94 116 80 Q108 94 100 80 Q92 94 84 80 Q76 94 68 80 Q60 94 52 80 Z"/>
        <rect class="r" x="66" y="34" width="10" height="30"/>
        <rect class="r" x="95" y="34" width="10" height="30"/>
        <rect class="r" x="124" y="34" width="10" height="30"/>
        <path class="r" d="M71 10 Q82 24 71 32 Q60 24 71 10 Z"/>
        <path class="r" d="M100 10 Q111 24 100 32 Q89 24 100 10 Z"/>
        <path class="r" d="M129 10 Q140 24 129 32 Q118 24 129 10 Z"/>
        <circle class="r" cx="60" cy="158" r="8"/>
        <circle class="r" cx="100" cy="158" r="8"/>
        <circle class="r" cx="140" cy="158" r="8"/>`
    },
    {
      key: 'stroberi', name: 'stroberi', e: '🍓',
      contoh: 'merah hijau hijautua kuning kuning kuning kuning kuning kuning kuning',
      svg: `<path class="r" d="M100 58 C62 36 22 58 30 98 C38 146 78 184 100 190 C122 184 162 146 170 98 C178 58 138 36 100 58 Z"/>
        <path class="r" d="M100 52 Q80 34 48 46 Q56 62 74 64 Q72 78 80 86 Q94 80 100 68 Q106 80 120 86 Q128 78 126 64 Q144 62 152 46 Q120 34 100 52 Z"/>
        <path class="r" d="M95 54 Q92 28 104 10 L113 14 Q104 32 105 54 Z"/>
        <ellipse class="r" cx="56" cy="92" rx="5" ry="7"/>
        <ellipse class="r" cx="100" cy="104" rx="5" ry="7"/>
        <ellipse class="r" cx="144" cy="92" rx="5" ry="7"/>
        <ellipse class="r" cx="74" cy="126" rx="5" ry="7"/>
        <ellipse class="r" cx="126" cy="126" rx="5" ry="7"/>
        <ellipse class="r" cx="100" cy="144" rx="5" ry="7"/>
        <ellipse class="r" cx="100" cy="172" rx="4" ry="6"/>`
    },
    {
      key: 'robot', name: 'robot', e: '🤖',
      contoh: 'abu merah abu abu toska toska birutua birutua biru oranye oranye toska birumuda merah kuning hijau putih putih',
      svg: `<rect class="r" x="96" y="18" width="8" height="18"/>
        <circle class="r" cx="100" cy="14" r="9"/>
        <rect class="r" x="70" y="154" width="18" height="26"/>
        <rect class="r" x="112" y="154" width="18" height="26"/>
        <rect class="r" x="26" y="102" width="28" height="14" rx="6"/>
        <rect class="r" x="146" y="102" width="28" height="14" rx="6"/>
        <rect class="r" x="60" y="178" width="34" height="16" rx="7"/>
        <rect class="r" x="106" y="178" width="34" height="16" rx="7"/>
        <rect class="r" x="54" y="94" width="92" height="64" rx="10"/>
        <circle class="r" cx="20" cy="109" r="12"/>
        <circle class="r" cx="180" cy="109" r="12"/>
        <rect class="r" x="52" y="36" width="96" height="54" rx="14"/>
        <rect class="r" x="66" y="104" width="68" height="28" rx="6"/>
        <circle class="r" cx="78" cy="118" r="7"/>
        <circle class="r" cx="100" cy="118" r="7"/>
        <circle class="r" cx="122" cy="118" r="7"/>
        <circle class="r" cx="80" cy="58" r="10"/>
        <circle class="r" cx="120" cy="58" r="10"/>
        <path class="d" d="M82 77 H118M72 145 H128"/>
        <circle class="dot" cx="80" cy="58" r="4"/>
        <circle class="dot" cx="120" cy="58" r="4"/>`
    }
  ];

  // Warna di palet: [kunci rekaman, nama, kode warna]
  const COLORS = [
    ['merah', 'merah', '#fa5252'], ['oranye', 'oranye', '#fd7e14'], ['kuning', 'kuning', '#fcc419'],
    ['hijaumuda', 'hijau muda', '#a9e34b'], ['hijau', 'hijau', '#40c057'], ['hijautua', 'hijau tua', '#2b7a3b'],
    ['toska', 'toska', '#15aabf'], ['birumuda', 'biru muda', '#a5d8ff'], ['biru', 'biru', '#339af0'],
    ['birutua', 'biru tua', '#1e3a9e'], ['ungu', 'ungu', '#9c36b5'], ['ungumuda', 'ungu muda', '#d0bfff'],
    ['merahmuda', 'merah muda', '#f783ac'], ['krem', 'krem', '#ffe0b5'], ['cokelat', 'cokelat', '#a0522d'],
    ['abu', 'abu-abu', '#adb5bd'], ['hitam', 'hitam', '#343a40'], ['putih', 'putih', '#ffffff']
  ];

  window.JHC_COLORING = { PICTURES, COLORS };
})();
