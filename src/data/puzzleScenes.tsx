import React from 'react';

export interface PuzzleSceneMeta {
  id: string;
  title: string;
  bg: string;
  renderSvgContent: () => React.ReactNode;
}

/**
 * 20 rich 3D-styled glossy SVG scenes (300x300 viewBox) that slice cleanly into 2x2 or 3x3 puzzle pieces.
 */
export const PUZZLE_SCENES: PuzzleSceneMeta[] = [
  {
    id: 'pz-1',
    title: 'Masjid Pelangi',
    bg: '#BAE6FD',
    renderSvgContent: () => (
      <>
        <defs>
          <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#FEF9C3" />
          </linearGradient>
        </defs>
        <rect width="300" height="300" fill="url(#sky1)" />
        <path d="M30,190 A120,120 0 0,1 270,190" fill="none" stroke="#FB7185" strokeWidth="14" />
        <path d="M44,190 A106,106 0 0,1 256,190" fill="none" stroke="#FACC15" strokeWidth="14" />
        <path d="M58,190 A92,92 0 0,1 242,190" fill="none" stroke="#4ADE80" strokeWidth="14" />
        <rect y="220" width="300" height="80" fill="#4ADE80" />
        <path d="M90,150 C90,90 210,90 210,150 Z" fill="#F472B6" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="82" y="150" width="136" height="85" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="4" />
        <rect x="52" y="125" width="24" height="110" rx="8" fill="#2DD4BF" />
        <rect x="224" y="125" width="24" height="110" rx="8" fill="#2DD4BF" />
        <path d="M128,235 V180 C128,162 172,162 172,180 V235 Z" fill="#38BDF8" />
        <circle cx="150" cy="82" r="14" fill="#FACC15" />
      </>
    ),
  },
  {
    id: 'pz-2',
    title: 'Matahari & Awan',
    bg: '#E0F2FE',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#7DD3FC" />
        <circle cx="150" cy="130" r="64" fill="#FDE047" stroke="#F59E0B" strokeWidth="6" />
        <circle cx="132" cy="122" r="7" fill="#1E293B" />
        <circle cx="168" cy="122" r="7" fill="#1E293B" />
        <path d="M135,142 Q150,156 165,142" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="86" cy="216" rx="52" ry="30" fill="#FFFFFF" />
        <ellipse cx="122" cy="204" rx="44" ry="32" fill="#FFFFFF" />
        <ellipse cx="212" cy="222" rx="50" ry="28" fill="#FFFFFF" />
        <circle cx="52" cy="60" r="10" fill="#FDE047" />
        <circle cx="246" cy="70" r="12" fill="#FDE047" />
      </>
    ),
  },
  {
    id: 'pz-3',
    title: 'Kucing Oranye',
    bg: '#FEF3C7',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#FEF3C7" />
        <rect y="220" width="300" height="80" fill="#A7F3D0" />
        <polygon points="82,112 68,42 126,76" fill="#FB923C" />
        <polygon points="218,112 232,42 174,76" fill="#FB923C" />
        <circle cx="150" cy="140" r="76" fill="#FDBA74" stroke="#EA580C" strokeWidth="5" />
        <ellipse cx="150" cy="236" rx="68" ry="48" fill="#FB923C" />
        <circle cx="122" cy="130" r="10" fill="#1E293B" />
        <circle cx="178" cy="130" r="10" fill="#1E293B" />
        <circle cx="102" cy="152" r="12" fill="#FB7185" opacity="0.6" />
        <circle cx="198" cy="152" r="12" fill="#FB7185" opacity="0.6" />
        <polygon points="142,146 158,146 150,156" fill="#FB7185" />
        <path d="M132,164 Q150,178 168,164" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: 'pz-4',
    title: 'Apel & Kupu-Kupu',
    bg: '#DCFCE7',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#DCFCE7" />
        <rect y="232" width="300" height="68" fill="#4ADE80" />
        <path d="M150,76 C96,52 48,98 56,164 C64,228 112,262 150,244 C188,262 236,228 244,164 C252,98 204,52 150,76 Z" fill="#FB7185" stroke="#E11D48" strokeWidth="5" />
        <path d="M150,76 V42" stroke="#78350F" strokeWidth="8" strokeLinecap="round" />
        <path d="M152,58 C172,26 218,34 214,62 C194,76 168,72 152,58 Z" fill="#22C55E" />
        <circle cx="122" cy="156" r="9" fill="#1E293B" />
        <circle cx="178" cy="156" r="9" fill="#1E293B" />
        <path d="M132,182 Q150,200 168,182" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        <circle cx="62" cy="64" r="18" fill="#C084FC" />
        <circle cx="90" cy="64" r="18" fill="#F472B6" />
      </>
    ),
  },
  {
    id: 'pz-5',
    title: 'Roket Luar Angkasa',
    bg: '#1E1B4B',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#312E81" />
        <circle cx="52" cy="56" r="14" fill="#FDE047" />
        <circle cx="246" cy="76" r="24" fill="#FB7185" />
        <circle cx="230" cy="230" r="10" fill="#38BDF8" />
        <polygon points="150,36 106,120 194,120" fill="#EF4444" />
        <rect x="106" y="120" width="88" height="106" rx="18" fill="#F8FAFC" />
        <circle cx="150" cy="158" r="26" fill="#38BDF8" stroke="#0284C7" strokeWidth="6" />
        <polygon points="106,184 70,236 106,226" fill="#FACC15" />
        <polygon points="194,184 230,236 194,226" fill="#FACC15" />
        <polygon points="126,226 174,226 150,282" fill="#FB923C" />
      </>
    ),
  },
  {
    id: 'pz-6',
    title: 'Taman Bunga',
    bg: '#E0F2FE',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#BAE6FD" />
        <path d="M0,210 Q150,170 300,210 V300 H0 Z" fill="#4ADE80" />
        <path d="M90,230 V140" stroke="#15803D" strokeWidth="8" />
        <circle cx="90" cy="108" r="24" fill="#F472B6" />
        <circle cx="62" cy="130" r="24" fill="#FB7185" />
        <circle cx="118" cy="130" r="24" fill="#FB7185" />
        <circle cx="90" cy="134" r="20" fill="#FACC15" />
        <path d="M210,236 V150" stroke="#15803D" strokeWidth="8" />
        <circle cx="210" cy="122" r="22" fill="#C084FC" />
        <circle cx="186" cy="144" r="22" fill="#A855F7" />
        <circle cx="234" cy="144" r="22" fill="#A855F7" />
        <circle cx="210" cy="144" r="18" fill="#FDE047" />
      </>
    ),
  },
  {
    id: 'pz-7',
    title: 'Mobil Biru',
    bg: '#FEF9C3',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#BAE6FD" />
        <rect y="218" width="300" height="82" fill="#64748B" />
        <rect x="20" y="252" width="60" height="10" rx="5" fill="#FDE047" />
        <rect x="120" y="252" width="60" height="10" rx="5" fill="#FDE047" />
        <rect x="220" y="252" width="60" height="10" rx="5" fill="#FDE047" />
        <path d="M72,150 L96,94 H204 L228,150 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="6" />
        <rect x="34" y="146" width="232" height="68" rx="28" fill="#38BDF8" stroke="#0369A1" strokeWidth="6" />
        <circle cx="92" cy="216" r="30" fill="#1E293B" />
        <circle cx="92" cy="216" r="14" fill="#F1F5F9" />
        <circle cx="208" cy="216" r="30" fill="#1E293B" />
        <circle cx="208" cy="216" r="14" fill="#F1F5F9" />
      </>
    ),
  },
  {
    id: 'pz-8',
    title: 'Ikan Bawah Laut',
    bg: '#0EA5E9',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#0284C7" />
        <rect y="246" width="300" height="54" fill="#FDE68A" />
        <polygon points="196,148 264,96 264,200" fill="#FB923C" />
        <ellipse cx="134" cy="148" rx="84" ry="56" fill="#FACC15" stroke="#EA580C" strokeWidth="5" />
        <circle cx="88" cy="134" r="10" fill="#1E293B" />
        <circle cx="84" cy="130" r="3.5" fill="#FFFFFF" />
        <path d="M68,162 Q86,178 106,162" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        <circle cx="48" cy="84" r="12" fill="#BAE6FD" opacity="0.7" />
        <circle cx="62" cy="52" r="16" fill="#BAE6FD" opacity="0.7" />
      </>
    ),
  },
  {
    id: 'pz-9',
    title: 'Es Krim Pelangi',
    bg: '#FCE7F3',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#FCE7F3" />
        <polygon points="94,148 206,148 150,278" fill="#F59E0B" stroke="#B45309" strokeWidth="5" />
        <circle cx="114" cy="136" r="42" fill="#FB7185" />
        <circle cx="186" cy="136" r="42" fill="#38BDF8" />
        <circle cx="150" cy="96" r="44" fill="#FDE047" />
        <circle cx="150" cy="44" r="14" fill="#EF4444" />
        <circle cx="136" cy="92" r="6" fill="#1E293B" />
        <circle cx="164" cy="92" r="6" fill="#1E293B" />
        <path d="M140,106 Q150,116 160,106" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: 'pz-10',
    title: 'Kelinci & Wortel',
    bg: '#ECFDF5',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#DBEAFE" />
        <rect y="210" width="300" height="90" fill="#4ADE80" />
        <ellipse cx="118" cy="78" rx="18" ry="48" fill="#FFFFFF" stroke="#F472B6" strokeWidth="5" />
        <ellipse cx="182" cy="78" rx="18" ry="48" fill="#FFFFFF" stroke="#F472B6" strokeWidth="5" />
        <circle cx="150" cy="150" r="62" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="4" />
        <circle cx="128" cy="142" r="8" fill="#1E293B" />
        <circle cx="172" cy="142" r="8" fill="#1E293B" />
        <circle cx="150" cy="156" r="7" fill="#FB7185" />
        <polygon points="222,190 272,220 242,268" fill="#FB923C" />
        <circle cx="256" cy="182" r="14" fill="#22C55E" />
      </>
    ),
  },
  // Levels 11-20 (3x3 unique themed illustrations)
  {
    id: 'pz-11',
    title: 'Kapal Laut Ceria',
    bg: '#E0F2FE',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#BAE6FD" />
        <circle cx="240" cy="60" r="30" fill="#FDE047" />
        <path d="M148,46 L148,186" stroke="#78350F" strokeWidth="10" strokeLinecap="round" />
        <polygon points="144,54 64,174 144,174" fill="#FB7185" />
        <polygon points="154,74 230,174 154,174" fill="#FACC15" />
        <path d="M44,186 H256 L224,242 H76 Z" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="4" />
        <circle cx="114" cy="214" r="10" fill="#FEF08A" />
        <circle cx="150" cy="214" r="10" fill="#FEF08A" />
        <circle cx="186" cy="214" r="10" fill="#FEF08A" />
        <path d="M0,240 Q50,224 100,240 T200,240 T300,240 V300 H0 Z" fill="#0284C7" />
      </>
    ),
  },
  {
    id: 'pz-12',
    title: 'Rumah Taman',
    bg: '#DCFCE7',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#BAE6FD" />
        <rect y="220" width="300" height="80" fill="#4ADE80" />
        <rect x="200" y="64" width="24" height="54" fill="#FB923C" />
        <polygon points="44,148 150,54 256,148" fill="#FB7185" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="68" y="148" width="164" height="106" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="4" />
        <rect x="128" y="184" width="44" height="70" rx="6" fill="#FB923C" />
        <rect x="82" y="172" width="32" height="32" rx="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="186" y="172" width="32" height="32" rx="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="3" />
      </>
    ),
  },
  {
    id: 'pz-13',
    title: 'Kereta Ceria',
    bg: '#FEF3C7',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#E0F2FE" />
        <rect y="232" width="300" height="68" fill="#94A3B8" />
        <rect x="66" y="62" width="32" height="44" rx="6" fill="#FACC15" />
        <circle cx="82" cy="40" r="16" fill="#FFFFFF" opacity="0.85" />
        <circle cx="106" cy="24" r="12" fill="#FFFFFF" opacity="0.7" />
        <rect x="160" y="76" width="90" height="124" rx="14" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="44" y="106" width="122" height="94" rx="14" fill="#EF4444" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="178" y="96" width="54" height="42" rx="8" fill="#BAE6FD" />
        <circle cx="82" cy="212" r="26" fill="#1E293B" />
        <circle cx="82" cy="212" r="10" fill="#FACC15" />
        <circle cx="146" cy="212" r="26" fill="#1E293B" />
        <circle cx="146" cy="212" r="10" fill="#FACC15" />
        <circle cx="218" cy="206" r="32" fill="#1E293B" />
        <circle cx="218" cy="206" r="12" fill="#FACC15" />
      </>
    ),
  },
  {
    id: 'pz-14',
    title: 'Lebah & Madu',
    bg: '#FEF9C3',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#FEF9C3" />
        <ellipse cx="122" cy="96" rx="34" ry="44" fill="#BAE6FD" stroke="#38BDF8" strokeWidth="4" />
        <ellipse cx="182" cy="96" rx="34" ry="44" fill="#BAE6FD" stroke="#38BDF8" strokeWidth="4" />
        <ellipse cx="150" cy="170" rx="86" ry="60" fill="#FACC15" stroke="#1E293B" strokeWidth="5" />
        <rect x="128" y="114" width="20" height="112" rx="8" fill="#1E293B" />
        <rect x="166" y="116" width="20" height="108" rx="8" fill="#1E293B" />
        <circle cx="94" cy="160" r="10" fill="#1E293B" />
        <circle cx="90" cy="156" r="3" fill="#FFFFFF" />
        <path d="M84,182 Q98,194 112,182" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        <circle cx="242" cy="242" r="24" fill="#F472B6" />
        <circle cx="242" cy="242" r="10" fill="#FDE047" />
      </>
    ),
  },
  {
    id: 'pz-15',
    title: 'Gajah Biru',
    bg: '#E0E7FF',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#E0E7FF" />
        <rect y="228" width="300" height="72" fill="#86EFAC" />
        <ellipse cx="72" cy="134" rx="44" ry="62" fill="#93C5FD" stroke="#3B82F6" strokeWidth="4" />
        <ellipse cx="228" cy="134" rx="44" ry="62" fill="#93C5FD" stroke="#3B82F6" strokeWidth="4" />
        <circle cx="150" cy="142" r="74" fill="#60A5FA" stroke="#2563EB" strokeWidth="4" />
        <path d="M136,162 C136,216 174,234 196,214 C206,204 196,190 184,196 C174,202 162,192 162,162 Z" fill="#60A5FA" stroke="#2563EB" strokeWidth="4" />
        <circle cx="122" cy="128" r="9" fill="#1E293B" />
        <circle cx="178" cy="128" r="9" fill="#1E293B" />
        <circle cx="104" cy="148" r="10" fill="#F472B6" opacity="0.6" />
        <circle cx="196" cy="148" r="10" fill="#F472B6" opacity="0.6" />
      </>
    ),
  },
  {
    id: 'pz-16',
    title: 'Kupu-Kupu Taman',
    bg: '#F3E8FF',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#F3E8FF" />
        <ellipse cx="94" cy="116" rx="56" ry="60" fill="#C084FC" stroke="#7E22CE" strokeWidth="4" />
        <ellipse cx="206" cy="116" rx="56" ry="60" fill="#C084FC" stroke="#7E22CE" strokeWidth="4" />
        <ellipse cx="104" cy="204" rx="42" ry="48" fill="#F472B6" stroke="#DB2777" strokeWidth="4" />
        <ellipse cx="196" cy="204" rx="42" ry="48" fill="#F472B6" stroke="#DB2777" strokeWidth="4" />
        <circle cx="88" cy="112" r="18" fill="#FDE047" />
        <circle cx="212" cy="112" r="18" fill="#FDE047" />
        <rect x="136" y="82" width="28" height="148" rx="14" fill="#FACC15" stroke="#1E293B" strokeWidth="4" />
        <circle cx="144" cy="104" r="4" fill="#1E293B" />
        <circle cx="156" cy="104" r="4" fill="#1E293B" />
      </>
    ),
  },
  {
    id: 'pz-17',
    title: 'Bulan & Bintang',
    bg: '#1E293B',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#1E1B4B" />
        <circle cx="54" cy="60" r="6" fill="#FFFFFF" />
        <circle cx="246" cy="220" r="8" fill="#FFFFFF" />
        <circle cx="72" cy="236" r="10" fill="#38BDF8" />
        <path
          d="M174,46 C100,46 48,100 48,160 C48,224 104,268 176,258 C128,242 108,200 108,154 C108,106 130,66 174,46 Z"
          fill="#FDE047"
          stroke="#F59E0B"
          strokeWidth="5"
        />
        <polygon
          points="214,92 228,124 262,128 236,152 242,186 214,170 186,186 192,152 166,128 200,124"
          fill="#FACC15"
          stroke="#FFFFFF"
          strokeWidth="4"
        />
        <circle cx="84" cy="146" r="7" fill="#1E293B" />
        <path d="M74,168 Q88,180 100,166" fill="none" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: 'pz-18',
    title: 'Semangka Segar',
    bg: '#ECFDF5',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#ECFDF5" />
        <path d="M24,110 A126,126 0 0,0 276,110 Z" fill="#22C55E" stroke="#15803D" strokeWidth="5" />
        <path d="M44,110 A106,106 0 0,0 256,110 Z" fill="#FFFFFF" />
        <path d="M56,110 A94,94 0 0,0 244,110 Z" fill="#FB7185" />
        <ellipse cx="106" cy="144" rx="6" ry="10" fill="#1E293B" />
        <ellipse cx="150" cy="166" rx="6" ry="10" fill="#1E293B" />
        <ellipse cx="194" cy="144" rx="6" ry="10" fill="#1E293B" />
        <circle cx="128" cy="134" r="5" fill="#1E293B" />
        <circle cx="172" cy="134" r="5" fill="#1E293B" />
      </>
    ),
  },
  {
    id: 'pz-19',
    title: 'Pesawat Awan',
    bg: '#BAE6FD',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#7DD3FC" />
        <ellipse cx="74" cy="236" rx="48" ry="26" fill="#FFFFFF" />
        <ellipse cx="228" cy="70" rx="46" ry="24" fill="#FFFFFF" />
        <polygon points="120,134 168,54 202,54 166,134" fill="#FACC15" />
        <polygon points="120,174 166,174 202,246 168,246" fill="#FACC15" />
        <polygon points="222,130 266,76 272,130" fill="#EF4444" />
        <rect x="34" y="124" width="234" height="58" rx="29" fill="#FFFFFF" stroke="#0284C7" strokeWidth="5" />
        <circle cx="96" cy="152" r="12" fill="#38BDF8" />
        <circle cx="136" cy="152" r="12" fill="#38BDF8" />
        <circle cx="176" cy="152" r="12" fill="#38BDF8" />
      </>
    ),
  },
  {
    id: 'pz-20',
    title: 'Piala Juara',
    bg: '#FEF3C7',
    renderSvgContent: () => (
      <>
        <rect width="300" height="300" fill="#FEF3C7" />
        <path d="M84,96 H52 C44,138 66,162 94,162" fill="none" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" />
        <path d="M216,96 H248 C256,138 234,162 206,162" fill="none" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" />
        <path d="M82,72 H218 V142 C218,186 186,208 150,208 C114,208 82,186 82,142 Z" fill="#FACC15" stroke="#D97706" strokeWidth="5" />
        <rect x="134" y="206" width="32" height="34" fill="#F59E0B" />
        <rect x="98" y="238" width="104" height="28" rx="10" fill="#B45309" />
        <circle cx="126" cy="128" r="9" fill="#1E293B" />
        <circle cx="174" cy="128" r="9" fill="#1E293B" />
        <path d="M134,152 Q150,168 166,152" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        <polygon points="150,26 158,46 180,46 162,58 168,78 150,66 132,78 138,58 120,46 142,46" fill="#FB7185" />
      </>
    ),
  },
];
