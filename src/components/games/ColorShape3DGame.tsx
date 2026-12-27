import React, { useId, useState } from 'react';
import { calculateStars } from '../../utils/gameLogic';

interface ChoiceItem {
  id: string;
  name: string;
  hex: string;
  shape?: string;
}

interface ColorShape3DGameProps {
  kind: 'color' | 'shape';
  prompt: string;
  targetId: string;
  choices: ChoiceItem[];
  onCorrect: () => void;
  onWrong: () => void;
  onComplete: (stars: 1 | 2 | 3) => void;
}

const Shape3DKawaiiSvg: React.FC<{ shapeId: string; hex: string }> = ({ shapeId, hex }) => {
  const uid = useId().replace(/:/g, '');

  const renderPath = () => {
    switch (shapeId) {
      case 'lingkaran':
        return <circle cx="50" cy="50" r="36" fill={`url(#s3d-${uid})`} stroke="#1E293B" strokeWidth="3.5" />;
      case 'persegi':
        return <rect x="16" y="16" width="68" height="68" rx="14" fill={`url(#s3d-${uid})`} stroke="#1E293B" strokeWidth="3.5" />;
      case 'segitiga':
        return <polygon points="50,12 88,82 12,82" fill={`url(#s3d-${uid})`} stroke="#1E293B" strokeWidth="3.5" strokeLinejoin="round" />;
      case 'bintang':
        return (
          <polygon
            points="50,10 61,35 88,38 68,57 73,84 50,71 27,84 32,57 12,38 39,35"
            fill={`url(#s3d-${uid})`}
            stroke="#1E293B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        );
      case 'bulan':
        return (
          <path
            d="M64,14 C38,14 20,34 20,52 C20,72 38,88 64,84 C46,78 40,64 40,50 C40,34 48,22 64,14 Z"
            fill={`url(#s3d-${uid})`}
            stroke="#1E293B"
            strokeWidth="3.5"
          />
        );
      case 'hati':
        return (
          <path
            d="M50,84 C50,84 14,62 14,36 C14,22 26,14 36,14 C44,14 48,20 50,24 C52,20 56,14 64,14 C74,14 86,22 86,36 C86,62 50,84 50,84 Z"
            fill={`url(#s3d-${uid})`}
            stroke="#1E293B"
            strokeWidth="3.5"
          />
        );
      case 'ketupat':
        return <polygon points="50,10 86,50 50,90 14,50" fill={`url(#s3d-${uid})`} stroke="#1E293B" strokeWidth="3.5" strokeLinejoin="round" />;
      case 'oval':
        return <ellipse cx="50" cy="50" rx="40" ry="27" fill={`url(#s3d-${uid})`} stroke="#1E293B" strokeWidth="3.5" />;
      case 'segienam':
        return <polygon points="50,12 84,31 84,69 50,88 16,69 16,31" fill={`url(#s3d-${uid})`} stroke="#1E293B" strokeWidth="3.5" strokeLinejoin="round" />;
      case 'kubah':
      default:
        return <path d="M18,82 V48 C18,22 82,22 82,48 V82 Z" fill={`url(#s3d-${uid})`} stroke="#1E293B" strokeWidth="3.5" />;
    }
  };

  const faceOffsetY = shapeId === 'segitiga' ? 58 : shapeId === 'kubah' ? 56 : 51;
  const faceOffsetX = shapeId === 'bulan' ? 32 : 50;

  return (
    <svg viewBox="0 0 100 100" className="w-24 h-24 drop-shadow-[0_8px_12px_rgba(15,23,42,0.2)]">
      <defs>
        <radialGradient id={`s3d-${uid}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
          <stop offset="32%" stopColor={hex} />
          <stop offset="100%" stopColor={hex} />
        </radialGradient>
      </defs>
      {renderPath()}
      <ellipse cx="38" cy="30" rx="10" ry="5" transform="rotate(-25 38 30)" fill="#FFFFFF" opacity="0.5" />
      {/* Kawaii Sparkling Face */}
      <circle cx={faceOffsetX - 9} cy={faceOffsetY - 2} r="3.4" fill="#1E293B" />
      <circle cx={faceOffsetX - 10} cy={faceOffsetY - 3.2} r="1.3" fill="#FFFFFF" />
      <circle cx={faceOffsetX + 9} cy={faceOffsetY - 2} r="3.4" fill="#1E293B" />
      <circle cx={faceOffsetX + 8} cy={faceOffsetY - 3.2} r="1.3" fill="#FFFFFF" />
      <ellipse cx={faceOffsetX - 14} cy={faceOffsetY + 2} r="4" rx="4" ry="2.5" fill="#FB7185" opacity="0.7" />
      <ellipse cx={faceOffsetX + 14} cy={faceOffsetY + 2} rx="4" ry="2.5" fill="#FB7185" opacity="0.7" />
      <path
        d={`M${faceOffsetX - 5},${faceOffsetY + 2.5} Q${faceOffsetX},${faceOffsetY + 8} ${faceOffsetX + 5},${faceOffsetY + 2.5}`}
        fill="none"
        stroke="#1E293B"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const ColorShape3DGame: React.FC<ColorShape3DGameProps> = ({
  kind,
  prompt,
  targetId,
  choices,
  onCorrect,
  onWrong,
  onComplete,
}) => {
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);

  const handleChoose = (c: ChoiceItem) => {
    if (solved) return;
    if (c.id === targetId) {
      setSolved(true);
      onCorrect();
      setTimeout(() => {
        onComplete(calculateStars(wrongIds.length, 0));
      }, 360);
    } else {
      if (!wrongIds.includes(c.id)) {
        setWrongIds((prev) => [...prev, c.id]);
      }
      onWrong();
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 max-w-2xl mx-auto">
      <div className="bg-sky-50 border-2 border-sky-200 rounded-3xl px-6 py-4 text-center shadow-sm">
        <p className="text-xl md:text-2xl font-bold text-slate-800">{prompt}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:gap-5 w-full max-w-lg">
        {choices.map((c) => {
          const isWrong = wrongIds.includes(c.id);
          const isRight = solved && c.id === targetId;

          return (
            <button
              key={c.id}
              type="button"
              onClick={() => handleChoose(c)}
              aria-label={c.name}
              className={`toy-card p-5 flex flex-col items-center justify-center gap-3 transition-transform cursor-pointer hover:scale-[1.03] active:scale-95 ${
                isRight
                  ? 'bg-emerald-100 border-emerald-400 ring-4 ring-emerald-300'
                  : isWrong
                    ? 'bg-rose-50 border-rose-300 opacity-60'
                    : 'bg-white'
              }`}
            >
              {kind === 'color' ? (
                /* Glossy 3D Kawaii Sphere Buddy */
                <div
                  className="w-24 h-24 rounded-full border-4 border-white shadow-[0_10px_18px_rgba(15,23,42,0.22),inset_0_-8px_14px_rgba(0,0,0,0.2),inset_0_8px_14px_rgba(255,255,255,0.65)] relative flex items-center justify-center"
                  style={{
                    background: `radial-gradient(circle at 32% 28%, #ffffffcc 0%, ${c.hex} 38%, ${c.hex} 100%)`,
                  }}
                >
                  <svg viewBox="0 0 80 80" className="w-16 h-16 pointer-events-none">
                    <circle cx="29" cy="39" r="3.4" fill="#1E293B" />
                    <circle cx="28" cy="37.8" r="1.2" fill="#FFFFFF" />
                    <circle cx="51" cy="39" r="3.4" fill="#1E293B" />
                    <circle cx="50" cy="37.8" r="1.2" fill="#FFFFFF" />
                    <ellipse cx="22" cy="44" rx="4" ry="2.5" fill="#FB7185" opacity="0.7" />
                    <ellipse cx="58" cy="44" rx="4" ry="2.5" fill="#FB7185" opacity="0.7" />
                    <path d="M35 44 Q40 50 45 44" fill="none" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
                  </svg>
                </div>
              ) : (
                <Shape3DKawaiiSvg shapeId={c.shape ?? c.id} hex={c.hex} />
              )}
              <span className="text-base md:text-lg font-bold text-slate-800">
                {c.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
