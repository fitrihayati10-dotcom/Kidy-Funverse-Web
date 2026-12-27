import React, { useState } from 'react';
import { QuizOption } from '../../types';
import { calculateStars } from '../../utils/gameLogic';
import { ThemedIcon } from '../ThemedIcon';

interface QuizGameProps {
  prompt: string;
  promptArabic?: string;
  visualType?: string;
  options: QuizOption[];
  correctId: string;
  onCorrect: () => void;
  onWrong: () => void;
  onComplete: (stars: 1 | 2 | 3) => void;
}

export const QuizGame: React.FC<QuizGameProps> = ({
  prompt,
  promptArabic,
  visualType,
  options,
  correctId,
  onCorrect,
  onWrong,
  onComplete,
}) => {
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);

  const handleSelect = (opt: QuizOption) => {
    if (solved) return;
    if (opt.id === correctId) {
      setSolved(true);
      onCorrect();
      setTimeout(() => {
        onComplete(calculateStars(wrongIds.length, 0));
      }, 360);
    } else {
      if (!wrongIds.includes(opt.id)) {
        setWrongIds((prev) => [...prev, opt.id]);
      }
      onWrong();
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 max-w-2xl mx-auto">
      {/* Prompt Showcase */}
      <div className="bg-sky-50/75 border-2 border-sky-200 rounded-3xl p-5 w-full flex flex-col items-center text-center gap-3 shadow-sm">
        {promptArabic ? (
          <div className="w-28 h-28 rounded-3xl bg-white border-4 border-teal-300 shadow flex items-center justify-center">
            <span className="font-arabic text-6xl font-bold text-teal-700 leading-none">
              {promptArabic}
            </span>
          </div>
        ) : visualType ? (
          <div className="p-2 rounded-[2rem] bg-white border-3 border-amber-200 shadow-md">
            <ThemedIcon theme={visualType} size={96} />
          </div>
        ) : null}

        <p className="text-lg md:text-2xl font-bold text-slate-800 leading-snug">
          {prompt}
        </p>
      </div>

      {/* Options Grid */}
      <div
        className={`grid gap-3.5 w-full ${
          options.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
        }`}
      >
        {options.map((opt) => {
          const isWrong = wrongIds.includes(opt.id);
          const isRight = solved && opt.id === correctId;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt)}
              className={`toy-btn p-4 flex flex-col items-center justify-center gap-1 min-h-[82px] text-center ${
                isRight
                  ? 'toy-btn-mint'
                  : isWrong
                    ? 'toy-btn-coral opacity-65'
                    : 'toy-btn-white text-slate-800'
              }`}
            >
              <span
                className={
                  opt.isArabic
                    ? 'font-arabic text-5xl font-bold leading-tight'
                    : 'text-base md:text-lg font-bold'
                }
              >
                {opt.label}
              </span>
              {opt.subLabel && (
                <span className="text-xs font-readable font-bold opacity-80">
                  {opt.subLabel}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
