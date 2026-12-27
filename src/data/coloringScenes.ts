export interface ColoringRegion {
  id: string;
  label: string;
  d: string;
}

export interface ColoringScene {
  id: string;
  title: string;
  regions: ColoringRegion[];
  /** Non-clickable detail strokes/eyes/smiles rendered ON TOP so color fills never overwrite them */
  detailsSvg: string;
}

export const COLOR_PALETTE = [
  { name: 'Merah Muda', hex: '#FB7185' },
  { name: 'Merah Ceria', hex: '#EF4444' },
  { name: 'Oranye', hex: '#FB923C' },
  { name: 'Kuning Cerah', hex: '#FACC15' },
  { name: 'Hijau Daun', hex: '#4ADE80' },
  { name: 'Hijau Toska', hex: '#2DD4BF' },
  { name: 'Biru Langit', hex: '#38BDF8' },
  { name: 'Biru Laut', hex: '#3B82F6' },
  { name: 'Ungu Beri', hex: '#C084FC' },
  { name: 'Cokelat Kayu', hex: '#D97706' },
  { name: 'Krem Hangat', hex: '#FDE68A' },
  { name: 'Putih Bersih', hex: '#FFFFFF' },
];

export const COLORING_SCENES: ColoringScene[] = [
  {
    id: 'masjid',
    title: 'Masjid Indah',
    regions: [
      { id: 'sky', label: 'Langit', d: 'M12,12 H288 V250 H12 Z' },
      { id: 'dome-main', label: 'Kubah Utama', d: 'M95,125 C95,62 205,62 205,125 Z' },
      { id: 'dome-left', label: 'Kubah Kiri', d: 'M42,145 C42,114 82,114 82,145 Z' },
      { id: 'dome-right', label: 'Kubah Kanan', d: 'M218,145 C218,114 258,114 258,145 Z' },
      { id: 'tower-left', label: 'Menara Kiri', d: 'M48,145 H76 V250 H48 Z' },
      { id: 'tower-right', label: 'Menara Kanan', d: 'M224,145 H252 V250 H224 Z' },
      { id: 'wall', label: 'Dinding Masjid', d: 'M85,125 H215 V250 H85 Z' },
      { id: 'door', label: 'Pintu Gerbang', d: 'M126,250 V190 C126,165 174,165 174,190 V250 Z' },
      { id: 'ground', label: 'Halaman', d: 'M12,250 H288 V288 H12 Z' },
    ],
    detailsSvg: `
      <path d="M150,40 V64" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
      <path d="M156,28 C147,28 142,35 144,42 C146,48 153,50 158,47 C152,47 149,42 150,37 C151,33 153,30 156,28 Z" fill="#FACC15" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M62,102 V120 M238,102 V120" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="106" cy="172" r="9" fill="none" stroke="#1E293B" stroke-width="3"/>
      <circle cx="194" cy="172" r="9" fill="none" stroke="#1E293B" stroke-width="3"/>
      <path d="M150,192 V250" stroke="#1E293B" stroke-width="3"/>
    `,
  },
  {
    id: 'kucing',
    title: 'Kucing Lucu',
    regions: [
      { id: 'ear-left', label: 'Telinga Kiri', d: 'M78,118 L66,48 L126,84 Z' },
      { id: 'ear-right', label: 'Telinga Kanan', d: 'M222,118 L234,48 L174,84 Z' },
      { id: 'head', label: 'Kepala Kucing', d: 'M150,74 C205,74 236,110 236,148 C236,188 198,214 150,214 C102,214 64,188 64,148 C64,110 95,74 150,74 Z' },
      { id: 'body', label: 'Badan Kucing', d: 'M100,206 C86,230 88,266 110,276 H190 C212,266 214,230 200,206 Z' },
      { id: 'belly', label: 'Perut Kucing', d: 'M122,226 C122,210 178,210 178,226 C182,250 170,272 150,272 C130,272 118,250 122,226 Z' },
      { id: 'tail', label: 'Ekor Kucing', d: 'M200,256 C244,256 264,218 248,194 C240,182 224,188 228,200 C234,216 222,236 196,238 Z' },
    ],
    detailsSvg: `
      <circle cx="118" cy="140" r="9" fill="#1E293B"/>
      <circle cx="115" cy="136" r="3" fill="#FFFFFF"/>
      <circle cx="182" cy="140" r="9" fill="#1E293B"/>
      <circle cx="179" cy="136" r="3" fill="#FFFFFF"/>
      <ellipse cx="96" cy="158" rx="11" ry="6" fill="#FB7185" opacity="0.55"/>
      <ellipse cx="204" cy="158" rx="11" ry="6" fill="#FB7185" opacity="0.55"/>
      <polygon points="143,154 157,154 150,164" fill="#FB7185" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M134,170 Q142,178 150,166 Q158,178 166,170" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M52,144 L86,150 M48,162 L86,162 M248,144 L214,150 M252,162 L214,162" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'apel',
    title: 'Apel Segar',
    regions: [
      { id: 'stem', label: 'Tangkai', d: 'M144,44 C144,36 156,36 156,44 L154,78 H146 Z' },
      { id: 'leaf', label: 'Daun', d: 'M154,66 C168,36 218,38 220,66 C204,84 172,82 154,66 Z' },
      { id: 'apple-body', label: 'Buah Apel', d: 'M150,82 C102,60 52,96 58,164 C64,230 112,268 150,252 C188,268 236,230 242,164 C248,96 198,60 150,82 Z' },
    ],
    detailsSvg: `
      <path d="M162,64 Q188,58 210,64" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="96" cy="122" rx="12" ry="24" transform="rotate(-24 96 122)" fill="#FFFFFF" opacity="0.5"/>
      <circle cx="122" cy="162" r="8" fill="#1E293B"/>
      <circle cx="119" cy="159" r="2.8" fill="#FFFFFF"/>
      <circle cx="178" cy="162" r="8" fill="#1E293B"/>
      <circle cx="175" cy="159" r="2.8" fill="#FFFFFF"/>
      <path d="M132,186 Q150,204 168,186" fill="none" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'mobil',
    title: 'Mobil Ceria',
    regions: [
      { id: 'cabin', label: 'Atap Mobil', d: 'M78,144 C86,98 112,84 150,84 C188,84 214,98 222,144 Z' },
      { id: 'window-left', label: 'Jendela Kiri', d: 'M94,138 C100,108 116,98 144,98 V138 Z' },
      { id: 'window-right', label: 'Jendela Kanan', d: 'M156,98 C184,98 200,108 206,138 H156 Z' },
      { id: 'body', label: 'Badan Mobil', d: 'M36,162 C36,144 52,138 74,138 H226 C248,138 264,148 264,172 V198 C264,210 254,216 240,216 H60 C44,216 36,208 36,194 Z' },
      { id: 'wheel-left', label: 'Roda Kiri', d: 'M64,216 A32,32 0 1,0 128,216 A32,32 0 1,0 64,216 Z' },
      { id: 'wheel-right', label: 'Roda Kanan', d: 'M172,216 A32,32 0 1,0 236,216 A32,32 0 1,0 172,216 Z' },
    ],
    detailsSvg: `
      <circle cx="96" cy="216" r="14" fill="#E2E8F0" stroke="#1E293B" stroke-width="3"/>
      <circle cx="204" cy="216" r="14" fill="#E2E8F0" stroke="#1E293B" stroke-width="3"/>
      <circle cx="246" cy="170" r="9" fill="#FDE047" stroke="#1E293B" stroke-width="3"/>
      <path d="M134,176 Q150,188 166,176" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'bunga',
    title: 'Bunga Mekar',
    regions: [
      { id: 'stem', label: 'Batang', d: 'M143,154 H157 V278 H143 Z' },
      { id: 'leaf-left', label: 'Daun Kiri', d: 'M143,224 C104,194 74,214 82,240 C94,256 126,246 143,236 Z' },
      { id: 'leaf-right', label: 'Daun Kanan', d: 'M157,210 C196,180 226,200 218,226 C206,242 174,232 157,222 Z' },
      { id: 'petal-1', label: 'Kelopak Atas', d: 'M150,36 C176,36 186,74 150,98 C114,74 124,36 150,36 Z' },
      { id: 'petal-2', label: 'Kelopak Kanan Atas', d: 'M218,86 C234,108 204,136 172,126 C178,94 202,74 218,86 Z' },
      { id: 'petal-3', label: 'Kelopak Kanan Bawah', d: 'M198,170 C176,186 152,162 162,134 C192,138 214,154 198,170 Z' },
      { id: 'petal-4', label: 'Kelopak Kiri Bawah', d: 'M102,170 C86,154 108,138 138,134 C148,162 124,186 102,170 Z' },
      { id: 'petal-5', label: 'Kelopak Kiri Atas', d: 'M82,86 C98,74 122,94 128,126 C96,136 66,108 82,86 Z' },
      { id: 'center', label: 'Putik Bunga', d: 'M116,118 A34,34 0 1,0 184,118 A34,34 0 1,0 116,118 Z' },
    ],
    detailsSvg: `
      <path d="M92,226 Q116,226 136,230 M208,212 Q184,212 164,216" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="138" cy="112" r="5" fill="#1E293B"/>
      <circle cx="162" cy="112" r="5" fill="#1E293B"/>
      <path d="M138,126 Q150,138 162,126" fill="none" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'pelangi',
    title: 'Pelangi Cerah',
    regions: [
      { id: 'band-1', label: 'Lengkung Luar', d: 'M32,200 A118,118 0 0,1 268,200 H242 A92,92 0 0,0 58,200 Z' },
      { id: 'band-2', label: 'Lengkung Kedua', d: 'M58,200 A92,92 0 0,1 242,200 H216 A66,66 0 0,0 84,200 Z' },
      { id: 'band-3', label: 'Lengkung Ketiga', d: 'M84,200 A66,66 0 0,1 216,200 H190 A40,40 0 0,0 110,200 Z' },
      { id: 'band-4', label: 'Lengkung Dalam', d: 'M110,200 A40,40 0 0,1 190,200 H164 A14,14 0 0,0 136,200 Z' },
      { id: 'cloud-left', label: 'Awan Kiri', d: 'M36,232 C20,232 16,206 32,200 C34,180 62,174 74,192 C92,188 106,206 96,222 C100,234 86,238 72,236 Z' },
      { id: 'cloud-right', label: 'Awan Kanan', d: 'M208,236 C194,238 182,226 188,214 C180,196 202,178 220,190 C236,174 264,184 262,206 C278,212 272,234 252,234 Z' },
    ],
    detailsSvg: `
      <circle cx="48" cy="212" r="3" fill="#1E293B"/>
      <circle cx="68" cy="212" r="3" fill="#1E293B"/>
      <path d="M53,220 Q58,225 63,220" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="218" cy="212" r="3" fill="#1E293B"/>
      <circle cx="238" cy="212" r="3" fill="#1E293B"/>
      <path d="M223,220 Q228,225 233,220" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'ikan',
    title: 'Ikan Berenang',
    regions: [
      { id: 'fin-top', label: 'Sirip Atas', d: 'M116,96 C126,64 166,64 176,98 Z' },
      { id: 'tail', label: 'Ekor Ikan', d: 'M212,150 L268,104 C276,124 276,176 268,196 Z' },
      { id: 'body', label: 'Badan Ikan', d: 'M42,150 C52,96 144,82 214,132 C226,142 226,158 214,168 C144,218 52,204 42,150 Z' },
      { id: 'stripe', label: 'Belang Ikan', d: 'M132,96 C146,126 146,174 132,204 L156,200 C170,172 170,128 156,100 Z' },
      { id: 'fin-bottom', label: 'Sirip Bawah', d: 'M122,198 C134,230 162,228 168,196 Z' },
    ],
    detailsSvg: `
      <circle cx="84" cy="138" r="9" fill="#1E293B"/>
      <circle cx="81" cy="135" r="3" fill="#FFFFFF"/>
      <path d="M60,164 Q76,176 92,164" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="32" cy="108" r="6" fill="#BAE6FD" stroke="#1E293B" stroke-width="2.2"/>
      <circle cx="24" cy="82" r="9" fill="#BAE6FD" stroke="#1E293B" stroke-width="2.2"/>
    `,
  },
  {
    id: 'kupu-kupu',
    title: 'Kupu-Kupu Cantik',
    regions: [
      { id: 'wing-lt', label: 'Sayap Kiri Atas', d: 'M140,136 C86,58 30,86 44,148 C56,184 106,184 140,156 Z' },
      { id: 'wing-rt', label: 'Sayap Kanan Atas', d: 'M160,136 C214,58 270,86 256,148 C244,184 194,184 160,156 Z' },
      { id: 'wing-lb', label: 'Sayap Kiri Bawah', d: 'M140,162 C98,170 64,218 90,248 C116,272 142,232 142,184 Z' },
      { id: 'wing-rb', label: 'Sayap Kanan Bawah', d: 'M160,162 C202,170 236,218 210,248 C184,272 158,232 158,184 Z' },
      { id: 'body', label: 'Badan Kupu-Kupu', d: 'M140,114 C140,98 160,98 160,114 V228 C160,244 140,244 140,228 Z' },
    ],
    detailsSvg: `
      <path d="M144,104 Q124,62 108,70 M156,104 Q176,62 192,70" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="86" cy="126" r="14" fill="none" stroke="#1E293B" stroke-width="3"/>
      <circle cx="214" cy="126" r="14" fill="none" stroke="#1E293B" stroke-width="3"/>
      <circle cx="145" cy="120" r="3" fill="#1E293B"/>
      <circle cx="155" cy="120" r="3" fill="#1E293B"/>
      <path d="M145,129 Q150,134 155,129" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'rumah',
    title: 'Rumah Hangat',
    regions: [
      { id: 'chimney', label: 'Cerobong', d: 'M198,68 H222 V120 H198 Z' },
      { id: 'roof', label: 'Atap Rumah', d: 'M42,146 L150,56 L258,146 Z' },
      { id: 'wall', label: 'Dinding Rumah', d: 'M66,146 H234 V262 H66 Z' },
      { id: 'door', label: 'Pintu', d: 'M126,184 H174 V262 H126 Z' },
      { id: 'win-left', label: 'Jendela Kiri', d: 'M82,174 H112 V208 H82 Z' },
      { id: 'win-right', label: 'Jendela Kanan', d: 'M188,174 H218 V208 H188 Z' },
    ],
    detailsSvg: `
      <circle cx="164" cy="224" r="4" fill="#FACC15" stroke="#1E293B" stroke-width="2"/>
      <path d="M97,174 V208 M82,191 H112 M203,174 V208 M188,191 H218" stroke="#1E293B" stroke-width="2.5"/>
    `,
  },
  {
    id: 'pesawat',
    title: 'Pesawat Terbang',
    regions: [
      { id: 'tail-fin', label: 'Ekor Pesawat', d: 'M216,134 L256,82 L264,134 Z' },
      { id: 'wing-top', label: 'Sayap Atas', d: 'M124,134 L168,66 H198 L166,134 Z' },
      { id: 'fuselage', label: 'Badan Pesawat', d: 'M36,158 C36,132 74,124 128,124 H238 C258,124 268,136 268,152 C268,168 258,178 238,178 H84 C54,178 36,172 36,158 Z' },
      { id: 'wing-bottom', label: 'Sayap Bawah', d: 'M124,172 L166,172 L198,236 H168 Z' },
      { id: 'nose', label: 'Hidung Pesawat', d: 'M36,156 C36,138 56,128 74,126 V176 C52,174 36,168 36,156 Z' },
    ],
    detailsSvg: `
      <circle cx="108" cy="148" r="9" fill="#BAE6FD" stroke="#1E293B" stroke-width="2.8"/>
      <circle cx="138" cy="148" r="9" fill="#BAE6FD" stroke="#1E293B" stroke-width="2.8"/>
      <circle cx="168" cy="148" r="9" fill="#BAE6FD" stroke="#1E293B" stroke-width="2.8"/>
      <circle cx="198" cy="148" r="9" fill="#BAE6FD" stroke="#1E293B" stroke-width="2.8"/>
    `,
  },
  {
    id: 'jerapah',
    title: 'Jerapah Ramah',
    regions: [
      { id: 'neck', label: 'Leher Panjang', d: 'M126,110 H164 V218 H126 Z' },
      { id: 'head', label: 'Kepala Jerapah', d: 'M116,66 C116,44 174,44 174,66 C188,78 192,102 174,116 C158,126 124,124 116,104 Z' },
      { id: 'body', label: 'Badan Jerapah', d: 'M92,200 C92,178 188,178 206,204 C216,222 204,248 180,250 H112 C94,248 86,226 92,200 Z' },
      { id: 'spot-1', label: 'Corak Leher', d: 'M132,140 A11,11 0 1,0 154,140 A11,11 0 1,0 132,140 Z' },
      { id: 'spot-2', label: 'Corak Badan', d: 'M146,214 A14,14 0 1,0 174,214 A14,14 0 1,0 146,214 Z' },
    ],
    detailsSvg: `
      <path d="M132,50 V34 M156,50 V34" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="132" cy="32" r="5" fill="#F59E0B" stroke="#1E293B" stroke-width="2.5"/>
      <circle cx="156" cy="32" r="5" fill="#F59E0B" stroke="#1E293B" stroke-width="2.5"/>
      <circle cx="138" cy="78" r="5" fill="#1E293B"/>
      <circle cx="162" cy="78" r="5" fill="#1E293B"/>
      <path d="M142,96 Q152,106 164,96" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
      <path d="M108,250 V276 M132,250 V276 M168,250 V276 M190,250 V276" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'semangka',
    title: 'Semangka Manis',
    regions: [
      { id: 'rind', label: 'Kulit Luar', d: 'M28,118 A122,122 0 0,0 272,118 H246 A96,96 0 0,1 54,118 Z' },
      { id: 'white-rind', label: 'Lapisan Putih', d: 'M54,118 A96,96 0 0,0 246,118 H232 A82,82 0 0,1 68,118 Z' },
      { id: 'flesh', label: 'Daging Buah', d: 'M68,118 A82,82 0 0,0 232,118 Z' },
    ],
    detailsSvg: `
      <ellipse cx="114" cy="144" rx="4" ry="7" fill="#1E293B"/>
      <ellipse cx="150" cy="162" rx="4" ry="7" fill="#1E293B"/>
      <ellipse cx="186" cy="144" rx="4" ry="7" fill="#1E293B"/>
      <circle cx="130" cy="134" r="4" fill="#1E293B"/>
      <circle cx="170" cy="134" r="4" fill="#1E293B"/>
    `,
  },
  {
    id: 'kapal',
    title: 'Kapal Layar',
    regions: [
      { id: 'sail-left', label: 'Layar Kiri', d: 'M144,44 L70,174 H144 Z' },
      { id: 'sail-right', label: 'Layar Kanan', d: 'M156,64 L224,174 H156 Z' },
      { id: 'hull', label: 'Badan Kapal', d: 'M44,186 H256 L226,242 H74 Z' },
      { id: 'sea', label: 'Gelombang Laut', d: 'M12,242 Q50,228 88,242 T164,242 T240,242 T288,242 V288 H12 Z' },
    ],
    detailsSvg: `
      <path d="M150,34 V186" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
      <circle cx="118" cy="214" r="10" fill="#BAE6FD" stroke="#1E293B" stroke-width="3"/>
      <circle cx="150" cy="214" r="10" fill="#BAE6FD" stroke="#1E293B" stroke-width="3"/>
      <circle cx="182" cy="214" r="10" fill="#BAE6FD" stroke="#1E293B" stroke-width="3"/>
    `,
  },
  {
    id: 'lentera',
    title: 'Lentera Ramadhan',
    regions: [
      { id: 'top-cap', label: 'Tutup Atas', d: 'M110,64 L150,36 L190,64 Z' },
      { id: 'glass-left', label: 'Kaca Kiri', d: 'M98,64 H134 V206 H98 Z' },
      { id: 'glass-mid', label: 'Kaca Tengah', d: 'M134,64 H166 V206 H134 Z' },
      { id: 'glass-right', label: 'Kaca Kanan', d: 'M166,64 H202 V206 H166 Z' },
      { id: 'base', label: 'Alas Lentera', d: 'M94,206 H206 L190,244 H110 Z' },
    ],
    detailsSvg: `
      <circle cx="150" cy="24" r="10" fill="none" stroke="#1E293B" stroke-width="3.5"/>
      <path d="M150,118 L156,130 L169,132 L159,141 L162,154 L150,147 L138,154 L141,141 L131,132 L144,130 Z" fill="#FACC15" stroke="#1E293B" stroke-width="2.5"/>
    `,
  },
  {
    id: 'gajah',
    title: 'Gajah Ceria',
    regions: [
      { id: 'ear-left', label: 'Telinga Kiri', d: 'M94,86 C44,72 34,154 74,174 C92,182 102,162 102,134 Z' },
      { id: 'ear-right', label: 'Telinga Kanan', d: 'M206,86 C256,72 266,154 226,174 C208,182 198,162 198,134 Z' },
      { id: 'head', label: 'Kepala Gajah', d: 'M100,98 C100,66 200,66 200,98 C206,144 196,176 170,186 C164,218 184,234 196,220 C204,236 184,256 154,244 C138,236 134,214 134,186 C104,176 94,144 100,98 Z' },
      { id: 'body', label: 'Badan Gajah', d: 'M94,184 C74,212 78,266 112,268 H188 C222,266 226,212 206,184 Z' },
    ],
    detailsSvg: `
      <circle cx="128" cy="126" r="7" fill="#1E293B"/>
      <circle cx="126" cy="123" r="2.5" fill="#FFFFFF"/>
      <circle cx="172" cy="126" r="7" fill="#1E293B"/>
      <circle cx="170" cy="123" r="2.5" fill="#FFFFFF"/>
      <path d="M126,174 C122,190 112,192 108,184 M174,174 C178,190 188,192 192,184" fill="#FFFBEB" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'es-krim',
    title: 'Es Krim Lezat',
    regions: [
      { id: 'scoop-top', label: 'Skop Atas', d: 'M106,86 C106,54 194,54 194,86 C194,104 176,112 150,112 C124,112 106,104 106,86 Z' },
      { id: 'scoop-left', label: 'Skop Kiri', d: 'M72,130 C72,98 144,98 144,130 C144,150 124,158 108,158 C84,158 72,148 72,130 Z' },
      { id: 'scoop-right', label: 'Skop Kanan', d: 'M156,130 C156,98 228,98 228,130 C228,148 216,158 192,158 C176,158 156,150 156,130 Z' },
      { id: 'cone', label: 'Kerucut Es Krim', d: 'M86,154 H214 L150,274 Z' },
    ],
    detailsSvg: `
      <circle cx="150" cy="44" r="12" fill="#EF4444" stroke="#1E293B" stroke-width="3"/>
      <path d="M106,174 L186,204 M120,214 L172,234 M192,174 L118,204 M176,214 L132,234" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="138" cy="84" r="4" fill="#1E293B"/>
      <circle cx="162" cy="84" r="4" fill="#1E293B"/>
      <path d="M142,95 Q150,102 158,95" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'kereta',
    title: 'Kereta Api',
    regions: [
      { id: 'funnel', label: 'Cerobong', d: 'M72,72 H102 L96,112 H78 Z' },
      { id: 'cabin', label: 'Kabin Masinis', d: 'M156,82 H234 V196 H156 Z' },
      { id: 'boiler', label: 'Badan Lokomotif', d: 'M52,112 H156 V196 H52 Z' },
      { id: 'wheel-1', label: 'Roda Depan', d: 'M62,216 A24,24 0 1,0 110,216 A24,24 0 1,0 62,216 Z' },
      { id: 'wheel-2', label: 'Roda Tengah', d: 'M122,216 A24,24 0 1,0 170,216 A24,24 0 1,0 122,216 Z' },
      { id: 'wheel-3', label: 'Roda Belakang', d: 'M186,212 A28,28 0 1,0 242,212 A28,28 0 1,0 186,212 Z' },
    ],
    detailsSvg: `
      <rect x="174" y="102" width="42" height="36" rx="6" fill="#BAE6FD" stroke="#1E293B" stroke-width="3"/>
      <circle cx="86" cy="216" r="9" fill="#FACC15" stroke="#1E293B" stroke-width="2.5"/>
      <circle cx="146" cy="216" r="9" fill="#FACC15" stroke="#1E293B" stroke-width="2.5"/>
      <circle cx="214" cy="212" r="11" fill="#FACC15" stroke="#1E293B" stroke-width="2.5"/>
    `,
  },
  {
    id: 'pohon',
    title: 'Pohon Rindang',
    regions: [
      { id: 'trunk', label: 'Batang Pohon', d: 'M124,166 H176 V272 H124 Z' },
      { id: 'canopy-left', label: 'Daun Kiri', d: 'M42,146 C42,102 96,92 126,118 C126,164 78,184 42,146 Z' },
      { id: 'canopy-right', label: 'Daun Kanan', d: 'M258,146 C222,184 174,164 174,118 C204,92 258,102 258,146 Z' },
      { id: 'canopy-top', label: 'Mahkota Daun', d: 'M86,104 C86,44 214,44 214,104 C214,158 182,178 150,178 C118,178 86,158 86,104 Z' },
    ],
    detailsSvg: `
      <circle cx="118" cy="100" r="10" fill="#FB7185" stroke="#1E293B" stroke-width="2.5"/>
      <circle cx="176" cy="92" r="10" fill="#FACC15" stroke="#1E293B" stroke-width="2.5"/>
      <circle cx="152" cy="134" r="10" fill="#FB7185" stroke="#1E293B" stroke-width="2.5"/>
      <path d="M142,202 Q150,224 146,248" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
    `,
  },
  {
    id: 'bintang-laut',
    title: 'Bintang Laut',
    regions: [
      { id: 'star-body', label: 'Tubuh Bintang', d: 'M150,36 C164,36 174,88 186,98 C198,108 256,104 260,118 C264,132 214,164 210,180 C206,196 232,248 218,258 C204,268 164,228 150,228 C136,228 96,268 82,258 C68,248 94,196 90,180 C86,164 36,132 40,118 C44,104 102,108 114,98 C126,88 136,36 150,36 Z' },
    ],
    detailsSvg: `
      <circle cx="130" cy="142" r="8" fill="#1E293B"/>
      <circle cx="127" cy="139" r="3" fill="#FFFFFF"/>
      <circle cx="170" cy="142" r="8" fill="#1E293B"/>
      <circle cx="167" cy="139" r="3" fill="#FFFFFF"/>
      <ellipse cx="114" cy="158" rx="9" ry="5" fill="#FB7185" opacity="0.55"/>
      <ellipse cx="186" cy="158" rx="9" ry="5" fill="#FB7185" opacity="0.55"/>
      <path d="M136,166 Q150,182 164,166" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="150" cy="84" r="5" fill="#FFFFFF" opacity="0.6"/>
      <circle cx="96" cy="130" r="5" fill="#FFFFFF" opacity="0.6"/>
      <circle cx="204" cy="130" r="5" fill="#FFFFFF" opacity="0.6"/>
    `,
  },
  {
    id: 'bulan-sabit',
    title: 'Bulan & Bintang',
    regions: [
      { id: 'crescent', label: 'Bulan Sabit', d: 'M174,42 C104,42 54,96 54,154 C54,218 108,262 178,254 C132,238 112,198 112,152 C112,104 134,64 174,42 Z' },
      { id: 'star-friend', label: 'Bintang Sahabat', d: 'M210,100 L222,126 L250,130 L230,150 L234,178 L210,164 L186,178 L190,150 L170,130 L198,126 Z' },
    ],
    detailsSvg: `
      <circle cx="88" cy="142" r="7" fill="#1E293B"/>
      <circle cx="86" cy="139" r="2.5" fill="#FFFFFF"/>
      <path d="M80,164 Q94,174 104,162" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="202" cy="142" r="4" fill="#1E293B"/>
      <circle cx="218" cy="142" r="4" fill="#1E293B"/>
      <path d="M204,152 Q210,158 216,152" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
    `,
  },
];
