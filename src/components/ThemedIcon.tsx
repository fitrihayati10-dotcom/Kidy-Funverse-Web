import React, { useId } from 'react';

interface ThemedIconProps {
  theme: string;
  color?: string;
  size?: number;
  className?: string;
}

/**
 * Premium glossy, vibrant full-color kawaii SVG illustration library.
 * Every animal, fruit, veggie, vehicle, Islamic symbol, and object has its own
 * distinct bespoke artwork with gradients, sparkling eyes, rosy cheeks, and shine.
 */
export const ThemedIcon: React.FC<ThemedIconProps> = ({
  theme,
  color = '#38BDF8',
  size = 48,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');

  const kawaiiFace = (cx: number, cy: number, spread = 5.5, scale = 1) => (
    <g transform={`translate(${cx}, ${cy}) scale(${scale}) translate(${-cx}, ${-cy})`}>
      <circle cx={cx - spread} cy={cy} r="2.4" fill="#1E293B" />
      <circle cx={cx - spread - 0.7} cy={cy - 0.8} r="0.95" fill="#FFFFFF" />
      <circle cx={cx - spread + 0.6} cy={cy + 0.6} r="0.45" fill="#FFFFFF" />
      <circle cx={cx + spread} cy={cy} r="2.4" fill="#1E293B" />
      <circle cx={cx + spread - 0.7} cy={cy - 0.8} r="0.95" fill="#FFFFFF" />
      <circle cx={cx + spread + 0.6} cy={cy + 0.6} r="0.45" fill="#FFFFFF" />
      <ellipse cx={cx - spread - 2.6} cy={cy + 3} rx="2.7" ry="1.7" fill="#FB7185" opacity="0.8" />
      <ellipse cx={cx + spread + 2.6} cy={cy + 3} rx="2.7" ry="1.7" fill="#FB7185" opacity="0.8" />
      <path
        d={`M${cx - 3},${cy + 3.2} Q${cx},${cy + 6.4} ${cx + 3},${cy + 3.2}`}
        fill="none"
        stroke="#1E293B"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </g>
  );

  const renderArt = () => {
    switch (theme) {
      case 'masjid':
      case 'mosque':
        return (
          <g>
            <rect x="13" y="23" width="6.5" height="22" rx="3" fill="#F9A8D4" stroke="#1E293B" strokeWidth="2.2" />
            <rect x="44.5" y="23" width="6.5" height="22" rx="3" fill="#F9A8D4" stroke="#1E293B" strokeWidth="2.2" />
            <path d="M13 24 C13 19, 19.5 19, 19.5 24 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
            <path d="M44.5 24 C44.5 19, 51 19, 51 24 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
            <path d="M21 28 C21 15, 43 15, 43 28 Z" fill={`url(#grad-mint-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <path d="M26 22 Q30 18 35 20" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
            <rect x="19" y="28" width="26" height="19" rx="3" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2.3" />
            <path d="M28 47 V39 C28 36, 36 36, 36 39 V47 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
            <rect x="14" y="47" width="36" height="6" rx="3" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="32" cy="13" r="3" fill="#FACC15" stroke="#1E293B" strokeWidth="1.8" />
            {kawaiiFace(32, 32, 5.5, 0.85)}
          </g>
        );

      case 'kucing':
      case 'cat':
        return (
          <g>
            <path d="M17 26 L14 11 L28 19 Z" fill="#FB923C" stroke="#1E293B" strokeWidth="2.3" strokeLinejoin="round" />
            <path d="M47 26 L50 11 L36 19 Z" fill="#FB923C" stroke="#1E293B" strokeWidth="2.3" strokeLinejoin="round" />
            <path d="M18 23 L17 15 L25 20 Z" fill="#FBCFE8" />
            <path d="M46 23 L47 15 L39 20 Z" fill="#FBCFE8" />
            <ellipse cx="32" cy="35" rx="17" ry="15.5" fill={`url(#grad-peach-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <path d="M12 34 H19 M12 38 H19 M45 34 H52 M45 38 H52" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
            <polygon points="30,36 34,36 32,38.5" fill="#FB7185" />
            {kawaiiFace(32, 33, 6.2)}
          </g>
        );

      case 'kelinci':
        return (
          <g>
            <ellipse cx="24" cy="19" rx="5.5" ry="12" transform="rotate(-10 24 19)" fill="#FFF1F2" stroke="#1E293B" strokeWidth="2.3" />
            <ellipse cx="40" cy="19" rx="5.5" ry="12" transform="rotate(10 40 19)" fill="#FFF1F2" stroke="#1E293B" strokeWidth="2.3" />
            <ellipse cx="24" cy="19" rx="2.8" ry="8" transform="rotate(-10 24 19)" fill="#F9A8D4" />
            <ellipse cx="40" cy="19" rx="2.8" ry="8" transform="rotate(10 40 19)" fill="#F9A8D4" />
            <ellipse cx="32" cy="38" rx="16.5" ry="14.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.3" />
            <polygon points="30,38.5 34,38.5 32,41" fill="#FB7185" />
            {kawaiiFace(32, 36, 6)}
          </g>
        );

      case 'gajah':
        return (
          <g>
            <ellipse cx="14" cy="32" rx="9" ry="12" fill="#93C5FD" stroke="#1E293B" strokeWidth="2.3" />
            <ellipse cx="50" cy="32" rx="9" ry="12" fill="#93C5FD" stroke="#1E293B" strokeWidth="2.3" />
            <ellipse cx="14" cy="33" rx="5" ry="7.5" fill="#FBCFE8" />
            <ellipse cx="50" cy="33" rx="5" ry="7.5" fill="#FBCFE8" />
            <circle cx="32" cy="32" r="15.5" fill={`url(#grad-sky-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <path d="M29 36 Q29 48 37 48 Q40 48 39 44 Q35 44 35 36 Z" fill="#60A5FA" stroke="#1E293B" strokeWidth="2.1" strokeLinejoin="round" />
            {kawaiiFace(32, 30, 6)}
          </g>
        );

      case 'jerapah':
        return (
          <g>
            <line x1="25" y1="12" x2="25" y2="19" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
            <line x1="39" y1="12" x2="39" y2="19" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
            <circle cx="25" cy="11" r="3" fill="#B45309" stroke="#1E293B" strokeWidth="1.8" />
            <circle cx="39" cy="11" r="3" fill="#B45309" stroke="#1E293B" strokeWidth="1.8" />
            <ellipse cx="17" cy="24" rx="5" ry="3.5" transform="rotate(-20 17 24)" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
            <ellipse cx="47" cy="24" rx="5" ry="3.5" transform="rotate(20 47 24)" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
            <rect x="25" y="42" width="14" height="12" rx="4" fill="#FDE047" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="32" cy="31" r="15" fill={`url(#grad-gold-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <circle cx="22" cy="24" r="2.5" fill="#B45309" opacity="0.6" />
            <circle cx="41" cy="23" r="2.8" fill="#B45309" opacity="0.6" />
            <ellipse cx="32" cy="38" rx="8.5" ry="5.5" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.8" />
            {kawaiiFace(32, 31, 5.5)}
          </g>
        );

      case 'singa':
        return (
          <g>
            <circle cx="32" cy="33" r="21" fill="#EA580C" stroke="#1E293B" strokeWidth="2.3" strokeDasharray="6 3" />
            <circle cx="32" cy="33" r="19" fill="#F97316" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="19" cy="19" r="5" fill="#FBBF24" stroke="#1E293B" strokeWidth="2" />
            <circle cx="45" cy="19" r="5" fill="#FBBF24" stroke="#1E293B" strokeWidth="2" />
            <circle cx="32" cy="34" r="13.5" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.2" />
            <polygon points="30,36 34,36 32,38.5" fill="#92400E" />
            {kawaiiFace(32, 32, 5.2)}
          </g>
        );

      case 'lebah':
        return (
          <g>
            <ellipse cx="22" cy="19" rx="9" ry="7" transform="rotate(-20 22 19)" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.1" />
            <ellipse cx="42" cy="19" rx="9" ry="7" transform="rotate(20 42 19)" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.1" />
            <ellipse cx="32" cy="36" rx="17" ry="14" fill={`url(#grad-gold-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <path d="M23 23.5 V48.5 M31 22 V50 M39 23.5 V48.5" stroke="#1E293B" strokeWidth="3.8" />
            <ellipse cx="32" cy="36" rx="17" ry="14" fill="none" stroke="#1E293B" strokeWidth="2.3" />
            <polygon points="48,34 55,36 48,38" fill="#1E293B" />
            {kawaiiFace(25, 34, 4.2, 0.9)}
          </g>
        );

      case 'unta':
        return (
          <g>
            <path
              d="M15 44 C15 35, 22 28, 27 33 C30 23, 38 23, 41 33 C45 33, 47 37, 47 44 H15 Z"
              fill={`url(#grad-peach-${uid})`}
              stroke="#1E293B"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path d="M44 37 Q49 24 46 18" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
            <circle cx="46" cy="19" r="7.5" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.2" />
            <rect x="20" y="43" width="4" height="9" rx="2" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
            <rect x="38" y="43" width="4" height="9" rx="2" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
            <circle cx="48" cy="18" r="1.6" fill="#1E293B" />
            <circle cx="45" cy="21" r="1.8" fill="#FB7185" opacity="0.7" />
          </g>
        );

      case 'domba':
        return (
          <g>
            <circle cx="22" cy="25" r="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.1" />
            <circle cx="42" cy="25" r="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.1" />
            <circle cx="17" cy="36" r="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.1" />
            <circle cx="47" cy="36" r="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.1" />
            <circle cx="26" cy="45" r="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.1" />
            <circle cx="38" cy="45" r="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.1" />
            <circle cx="32" cy="21" r="9" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.1" />
            <ellipse cx="32" cy="35" rx="11.5" ry="11" fill="#FDE68A" stroke="#1E293B" strokeWidth="2.2" />
            <ellipse cx="18" cy="32" rx="4.5" ry="2.8" transform="rotate(-25 18 32)" fill="#FBCFE8" stroke="#1E293B" strokeWidth="1.8" />
            <ellipse cx="46" cy="32" rx="4.5" ry="2.8" transform="rotate(25 46 32)" fill="#FBCFE8" stroke="#1E293B" strokeWidth="1.8" />
            {kawaiiFace(32, 34, 4.5, 0.9)}
          </g>
        );

      case 'bebek':
        return (
          <g>
            <circle cx="32" cy="34" r="17" fill={`url(#grad-gold-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <path d="M29 17 Q32 11 36 16" fill="#FACC15" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="32" cy="39" rx="7" ry="4" fill="#FB923C" stroke="#1E293B" strokeWidth="2" />
            {kawaiiFace(32, 30, 6)}
          </g>
        );

      case 'apel':
      case 'apple':
        return (
          <g>
            <path d="M32 17 V10" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M32 15 C36 9, 44 10, 42 17 Z" fill="#4ADE80" stroke="#1E293B" strokeWidth="2" />
            <path
              d="M32 19 C21 14, 13 23, 15 36 C17 48, 25 53, 32 49 C39 53, 47 48, 49 36 C51 23, 43 14, 32 19 Z"
              fill={`url(#grad-coral-${uid})`}
              stroke="#1E293B"
              strokeWidth="2.3"
            />
            <ellipse cx="22" cy="26" rx="2.8" ry="4.8" transform="rotate(-22 22 26)" fill="#FFFFFF" opacity="0.65" />
            {kawaiiFace(32, 34, 5.5)}
          </g>
        );

      case 'semangka':
        return (
          <g>
            <path d="M12 28 A20 20 0 0 0 52 28 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="2.3" />
            <path d="M16 28 A16 16 0 0 0 48 28 Z" fill="#BBF7D0" />
            <path d="M18 28 A14 14 0 0 0 46 28 Z" fill={`url(#grad-coral-${uid})`} stroke="#1E293B" strokeWidth="1.8" />
            <circle cx="24" cy="34" r="1.4" fill="#1E293B" />
            <circle cx="40" cy="34" r="1.4" fill="#1E293B" />
            {kawaiiFace(32, 33, 4.5, 0.8)}
          </g>
        );

      case 'pisang':
        return (
          <g>
            <path
              d="M19 42 C24 49, 44 46, 48 21 C50 15, 44 13, 42 18 C39 33, 27 38, 17 34 C13 33, 14 38, 19 42 Z"
              fill={`url(#grad-gold-${uid})`}
              stroke="#1E293B"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <rect x="44" y="12" width="4" height="5" rx="1.5" fill="#78350F" />
            {kawaiiFace(34, 34, 4.2, 0.8)}
          </g>
        );

      case 'jeruk':
        return (
          <g>
            <path d="M32 16 C37 10, 45 12, 42 19 Z" fill="#4ADE80" stroke="#1E293B" strokeWidth="2" />
            <circle cx="32" cy="35" r="18" fill={`url(#grad-peach-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <ellipse cx="23" cy="26" rx="3.2" ry="2" transform="rotate(-30 23 26)" fill="#FFFFFF" opacity="0.65" />
            {kawaiiFace(32, 35, 5.5)}
          </g>
        );

      case 'stroberi':
        return (
          <g>
            <path d="M22 18 L32 13 L42 18 L36 22 L32 19 L28 22 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
            <path
              d="M18 24 C17 19, 47 19, 46 24 C45 38, 36 52, 32 52 C28 52, 19 38, 18 24 Z"
              fill={`url(#grad-coral-${uid})`}
              stroke="#1E293B"
              strokeWidth="2.3"
            />
            <circle cx="24" cy="40" r="1.2" fill="#FDE047" />
            <circle cx="40" cy="40" r="1.2" fill="#FDE047" />
            <circle cx="32" cy="45" r="1.2" fill="#FDE047" />
            {kawaiiFace(32, 31, 5)}
          </g>
        );

      case 'anggur':
        return (
          <g>
            <path d="M32 16 V10" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            <path d="M32 14 C37 9, 43 11, 41 16 Z" fill="#4ADE80" stroke="#1E293B" strokeWidth="1.8" />
            <circle cx="24" cy="26" r="7.5" fill="#C084FC" stroke="#1E293B" strokeWidth="2.1" />
            <circle cx="40" cy="26" r="7.5" fill="#C084FC" stroke="#1E293B" strokeWidth="2.1" />
            <circle cx="32" cy="24" r="7.5" fill="#A855F7" stroke="#1E293B" strokeWidth="2.1" />
            <circle cx="27" cy="36" r="7.5" fill="#A855F7" stroke="#1E293B" strokeWidth="2.1" />
            <circle cx="37" cy="36" r="7.5" fill="#A855F7" stroke="#1E293B" strokeWidth="2.1" />
            <circle cx="32" cy="45" r="7" fill="#9333EA" stroke="#1E293B" strokeWidth="2.1" />
            {kawaiiFace(32, 32, 4.5, 0.85)}
          </g>
        );

      case 'kurma':
        return (
          <g>
            <path d="M32 12 V20 M24 18 Q32 22 40 18" stroke="#15803D" strokeWidth="3" strokeLinecap="round" fill="none" />
            <ellipse cx="23" cy="34" rx="7.5" ry="12" transform="rotate(-12 23 34)" fill="#92400E" stroke="#1E293B" strokeWidth="2.2" />
            <ellipse cx="41" cy="34" rx="7.5" ry="12" transform="rotate(12 41 34)" fill="#B45309" stroke="#1E293B" strokeWidth="2.2" />
            <ellipse cx="32" cy="36" rx="8" ry="13" fill="#D97706" stroke="#1E293B" strokeWidth="2.3" />
            <ellipse cx="29" cy="28" rx="2" ry="4" fill="#FDE68A" opacity="0.55" />
            {kawaiiFace(32, 36, 4.2, 0.85)}
          </g>
        );

      case 'wortel':
        return (
          <g>
            <path d="M32 18 Q26 9 22 13 M32 18 V8 M32 18 Q38 9 42 13" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
            <path
              d="M20 22 C20 17, 44 17, 44 22 C43 37, 36 53, 32 53 C28 53, 21 37, 20 22 Z"
              fill={`url(#grad-peach-${uid})`}
              stroke="#1E293B"
              strokeWidth="2.3"
            />
            {kawaiiFace(32, 30, 5)}
          </g>
        );

      case 'brokoli':
        return (
          <g>
            <rect x="27" y="34" width="10" height="18" rx="4" fill="#86EFAC" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="22" cy="28" r="9.5" fill="#22C55E" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="42" cy="28" r="9.5" fill="#22C55E" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="32" cy="21" r="11" fill="#4ADE80" stroke="#1E293B" strokeWidth="2.3" />
            {kawaiiFace(32, 26, 5)}
          </g>
        );

      case 'jagung':
        return (
          <g>
            <ellipse cx="32" cy="29" rx="10" ry="17" fill={`url(#grad-gold-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <path d="M21 34 C19 46, 26 52, 32 52 C28 45, 25 38, 21 34 Z" fill="#4ADE80" stroke="#1E293B" strokeWidth="2.1" />
            <path d="M43 34 C45 46, 38 52, 32 52 C36 45, 39 38, 43 34 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="2.1" />
            {kawaiiFace(32, 27, 4.5, 0.85)}
          </g>
        );

      case 'mobil':
      case 'car':
        return (
          <g>
            <path d="M18 32 L23 19 H41 L46 32 Z" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.3" strokeLinejoin="round" />
            <rect x="10" y="30" width="44" height="15" rx="7" fill={`url(#grad-sky-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <circle cx="20" cy="46" r="6" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            <circle cx="20" cy="46" r="2.3" fill="#FFFFFF" />
            <circle cx="44" cy="46" r="6" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            <circle cx="44" cy="46" r="2.3" fill="#FFFFFF" />
            <circle cx="15" cy="36" r="2.4" fill="#FDE047" />
            <circle cx="49" cy="36" r="2.4" fill="#FDE047" />
            {kawaiiFace(32, 35, 5, 0.9)}
          </g>
        );

      case 'bus':
        return (
          <g>
            <rect x="11" y="18" width="42" height="27" rx="7" fill={`url(#grad-gold-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <rect x="16" y="23" width="12" height="9" rx="2.5" fill="#E0F2FE" stroke="#1E293B" strokeWidth="1.8" />
            <rect x="31" y="23" width="12" height="9" rx="2.5" fill="#E0F2FE" stroke="#1E293B" strokeWidth="1.8" />
            <circle cx="21" cy="46" r="5.5" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            <circle cx="43" cy="46" r="5.5" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            <circle cx="21" cy="46" r="2" fill="#FFFFFF" />
            <circle cx="43" cy="46" r="2" fill="#FFFFFF" />
            {kawaiiFace(32, 37, 5, 0.85)}
          </g>
        );

      case 'truk':
        return (
          <g>
            <rect x="11" y="22" width="26" height="22" rx="4" fill="#FB923C" stroke="#1E293B" strokeWidth="2.3" />
            <path d="M37 26 H48 L53 34 V44 H37 Z" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.3" strokeLinejoin="round" />
            <rect x="40" y="29" width="8" height="6" rx="1.5" fill="#E0F2FE" stroke="#1E293B" strokeWidth="1.6" />
            <circle cx="20" cy="46" r="5.5" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            <circle cx="45" cy="46" r="5.5" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            {kawaiiFace(24, 32, 4.8, 0.9)}
          </g>
        );

      case 'taksi':
        return (
          <g>
            <rect x="26" y="14" width="12" height="6" rx="2" fill="#1E293B" />
            <path d="M18 32 L23 20 H41 L46 32 Z" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.3" strokeLinejoin="round" />
            <rect x="10" y="30" width="44" height="15" rx="7" fill="#FACC15" stroke="#1E293B" strokeWidth="2.3" />
            <circle cx="20" cy="46" r="5.5" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            <circle cx="44" cy="46" r="5.5" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            {kawaiiFace(32, 36, 5, 0.9)}
          </g>
        );

      case 'sepeda':
        return (
          <g>
            <circle cx="18" cy="42" r="9.5" fill="none" stroke="#FB7185" strokeWidth="3.5" />
            <circle cx="46" cy="42" r="9.5" fill="none" stroke="#FB7185" strokeWidth="3.5" />
            <path d="M18 42 L29 27 H41 L46 42 M29 27 L33 42 H18" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M25 25 H32" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M40 22 H46" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="18" r="7" fill="#FDE047" stroke="#1E293B" strokeWidth="2" />
            {kawaiiFace(32, 18, 3, 0.7)}
          </g>
        );

      case 'roket':
        return (
          <g>
            <path d="M22 44 L14 48 L19 36 Z" fill="#FB7185" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
            <path d="M42 44 L50 48 L45 36 Z" fill="#FB7185" stroke="#1E293B" strokeWidth="2" strokeLinejoin="round" />
            <path d="M26 48 Q32 58 38 48 Z" fill="#FACC15" stroke="#F97316" strokeWidth="2" />
            <path d="M32 10 C22 18, 22 36, 24 46 H40 C42 36, 42 18, 32 10 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.3" />
            <path d="M26 18 Q32 10 38 18 Z" fill="#FB7185" stroke="#1E293B" strokeWidth="2" />
            <circle cx="32" cy="29" r="6" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
            {kawaiiFace(32, 29, 2.8, 0.7)}
          </g>
        );

      case 'bunga':
      case 'flower':
        return (
          <g>
            <path d="M32 34 V54" stroke="#22C55E" strokeWidth="4.2" strokeLinecap="round" />
            <ellipse cx="25" cy="46" rx="5.5" ry="3" transform="rotate(-25 25 46)" fill="#4ADE80" stroke="#1E293B" strokeWidth="1.8" />
            <circle cx="32" cy="15" r="7.5" fill="#F472B6" stroke="#1E293B" strokeWidth="2" />
            <circle cx="43.5" cy="23.5" r="7.5" fill="#FB7185" stroke="#1E293B" strokeWidth="2" />
            <circle cx="39" cy="36" r="7.5" fill="#F472B6" stroke="#1E293B" strokeWidth="2" />
            <circle cx="25" cy="36" r="7.5" fill="#FB7185" stroke="#1E293B" strokeWidth="2" />
            <circle cx="20.5" cy="23.5" r="7.5" fill="#F472B6" stroke="#1E293B" strokeWidth="2" />
            <circle cx="32" cy="27" r="9" fill={`url(#grad-gold-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            {kawaiiFace(32, 27, 4, 0.85)}
          </g>
        );

      case 'pelangi':
      case 'rainbow':
        return (
          <g>
            <path d="M12 42 A20 20 0 0 1 52 42" fill="none" stroke="#FB7185" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M17 42 A15 15 0 0 1 47 42" fill="none" stroke="#FACC15" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M22 42 A10 10 0 0 1 42 42" fill="none" stroke="#38BDF8" strokeWidth="5.5" strokeLinecap="round" />
            <ellipse cx="16" cy="44" rx="8" ry="5.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.1" />
            <ellipse cx="48" cy="44" rx="8" ry="5.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.1" />
            {kawaiiFace(32, 34, 4.5, 0.85)}
          </g>
        );

      case 'ikan':
      case 'fish':
        return (
          <g>
            <path d="M44 32 L55 21 V43 Z" fill="#FB923C" stroke="#1E293B" strokeWidth="2.3" strokeLinejoin="round" />
            <ellipse cx="29" cy="32" rx="16.5" ry="12.5" fill={`url(#grad-sky-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <path d="M31 20 Q35 32 31 44" fill="none" stroke="#FDE047" strokeWidth="3.5" strokeLinecap="round" />
            {kawaiiFace(23, 31, 4.2, 0.85)}
          </g>
        );

      case 'kupu-kupu':
      case 'butterfly':
        return (
          <g>
            <ellipse cx="21" cy="25" rx="10.5" ry="11.5" fill="#C084FC" stroke="#1E293B" strokeWidth="2.2" />
            <ellipse cx="43" cy="25" rx="10.5" ry="11.5" fill="#C084FC" stroke="#1E293B" strokeWidth="2.2" />
            <ellipse cx="23" cy="40" rx="7.5" ry="8.5" fill="#F472B6" stroke="#1E293B" strokeWidth="2.2" />
            <ellipse cx="41" cy="40" rx="7.5" ry="8.5" fill="#F472B6" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="19" cy="24" r="3.2" fill="#FDE047" />
            <circle cx="45" cy="24" r="3.2" fill="#FDE047" />
            <rect x="28.5" y="18" width="7" height="29" rx="3.5" fill="#FACC15" stroke="#1E293B" strokeWidth="2.2" />
            <path d="M30 18 Q26 11 22 13 M34 18 Q38 11 42 13" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
            {kawaiiFace(32, 29, 2.8, 0.75)}
          </g>
        );

      case 'rumah':
      case 'house':
        return (
          <g>
            <rect x="16" y="30" width="32" height="22" rx="4" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.3" />
            <polygon points="10,32 32,13 54,32" fill={`url(#grad-coral-${uid})`} stroke="#1E293B" strokeWidth="2.3" strokeLinejoin="round" />
            <rect x="27" y="40" width="10" height="12" rx="2.5" fill="#38BDF8" stroke="#1E293B" strokeWidth="2" />
            {kawaiiFace(32, 34, 6, 0.85)}
          </g>
        );

      case 'pesawat':
      case 'plane':
        return (
          <g>
            <path
              d="M11 33 L24 27 L34 12 L40 12 L35 27 L49 27 L54 22 L54 38 L49 35 L35 35 L40 50 L34 50 L24 35 Z"
              fill={`url(#grad-sky-${uid})`}
              stroke="#1E293B"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {kawaiiFace(31, 31, 4.2, 0.8)}
          </g>
        );

      case 'kapal':
        return (
          <g>
            <path d="M31 12 V38" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
            <polygon points="31,13 49,34 31,34" fill="#FDE047" stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M13 38 H51 L45 50 H19 Z" fill={`url(#grad-sky-${uid})`} stroke="#1E293B" strokeWidth="2.3" strokeLinejoin="round" />
            {kawaiiFace(32, 43, 5, 0.85)}
          </g>
        );

      case 'perahu':
        return (
          <g>
            <path d="M32 14 V38" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            <polygon points="32,15 17,34 32,34" fill="#FB7185" stroke="#1E293B" strokeWidth="2.1" strokeLinejoin="round" />
            <polygon points="32,18 46,34 32,34" fill="#FACC15" stroke="#1E293B" strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M15 38 Q32 42 49 38 L44 49 H20 Z" fill="#FB923C" stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
            {kawaiiFace(32, 43, 4.5, 0.8)}
          </g>
        );

      case 'lentera':
        return (
          <g>
            <path d="M32 9 V15" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="23" y="15" width="18" height="5" rx="2.5" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
            <rect x="19" y="20" width="26" height="26" rx="9" fill={`url(#grad-gold-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <rect x="23" y="46" width="18" height="5" rx="2.5" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
            {kawaiiFace(32, 33, 5)}
          </g>
        );

      case 'bulb':
        return (
          <g>
            <circle cx="32" cy="28" r="15" fill={`url(#grad-gold-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <rect x="25" y="41" width="14" height="9" rx="3.5" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.1" />
            <path d="M12 22 L16 24 M52 22 L48 24 M32 7 V11" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
            {kawaiiFace(32, 28, 5)}
          </g>
        );

      case 'es-krim':
        return (
          <g>
            <polygon points="21,32 43,32 32,54" fill="#FBBF24" stroke="#1E293B" strokeWidth="2.3" strokeLinejoin="round" />
            <circle cx="25" cy="28" r="9" fill="#F472B6" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="39" cy="28" r="9" fill="#38BDF8" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="32" cy="20" r="9.5" fill="#FEF08A" stroke="#1E293B" strokeWidth="2.3" />
            <circle cx="32" cy="10" r="3.5" fill="#EF4444" stroke="#1E293B" strokeWidth="2" />
            {kawaiiFace(32, 20, 4, 0.85)}
          </g>
        );

      case 'kereta':
        return (
          <g>
            <rect x="18" y="14" width="7" height="8" rx="2" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
            <rect x="13" y="21" width="38" height="22" rx="6" fill={`url(#grad-coral-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <rect x="19" y="25" width="10" height="8" rx="2" fill="#E0F2FE" stroke="#1E293B" strokeWidth="1.8" />
            <rect x="35" y="25" width="10" height="8" rx="2" fill="#E0F2FE" stroke="#1E293B" strokeWidth="1.8" />
            <circle cx="22" cy="46" r="5" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            <circle cx="42" cy="46" r="5" fill="#334155" stroke="#1E293B" strokeWidth="2" />
            {kawaiiFace(32, 37, 5, 0.8)}
          </g>
        );

      case 'pohon':
      case 'tree':
        return (
          <g>
            <rect x="28" y="34" width="8" height="19" rx="3" fill="#B45309" stroke="#1E293B" strokeWidth="2.3" />
            <circle cx="22" cy="29" r="9.5" fill="#22C55E" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="42" cy="29" r="9.5" fill="#22C55E" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="32" cy="23" r="14" fill={`url(#grad-mint-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <circle cx="22" cy="22" r="2.2" fill="#FB7185" />
            <circle cx="42" cy="23" r="2.2" fill="#FACC15" />
            {kawaiiFace(32, 25, 5)}
          </g>
        );

      case 'earth':
        return (
          <g>
            <circle cx="32" cy="33" r="20" fill={`url(#grad-sky-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <path d="M18 24 C24 18, 32 22, 29 30 C26 36, 16 34, 18 24 Z" fill="#4ADE80" />
            <path d="M36 22 C44 20, 49 29, 44 37 C38 42, 33 34, 36 22 Z" fill="#4ADE80" />
            <path d="M32 13 C28 6, 36 4, 35 13 Z" fill="#22C55E" stroke="#1E293B" strokeWidth="1.8" />
            {kawaiiFace(32, 34, 5.8)}
          </g>
        );

      case 'crown':
        return (
          <g>
            <polygon
              points="13,44 13,22 24,31 32,16 40,31 51,22 51,44"
              fill={`url(#grad-gold-${uid})`}
              stroke="#1E293B"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="26" r="2.8" fill="#FB7185" />
            <circle cx="20" cy="33" r="2.2" fill="#38BDF8" />
            <circle cx="44" cy="33" r="2.2" fill="#4ADE80" />
            {kawaiiFace(32, 37, 5, 0.9)}
          </g>
        );

      case 'bintang-laut':
      case 'star':
        return (
          <g>
            <path
              d="M32 10 L38.5 23.5 L53 25.5 L42.5 35.5 L45 50 L32 43 L19 50 L21.5 35.5 L11 25.5 L25.5 23.5 Z"
              fill={`url(#grad-gold-${uid})`}
              stroke="#1E293B"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            {kawaiiFace(32, 32, 5.2)}
          </g>
        );

      case 'bulan-sabit':
      case 'crescent':
        return (
          <g>
            <path
              d="M39 13 C24 13, 14 24, 14 35 C14 47, 25 54, 39 50 C29 47, 25 39, 25 32 C25 23, 30 16, 39 13 Z"
              fill={`url(#grad-gold-${uid})`}
              stroke="#1E293B"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <polygon
              points="44,19 46.2,24 51.5,25 47.5,28.5 48.8,34 44,31 39.2,34 40.5,28.5 36.5,25 41.8,24"
              fill="#FACC15"
              stroke="#1E293B"
              strokeWidth="1.8"
            />
            {kawaiiFace(21, 34, 3, 0.8)}
          </g>
        );

      case 'heart':
        return (
          <g>
            <path
              d="M32 51 C32 51, 11 37, 11 24 C11 16.5, 17.5 12, 24 12 C28.5 12, 31 15.5, 32 18.5 C33 15.5, 35.5 12, 40 12 C46.5 12, 53 16.5, 53 24 C53 37, 32 51, 32 51 Z"
              fill={`url(#grad-coral-${uid})`}
              stroke="#1E293B"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <ellipse cx="21" cy="21" rx="3" ry="4" transform="rotate(-25 21 21)" fill="#FFFFFF" opacity="0.55" />
            {kawaiiFace(32, 30, 5.5)}
          </g>
        );

      case 'compass':
        return (
          <g>
            <circle cx="32" cy="33" r="19" fill={`url(#grad-sky-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <circle cx="32" cy="11" r="3.5" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
            <circle cx="32" cy="33" r="14" fill="#FFFBEB" stroke="#1E293B" strokeWidth="2" />
            <polygon points="32,20 36,33 32,31 28,33" fill="#FB7185" stroke="#1E293B" strokeWidth="1.5" />
            <polygon points="32,46 36,33 32,35 28,33" fill="#38BDF8" stroke="#1E293B" strokeWidth="1.5" />
            {kawaiiFace(32, 33, 6.5, 0.8)}
          </g>
        );

      case 'palette':
        return (
          <g>
            <path
              d="M32 13 C19 13, 11 22, 11 33 C11 44, 20 51, 31 51 C36 51, 38 47, 36 44 C34 41, 37 38, 42 38 C49 38, 53 33, 53 26 C53 18, 44 13, 32 13 Z"
              fill="#FEF3C7"
              stroke="#1E293B"
              strokeWidth="2.3"
            />
            <circle cx="21" cy="26" r="3.8" fill="#FB7185" />
            <circle cx="31" cy="20" r="3.8" fill="#FACC15" />
            <circle cx="42" cy="24" r="3.8" fill="#38BDF8" />
            <circle cx="21" cy="38" r="3.8" fill="#4ADE80" />
            {kawaiiFace(32, 34, 4.8, 0.9)}
          </g>
        );

      case 'trophy':
        return (
          <g>
            <path d="M19 16 H45 V29 C45 37, 39 41, 32 41 C25 41, 19 37, 19 29 Z" fill={`url(#grad-gold-${uid})`} stroke="#1E293B" strokeWidth="2.3" />
            <path d="M19 20 H13 C13 28, 16 31, 20 31" fill="none" stroke="#1E293B" strokeWidth="2.3" />
            <path d="M45 20 H51 C51 28, 48 31, 44 31" fill="none" stroke="#1E293B" strokeWidth="2.3" />
            <rect x="29" y="41" width="6" height="7" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
            <rect x="21" y="48" width="22" height="5" rx="2.5" fill="#B45309" stroke="#1E293B" strokeWidth="2" />
            {kawaiiFace(32, 27, 4.8)}
          </g>
        );

      case 'book':
      default:
        return (
          <g>
            <rect x="13" y="15" width="38" height="34" rx="7" fill={color || '#C084FC'} stroke="#1E293B" strokeWidth="2.3" />
            <rect x="18" y="20" width="28" height="24" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
            <path d="M32 20 V44" stroke="#CBD5E1" strokeWidth="2" />
            {kawaiiFace(32, 32, 5.8)}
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
      className={`shrink-0 drop-shadow-sm ${className}`}
    >
      <defs>
        <linearGradient id={`grad-coral-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="100%" stopColor="#F43F5E" />
        </linearGradient>
        <linearGradient id={`grad-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id={`grad-gold-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`grad-mint-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>
        <linearGradient id={`grad-peach-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FED7AA" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill="#FFFFFF" fillOpacity="0.9" />
      {/* Tiny corner kawaii sparkles */}
      <path d="M12 11 L13 13.5 L15.5 14.5 L13 15.5 L12 18 L11 15.5 L8.5 14.5 L11 13.5 Z" fill="#FACC15" opacity="0.85" />
      <circle cx="53" cy="14" r="2" fill="#F472B6" opacity="0.8" />
      {renderArt()}
    </svg>
  );
};
