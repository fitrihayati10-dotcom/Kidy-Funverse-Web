import React, { useState } from 'react';
import { calculateStars } from '../../utils/gameLogic';
import { ThemedIcon } from '../ThemedIcon';

interface CountingGameProps {
  target: number;
  visualType: string;
  itemName: string;
  equation?: string;
  onTap: () => void;
  onCorrect: () => void;
  onComplete: (stars: 1 | 2 | 3) => void;
}

export const CountingGame: React.FC<CountingGameProps> = ({
  target,
  visualType,
  itemName,
  equation,
  onTap,
  onCorrect,
  onComplete,
}) => {
  const [counted, setCounted] = useState<number[]>([]);

  const handleItemTap = (idx: number) => {
    if (counted.includes(idx)) return;
    const next = [...counted, idx];
    setCounted(next);
    if (next.length === target) {
      onCorrect();
      setTimeout(() => {
        onComplete(calculateStars(0, 0));
      }, 360);
    } else {
      onTap();
    }
  };

  return (
    <div className="flex flex-col items-center gap-5 max-w-2xl mx-auto">
      <div className="bg-amber-50/90 border-3 border-white rounded-3xl px-6 py-4 text-center shadow-sm flex flex-col items-center gap-1">
        {equation && (
          <p className="text-2xl md:text-3xl font-bold text-sky-700">{equation}</p>
        )}
        <p className="text-base md:text-lg font-bold text-slate-800 tabular-nums">
          Terhitung: <span className="text-2xl text-emerald-600">{counted.length}</span> / {target}{' '}
          {itemName}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 p-4 bg-white/80 rounded-[2rem] border-3 border-white shadow-inner w-full">
        {Array.from({ length: target }, (_, idx) => {
          const orderNum = counted.indexOf(idx) + 1;
          const isCounted = orderNum > 0;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleItemTap(idx)}
              aria-label={
                isCounted
                  ? `${itemName} sudah dihitung nomor ${orderNum}`
                  : `Ketuk ${itemName} ke-${idx + 1}`
              }
              className={`relative p-2.5 rounded-3xl border-3 transition-transform cursor-pointer ${
                isCounted
                  ? 'bg-emerald-100 border-emerald-400 scale-95'
                  : 'bg-white border-sky-200 shadow hover:scale-105 active:scale-95'
              }`}
            >
              <ThemedIcon theme={visualType} size={56} />
              {isCounted && (
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-emerald-500 text-white text-sm font-bold flex items-center justify-center border-2 border-white shadow tabular-nums">
                  {orderNum}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
