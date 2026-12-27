import React from 'react';
import { AvatarId } from '../types';

interface KawaiiMenuIconProps {
  name: 'pulau' | 'profil' | 'hadiah' | 'sertifikat' | 'pengaturan' | 'home';
  avatar?: AvatarId;
  size?: number;
}

/**
 * Kawaii cute glossy picture icons for Navigation Rail, Bottom Bar, and Home button.
 */
export const KawaiiMenuIcon: React.FC<KawaiiMenuIconProps> = ({
  name,
  avatar = 'boy',
  size = 32,
}) => {
  if (name === 'profil') {
    const src =
      avatar === 'girl'
        ? '/src/assets/images/avatar_muslim_girl_1798389526477.jpg'
        : '/src/assets/images/avatar_muslim_boy_1798389527196.jpg';
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        style={{ width: size, height: size }}
        className="rounded-xl object-cover border-2 border-white shadow-sm shrink-0"
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-xs"
    >
      {name === 'pulau' && (
        <g>
          <circle cx="32" cy="32" r="28" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="46" cy="18" r="7" fill="#FDE047" stroke="#F59E0B" strokeWidth="2" />
          <path d="M8 42 Q32 28 56 42 L56 54 Q32 62 8 54 Z" fill="#38BDF8" />
          <path d="M16 40 C16 27, 48 27, 48 40 Z" fill="#4ADE80" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M32 30 Q30 20 26 16" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M26 16 Q18 14 15 20 M26 16 Q25 9 32 10 M26 16 Q34 15 35 21" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" />
          <circle cx="28" cy="35" r="1.9" fill="#1E293B" />
          <circle cx="36" cy="35" r="1.9" fill="#1E293B" />
          <circle cx="25" cy="38" r="2" fill="#FB7185" opacity="0.7" />
          <circle cx="39" cy="38" r="2" fill="#FB7185" opacity="0.7" />
          <path d="M30 37.5 Q32 39.5 34 37.5" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      {name === 'hadiah' && (
        <g>
          <rect x="13" y="27" width="38" height="26" rx="7" fill="#FB7185" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="10" y="20" width="44" height="10" rx="5" fill="#F43F5E" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="28" y="20" width="8" height="33" fill="#FDE047" stroke="#1E293B" strokeWidth="2" />
          <path d="M32 20 C24 10, 14 14, 20 20 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M32 20 C40 10, 50 14, 44 20 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="22" cy="40" r="2.2" fill="#1E293B" />
          <circle cx="42" cy="40" r="2.2" fill="#1E293B" />
          <circle cx="19" cy="44" r="2.5" fill="#FDE047" opacity="0.75" />
          <circle cx="45" cy="44" r="2.5" fill="#FDE047" opacity="0.75" />
        </g>
      )}

      {name === 'sertifikat' && (
        <g>
          <rect x="14" y="13" width="36" height="40" rx="7" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M21 23 H43 M21 31 H43" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <polygon
            points="32,34 35,40 42,41 37,46 38,52 32,49 26,52 27,46 22,41 29,40"
            fill="#FACC15"
            stroke="#1E293B"
            strokeWidth="2"
          />
          <circle cx="26" cy="18" r="1.7" fill="#1E293B" />
          <circle cx="38" cy="18" r="1.7" fill="#1E293B" />
          <circle cx="22" cy="20" r="2" fill="#FB7185" opacity="0.65" />
          <circle cx="42" cy="20" r="2" fill="#FB7185" opacity="0.65" />
        </g>
      )}

      {name === 'pengaturan' && (
        <g>
          <circle cx="32" cy="32" r="19" fill="#C084FC" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="32" cy="10" r="5" fill="#C084FC" stroke="#1E293B" strokeWidth="2" />
          <circle cx="32" cy="54" r="5" fill="#C084FC" stroke="#1E293B" strokeWidth="2" />
          <circle cx="10" cy="32" r="5" fill="#C084FC" stroke="#1E293B" strokeWidth="2" />
          <circle cx="54" cy="32" r="5" fill="#C084FC" stroke="#1E293B" strokeWidth="2" />
          <circle cx="32" cy="32" r="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="28" cy="31" r="2" fill="#1E293B" />
          <circle cx="36" cy="31" r="2" fill="#1E293B" />
          <circle cx="25" cy="34.5" r="2.2" fill="#FB7185" opacity="0.7" />
          <circle cx="39" cy="34.5" r="2.2" fill="#FB7185" opacity="0.7" />
          <path d="M29.5 35 Q32 37.5 34.5 35" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {name === 'home' && (
        <g>
          <rect x="16" y="30" width="32" height="22" rx="5" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2.5" />
          <polygon points="10,32 32,12 54,32" fill="#FB7185" stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="27" y="38" width="10" height="14" rx="3" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
          <circle cx="22" cy="39" r="2" fill="#1E293B" />
          <circle cx="42" cy="39" r="2" fill="#1E293B" />
          <circle cx="20" cy="43" r="2" fill="#FB7185" opacity="0.7" />
          <circle cx="44" cy="43" r="2" fill="#FB7185" opacity="0.7" />
        </g>
      )}
    </svg>
  );
};

interface KawaiiIslandIconProps {
  islandId: number;
  size?: number;
}

/**
 * 20 super-cute kawaii glossy 3D-styled illustrations with sparkling star eyes,
 * rosy cheeks, adorable buddies, and tiny sparkles for every single learning island.
 */
export const KawaiiIslandIcon: React.FC<KawaiiIslandIconProps> = ({
  islandId,
  size = 56,
}) => {
  const renderFace = (cx: number, cy: number, spread = 6) => (
    <g>
      <circle cx={cx - spread} cy={cy} r="2.5" fill="#1E293B" />
      <circle cx={cx - spread - 0.7} cy={cy - 0.8} r="1" fill="#FFFFFF" />
      <circle cx={cx - spread + 0.7} cy={cy + 0.6} r="0.5" fill="#FFFFFF" />
      <circle cx={cx + spread} cy={cy} r="2.5" fill="#1E293B" />
      <circle cx={cx + spread - 0.7} cy={cy - 0.8} r="1" fill="#FFFFFF" />
      <circle cx={cx + spread + 0.7} cy={cy + 0.6} r="0.5" fill="#FFFFFF" />
      <ellipse cx={cx - spread - 2.8} cy={cy + 3.2} rx="2.8" ry="1.8" fill="#FB7185" opacity="0.75" />
      <ellipse cx={cx + spread + 2.8} cy={cy + 3.2} rx="2.8" ry="1.8" fill="#FB7185" opacity="0.75" />
      <path
        d={`M${cx - 3.2},${cy + 3.4} Q${cx},${cy + 6.8} ${cx + 3.2},${cy + 3.4}`}
        fill="none"
        stroke="#1E293B"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </g>
  );

  const renderSparkles = (color1 = '#FDE047', color2 = '#F472B6') => (
    <g>
      <path d="M12 12 L13.2 15 L16 16 L13.2 17 L12 20 L10.8 17 L8 16 L10.8 15 Z" fill={color1} />
      <circle cx="53" cy="14" r="2.4" fill={color2} />
      <circle cx="55" cy="48" r="2" fill={color1} />
    </g>
  );

  const renderArtwork = () => {
    switch (islandId) {
      case 1: // Mewarnai Ceria
        return (
          <g>
            {renderSparkles('#F472B6', '#38BDF8')}
            <path
              d="M32 12 C18 12, 10 22, 10 34 C10 45, 20 52, 31 52 C37 52, 40 48, 37 44 C35 41, 38 38, 43 38 C50 38, 54 32, 54 26 C54 17, 44 12, 32 12 Z"
              fill="#FEF3C7"
              stroke="#1E293B"
              strokeWidth="2.4"
            />
            <circle cx="20" cy="24" r="4.2" fill="#FB7185" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="31" cy="19" r="4.2" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="42" cy="23" r="4.2" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="19" cy="36" r="4.2" fill="#4ADE80" stroke="#FFFFFF" strokeWidth="1" />
            {/* Cute Paint Brush */}
            <path d="M44 40 L54 28" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M41 44 C40 40, 44 38, 46 41 C45 45, 42 46, 41 44 Z" fill="#A855F7" stroke="#1E293B" strokeWidth="1.5" />
            {renderFace(31, 34, 5)}
          </g>
        );
      case 2: // Petualangan Labirin
        return (
          <g>
            {renderSparkles('#FACC15', '#38BDF8')}
            <circle cx="32" cy="33" r="21" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.4" />
            <circle cx="32" cy="11" r="4" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
            <circle cx="32" cy="33" r="15.5" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2" />
            <polygon points="32,20 35.5,33 32,31 28.5,33" fill="#FB7185" stroke="#1E293B" strokeWidth="1.5" />
            <polygon points="32,46 35.5,33 32,35 28.5,33" fill="#38BDF8" stroke="#1E293B" strokeWidth="1.5" />
            {renderFace(32, 33, 8)}
          </g>
        );
      case 3: // Mengenal Huruf ABC
        return (
          <g>
            {renderSparkles('#FB7185', '#FACC15')}
            <rect x="10" y="17" width="25" height="25" rx="7" fill="#FDE047" stroke="#1E293B" strokeWidth="2.4" />
            <rect x="28" y="25" width="25" height="25" rx="7" fill="#FB7185" stroke="#1E293B" strokeWidth="2.4" />
            <text x="22" y="33" textAnchor="middle" fill="#1E293B" fontSize="14" fontWeight="800">A</text>
            <text x="41" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">B</text>
            <circle cx="35" cy="44" r="1.4" fill="#1E293B" />
            <circle cx="46" cy="44" r="1.4" fill="#1E293B" />
            <path d="M38.5 45.5 Q40.5 47.5 42.5 45.5" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        );
      case 4: // Dunia Angka
        return (
          <g>
            {renderSparkles('#4ADE80', '#38BDF8')}
            <rect x="10" y="16" width="24" height="24" rx="7" fill="#4ADE80" stroke="#1E293B" strokeWidth="2.4" />
            <rect x="29" y="25" width="24" height="24" rx="7" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.4" />
            <text x="22" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">1</text>
            <text x="41" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">2</text>
            <circle cx="36" cy="44" r="1.4" fill="#1E293B" />
            <circle cx="46" cy="44" r="1.4" fill="#1E293B" />
            <path d="M39 45.5 Q41 47.5 43 45.5" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        );
      case 5: // Tebak Gambar
        return (
          <g>
            {renderSparkles('#C084FC', '#FACC15')}
            <rect x="24" y="11" width="16" height="6" rx="3" fill="#A855F7" stroke="#1E293B" strokeWidth="2.2" />
            <rect x="10" y="16" width="44" height="34" rx="10" fill="#C084FC" stroke="#1E293B" strokeWidth="2.4" />
            <circle cx="32" cy="33" r="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="32" cy="33" r="8.5" fill="#E0F2FE" />
            <circle cx="45" cy="23" r="3" fill="#FDE047" />
            {renderFace(32, 33, 4.5)}
          </g>
        );
      case 6: // Menebalkan Garis
        return (
          <g>
            {renderSparkles('#FB923C', '#F472B6')}
            <g transform="rotate(-25 32 32)">
              <rect x="23" y="14" width="18" height="32" rx="5" fill="#FACC15" stroke="#1E293B" strokeWidth="2.4" />
              <rect x="23" y="11" width="18" height="8" rx="3.5" fill="#FB7185" stroke="#1E293B" strokeWidth="2.2" />
              <polygon points="23,46 41,46 32,57" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.2" />
              <polygon points="29.5,53 34.5,53 32,57" fill="#1E293B" />
            </g>
            {renderFace(32, 31, 4.5)}
          </g>
        );
      case 7: // Huruf Hijaiyah
        return (
          <g>
            {renderSparkles('#FDE047', '#2DD4BF')}
            <rect x="14" y="25" width="7" height="26" rx="3" fill="#F9A8D4" stroke="#1E293B" strokeWidth="2" />
            <rect x="43" y="25" width="7" height="26" rx="3" fill="#F9A8D4" stroke="#1E293B" strokeWidth="2" />
            <path d="M18 31 C18 15, 46 15, 46 31 Z" fill="#2DD4BF" stroke="#1E293B" strokeWidth="2.4" />
            <rect x="17" y="31" width="30" height="20" rx="5" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2.4" />
            <circle cx="32" cy="14" r="3.5" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
            {renderFace(32, 39, 5.5)}
          </g>
        );
      case 8: // Berhitung Cerdas
        return (
          <g>
            {renderSparkles('#FDE047', '#60A5FA')}
            <rect x="13" y="13" width="38" height="38" rx="12" fill="#60A5FA" stroke="#1E293B" strokeWidth="2.4" />
            <path d="M32 20 V44 M20 32 H44" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
            <path d="M32 20 V44 M20 32 H44" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
            {renderFace(32, 32, 5.5)}
          </g>
        );
      case 9: // Puzzle Ceria
        return (
          <g>
            {renderSparkles('#FACC15', '#F472B6')}
            <path
              d="M15 19 H26 C26 12, 38 12, 38 19 H47 V28 C54 28, 54 40, 47 40 V49 H15 Z"
              fill="#F472B6"
              stroke="#1E293B"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <ellipse cx="22" cy="24" rx="3" ry="1.8" fill="#FFFFFF" opacity="0.55" />
            {renderFace(31, 34, 5.8)}
          </g>
        );
      case 10: // Mengenal Warna
        return (
          <g>
            {renderSparkles('#FACC15', '#38BDF8')}
            <path d="M12 42 A20 20 0 0 1 52 42" fill="none" stroke="#FB7185" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M17 42 A15 15 0 0 1 47 42" fill="none" stroke="#FACC15" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M22 42 A10 10 0 0 1 42 42" fill="none" stroke="#38BDF8" strokeWidth="5.5" strokeLinecap="round" />
            <ellipse cx="17" cy="44" rx="8" ry="5.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
            <ellipse cx="47" cy="44" rx="8" ry="5.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
            {renderFace(32, 34, 4.5)}
          </g>
        );
      case 11: // Mengenal Bentuk
        return (
          <g>
            {renderSparkles('#F472B6', '#38BDF8')}
            <polygon
              points="32,10 38.5,23.5 53,25.5 42.5,35.5 45,50 32,43 19,50 21.5,35.5 11,25.5 25.5,23.5"
              fill="#FACC15"
              stroke="#1E293B"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {renderFace(32, 32, 5.2)}
          </g>
        );
      case 12: // Memori Gambar
        return (
          <g>
            {renderSparkles('#34D399', '#FB7185')}
            <rect x="11" y="17" width="24" height="33" rx="7" fill="#34D399" stroke="#1E293B" strokeWidth="2.4" />
            <rect x="28" y="13" width="24" height="33" rx="7" fill="#FDE047" stroke="#1E293B" strokeWidth="2.4" />
            <path d="M37 22 Q40 19 43 22" stroke="#FB7185" strokeWidth="2.5" strokeLinecap="round" />
            {renderFace(40, 29, 4.5)}
          </g>
        );
      case 13: // Dunia Hewan
        return (
          <g>
            {renderSparkles('#FDE047', '#FB923C')}
            <circle cx="32" cy="34" r="20" fill="#FB923C" stroke="#1E293B" strokeWidth="2.4" />
            <circle cx="18" cy="19" r="6.5" fill="#FBBF24" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="46" cy="19" r="6.5" fill="#FBBF24" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="32" cy="34" r="14.5" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2" />
            <polygon points="30,36 34,36 32,38.5" fill="#FB7185" />
            {renderFace(32, 32, 5.5)}
          </g>
        );
      case 14: // Kebiasaan Baik
        return (
          <g>
            {renderSparkles('#FB7185', '#FACC15')}
            <circle cx="32" cy="33" r="21" fill="#FDE047" stroke="#1E293B" strokeWidth="2.4" />
            <path d="M20 29 Q23.5 24 27 29" stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <path d="M37 29 Q40.5 24 44 29" stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <ellipse cx="19" cy="35" rx="3.5" ry="2.2" fill="#FB7185" opacity="0.75" />
            <ellipse cx="45" cy="35" rx="3.5" ry="2.2" fill="#FB7185" opacity="0.75" />
            <path d="M25 36 Q32 44 39 36" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            <path d="M47 16 C47 13, 51 12, 52 15 C53 12, 57 13, 57 16 C57 19, 52 22, 52 22 C52 22, 47 19, 47 16 Z" fill="#FB7185" />
          </g>
        );
      case 15: // Belajar Membaca
        return (
          <g>
            {renderSparkles('#FDE047', '#C084FC')}
            <rect x="11" y="16" width="42" height="35" rx="8" fill="#C084FC" stroke="#1E293B" strokeWidth="2.4" />
            <rect x="16" y="21" width="32" height="25" rx="4.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
            <path d="M32 21 V46" stroke="#CBD5E1" strokeWidth="2.2" />
            {renderFace(32, 33, 6.2)}
          </g>
        );
      case 16: // Belajar Menulis
        return (
          <g>
            {renderSparkles('#F472B6', '#38BDF8')}
            <rect x="12" y="14" width="34" height="39" rx="7" fill="#FCE7F3" stroke="#1E293B" strokeWidth="2.4" />
            <path d="M19 24 H37 M19 32 H34" stroke="#F472B6" strokeWidth="3" strokeLinecap="round" />
            <path d="M39 47 L52 25 L56 29 L43 51 L37 53 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
            {renderFace(27, 41, 4.5)}
          </g>
        );
      case 17: // Buah dan Sayur
        return (
          <g>
            {renderSparkles('#4ADE80', '#FDE047')}
            <path d="M32 18 V11" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M32 16 C36 9, 45 11, 43 18 Z" fill="#4ADE80" stroke="#1E293B" strokeWidth="2" />
            <path
              d="M32 20 C21 15, 13 24, 15 36 C17 48, 25 53, 32 49 C39 53, 47 48, 49 36 C51 24, 43 15, 32 20 Z"
              fill="#FB7185"
              stroke="#1E293B"
              strokeWidth="2.4"
            />
            <ellipse cx="22" cy="26" rx="2.6" ry="4" transform="rotate(-20 22 26)" fill="#FFFFFF" opacity="0.55" />
            {renderFace(32, 35, 5.5)}
          </g>
        );
      case 18: // Mengenal Kendaraan
        return (
          <g>
            {renderSparkles('#FACC15', '#38BDF8')}
            <path d="M18 32 L23 19 H41 L46 32 Z" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
            <rect x="10" y="30" width="44" height="16" rx="7.5" fill="#60A5FA" stroke="#1E293B" strokeWidth="2.4" />
            <circle cx="20" cy="46" r="6" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            <circle cx="20" cy="46" r="2.2" fill="#FFFFFF" />
            <circle cx="44" cy="46" r="6" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            <circle cx="44" cy="46" r="2.2" fill="#FFFFFF" />
            <circle cx="15" cy="36" r="2.4" fill="#FDE047" />
            <circle cx="49" cy="36" r="2.4" fill="#FDE047" />
            {renderFace(32, 36, 5)}
          </g>
        );
      case 19: // Alam & Lingkungan
        return (
          <g>
            {renderSparkles('#4ADE80', '#FACC15')}
            <circle cx="32" cy="33" r="21" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.4" />
            <path d="M18 24 C24 18, 32 22, 29 30 C26 36, 16 34, 18 24 Z" fill="#4ADE80" />
            <path d="M36 22 C44 20, 49 29, 44 37 C38 42, 33 34, 36 22 Z" fill="#4ADE80" />
            <path d="M32 12 C28 6, 36 4, 35 12 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="1.8" />
            {renderFace(32, 34, 6)}
          </g>
        );
      case 20: // Nilai-Nilai Islami
      default:
        return (
          <g>
            {renderSparkles('#F472B6', '#FDE047')}
            <path
              d="M39 14 C24 14, 14 24, 14 35 C14 47, 26 54, 40 50 C30 47, 25 39, 25 32 C25 23, 30 17, 39 14 Z"
              fill="#FDE047"
              stroke="#1E293B"
              strokeWidth="2.4"
            />
            <polygon
              points="44,19 46.2,24.5 52,25.5 47.5,29 48.8,35 44,31.8 39.2,35 40.5,29 36,25.5 41.8,24.5"
              fill="#FACC15"
              stroke="#1E293B"
              strokeWidth="1.9"
            />
            {renderFace(21, 34, 3.2)}
          </g>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-sm"
    >
      <circle cx="32" cy="32" r="30" fill="#FFFFFF" fillOpacity="0.94" />
      <path d="M14 19 A22 22 0 0 1 46 14" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
      {renderArtwork()}
    </svg>
  );
};
