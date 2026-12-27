import React, { useMemo, useState } from 'react';
import { calculateStars } from '../../utils/gameLogic';
import { ThemedIcon } from '../ThemedIcon';

interface WordBuilderGameProps {
  targetWord: string;
  syllables: string[];
  hintVisual: string;
  meaning?: string;
  seed: number;
  onTap: () => void;
  onCorrect: () => void;
  onWrong: () => void;
  onComplete: (stars: 1 | 2 | 3) => void;
}

export const WordBuilderGame: React.FC<WordBuilderGameProps> = ({
  targetWord,
  syllables,
  hintVisual,
  meaning,
  seed,
  onTap,
  onCorrect,
  onWrong,
  onComplete,
}) => {
  const pool = useMemo(() => {
    const items = syllables.map((text, idx) => ({ id: `${idx}-${text}`, text }));
    let s = (seed * 9301 + 49297) % 233280;
    for (let i = items.length - 1; i > 0; i -= 1) {
      s = (s * 9301 + 49297) % 233280;
      const j = s % (i + 1);
      const tmp = items[i];
      items[i] = items[j];
      items[j] = tmp;
    }
    // Avoid exact starting order if length > 1
    if (items.length > 1 && items.map((x) => x.text).join('') === targetWord) {
      const tmp = items[0];
      items[0] = items[items.length - 1];
      items[items.length - 1] = tmp;
    }
    return items;
  }, [syllables, seed, targetWord]);

  const [chosenIds, setChosenIds] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);

  const builtWord = chosenIds
    .map((id) => pool.find((p) => p.id === id)?.text ?? '')
    .join('');

  const handlePick = (id: string) => {
    if (chosenIds.includes(id)) return;
    const next = [...chosenIds, id];
    setChosenIds(next);

    if (next.length === syllables.length) {
      const word = next.map((x) => pool.find((p) => p.id === x)?.text ?? '').join('');
      if (word === targetWord) {
        onCorrect();
        setTimeout(() => {
          onComplete(calculateStars(mistakes, 0));
        }, 380);
      } else {
        setMistakes((m) => m + 1);
        onWrong();
        setTimeout(() => {
          setChosenIds([]);
        }, 550);
      }
    } else {
      onTap();
    }
  };

  const handleRemoveLast = (idxToRemove: number) => {
    onTap();
    setChosenIds((prev) => prev.filter((_, idx) => idx !== idxToRemove));
  };

  return (
    <div className="flex flex-col items-center gap-6 max-w-xl mx-auto">
      {/* Hint Visual & Meaning */}
      <div className="bg-purple-50/75 border-2 border-purple-200 rounded-3xl px-6 py-4 flex items-center gap-4 shadow-sm w-full justify-center">
        <div className="p-1.5 bg-white rounded-3xl border-2 border-purple-200 shadow-sm shrink-0">
          <ThemedIcon theme={hintVisual} size={84} />
        </div>
        <div>
          <p className="text-xs font-readable font-bold text-purple-600">Petunjuk Gambar</p>
          <p className="text-lg md:text-xl font-bold text-slate-800">{meaning ?? targetWord}</p>
        </div>
      </div>

      {/* Answer Slots */}
      <div className="flex flex-wrap items-center justify-center gap-3 min-h-[72px] p-4 bg-white/90 rounded-3xl border-3 border-sky-200 w-full">
        {syllables.map((_, slotIdx) => {
          const cid = chosenIds[slotIdx];
          const item = pool.find((p) => p.id === cid);
          return item ? (
            <button
              key={slotIdx}
              type="button"
              onClick={() => handleRemoveLast(slotIdx)}
              aria-label={`Hapus suku kata ${item.text}`}
              className="toy-btn toy-btn-yellow px-5 py-3 text-xl md:text-2xl font-bold"
            >
              {item.text}
            </button>
          ) : (
            <div
              key={slotIdx}
              className="w-20 h-14 rounded-2xl border-3 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-slate-400 font-bold"
            >
              ?
            </div>
          );
        })}
      </div>

      {builtWord.length > 0 && (
        <p className="text-xl font-bold text-sky-700 tracking-wide">{builtWord}</p>
      )}

      {/* Available Syllable Tiles */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {pool.map((item) => {
          const used = chosenIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              disabled={used}
              onClick={() => handlePick(item.id)}
              className={`toy-btn px-6 py-3.5 text-xl md:text-2xl font-bold ${
                used ? 'toy-btn-white opacity-40' : 'toy-btn-sky'
              }`}
            >
              {item.text}
            </button>
          );
        })}
      </div>
    </div>
  );
};
