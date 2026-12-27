import React, { useMemo, useState } from 'react';
import { MemoryCardItem } from '../../types';
import { calculateStars } from '../../utils/gameLogic';
import { ThemedIcon } from '../ThemedIcon';

interface MemoryGameProps {
  pairs: MemoryCardItem[];
  seed: number;
  onTap: () => void;
  onCorrect: () => void;
  onWrong: () => void;
  onComplete: (stars: 1 | 2 | 3) => void;
}

interface CardSlot {
  uid: string;
  pairId: string;
  label: string;
  visualType: string;
}

export const MemoryGame: React.FC<MemoryGameProps> = ({
  pairs,
  seed,
  onTap,
  onCorrect,
  onWrong,
  onComplete,
}) => {
  const cards = useMemo<CardSlot[]>(() => {
    const raw: CardSlot[] = [];
    pairs.forEach((p, idx) => {
      raw.push({ uid: `${p.pairId}-a-${idx}`, ...p });
      raw.push({ uid: `${p.pairId}-b-${idx}`, ...p });
    });
    let s = (seed * 9301 + 49297) % 233280;
    for (let i = raw.length - 1; i > 0; i -= 1) {
      s = (s * 9301 + 49297) % 233280;
      const j = s % (i + 1);
      const tmp = raw[i];
      raw[i] = raw[j];
      raw[j] = tmp;
    }
    return raw;
  }, [pairs, seed]);

  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [mistakes, setMistakes] = useState(0);
  const [locked, setLocked] = useState(false);

  const handleCardClick = (idx: number) => {
    if (locked) return;
    const card = cards[idx];
    if (matched.has(card.pairId) || flipped.includes(idx)) return;

    onTap();
    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setLocked(true);
      const [firstIdx, secondIdx] = nextFlipped;
      const c1 = cards[firstIdx];
      const c2 = cards[secondIdx];

      if (c1.pairId === c2.pairId) {
        setTimeout(() => {
          onCorrect();
          const nextMatched = new Set(matched);
          nextMatched.add(c1.pairId);
          setMatched(nextMatched);
          setFlipped([]);
          setLocked(false);

          if (nextMatched.size === pairs.length) {
            onComplete(calculateStars(Math.floor(mistakes / 2), 0));
          }
        }, 320);
      } else {
        setMistakes((m) => m + 1);
        setTimeout(() => {
          onWrong();
          setFlipped([]);
          setLocked(false);
        }, 700);
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm font-readable font-bold text-slate-600 tabular-nums">
        Pasangan Ditemukan: {matched.size} / {pairs.length}
      </p>

      <div
        className={`grid gap-3.5 w-full max-w-lg ${
          cards.length <= 4
            ? 'grid-cols-2'
            : cards.length <= 6
              ? 'grid-cols-3'
              : 'grid-cols-4'
        }`}
      >
        {cards.map((card, idx) => {
          const isOpen = flipped.includes(idx) || matched.has(card.pairId);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(idx)}
              aria-label={isOpen ? `Kartu terbuka: ${card.label}` : `Buka kartu ${idx + 1}`}
              className="perspective-1000 aspect-square cursor-pointer focus-visible:outline-4 focus-visible:outline-sky-500 rounded-3xl"
            >
              <div
                className={`relative w-full h-full transition-transform duration-300 transform-style-3d ${
                  isOpen ? 'rotate-y-180' : ''
                }`}
              >
                {/* Card Back */}
                <div className="absolute inset-0 backface-hidden rounded-3xl bg-gradient-to-br from-sky-400 via-cyan-400 to-indigo-500 border-4 border-white shadow-md flex flex-col items-center justify-center gap-1">
                  <ThemedIcon theme="star" size={44} />
                  <span className="text-xs font-bold text-white drop-shadow">
                    Buka!
                  </span>
                </div>

                {/* Card Front */}
                <div
                  className={`absolute inset-0 backface-hidden rotate-y-180 rounded-3xl border-4 shadow-md flex flex-col items-center justify-center p-2 gap-1 ${
                    matched.has(card.pairId)
                      ? 'bg-emerald-50 border-emerald-400'
                      : 'bg-white border-amber-300'
                  }`}
                >
                  <ThemedIcon theme={card.visualType} size={58} />
                  <span className="text-xs font-bold text-slate-700 truncate max-w-full">
                    {card.label}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
