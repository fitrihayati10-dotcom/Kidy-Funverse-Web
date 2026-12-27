import React, { useMemo, useState } from 'react';
import { calculateStars } from '../../utils/gameLogic';

interface SortingItem {
  id: string;
  label: string;
  order: number;
  isArabic?: boolean;
}

interface SortingGameProps {
  prompt: string;
  items: SortingItem[];
  seed: number;
  onTap: () => void;
  onCorrect: () => void;
  onWrong: () => void;
  onComplete: (stars: 1 | 2 | 3) => void;
}

export const SortingGame: React.FC<SortingGameProps> = ({
  prompt,
  items,
  seed,
  onTap,
  onCorrect,
  onWrong,
  onComplete,
}) => {
  const shuffled = useMemo(() => {
    const copy = [...items];
    let s = (seed * 9301 + 49297) % 233280;
    for (let i = copy.length - 1; i > 0; i -= 1) {
      s = (s * 9301 + 49297) % 233280;
      const j = s % (i + 1);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    if (copy.length > 1 && copy[0].order === 1) {
      const tmp = copy[0];
      copy[0] = copy[copy.length - 1];
      copy[copy.length - 1] = tmp;
    }
    return copy;
  }, [items, seed]);

  const [pickedOrders, setPickedOrders] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);

  const nextExpected = pickedOrders.length + 1;

  const handlePick = (item: SortingItem) => {
    if (pickedOrders.includes(item.order)) return;
    if (item.order === nextExpected) {
      const next = [...pickedOrders, item.order];
      setPickedOrders(next);
      if (next.length === items.length) {
        onCorrect();
        setTimeout(() => {
          onComplete(calculateStars(mistakes, 0));
        }, 360);
      } else {
        onTap();
      }
    } else {
      setMistakes((m) => m + 1);
      onWrong();
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 max-w-xl mx-auto">
      <p className="text-lg md:text-xl font-bold text-slate-800 text-center">
        {prompt}
      </p>

      {/* Progress Sequence */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 bg-emerald-50/90 border-3 border-white rounded-3xl p-4 w-full min-h-[70px]">
        {items.map((expectedItem) => {
          const done = pickedOrders.includes(expectedItem.order);
          return (
            <div
              key={expectedItem.id}
              className={`px-4 py-2 rounded-2xl border-2 font-bold text-base md:text-lg ${
                done
                  ? 'bg-emerald-400 text-white border-white shadow'
                  : 'bg-white text-slate-400 border-dashed border-slate-300'
              } ${expectedItem.isArabic ? 'font-arabic text-2xl' : ''}`}
            >
              {done ? expectedItem.label : `${expectedItem.order}. ?`}
            </div>
          );
        })}
      </div>

      {/* Shuffled Pickable Buttons */}
      <div className="grid grid-cols-2 gap-3.5 w-full">
        {shuffled.map((item) => {
          const picked = pickedOrders.includes(item.order);
          return (
            <button
              key={item.id}
              type="button"
              disabled={picked}
              onClick={() => handlePick(item)}
              className={`toy-btn px-4 py-4 font-bold text-lg md:text-xl ${
                picked ? 'toy-btn-mint opacity-45' : 'toy-btn-white text-slate-800'
              } ${item.isArabic ? 'font-arabic text-2xl md:text-3xl' : ''}`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
