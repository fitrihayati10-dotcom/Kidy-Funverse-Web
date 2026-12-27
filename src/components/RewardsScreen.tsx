import React from 'react';
import { Lock } from 'lucide-react';
import { BADGES } from '../data/islands';
import { ThemedIcon } from './ThemedIcon';

interface RewardsScreenProps {
  completedCount: number;
}

export const RewardsScreen: React.FC<RewardsScreenProps> = ({ completedCount }) => {
  const unlockedCount = BADGES.filter((b) => completedCount >= b.requiredCount).length;

  return (
    <section aria-labelledby="rewards-heading" className="flex flex-col gap-5">
      <div className="toy-card bg-white/95 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 id="rewards-heading" className="text-2xl md:text-3xl font-bold text-slate-800">
            Koleksi Lencana Hadiah
          </h1>
          <p className="text-sm font-readable font-semibold text-slate-600 mt-1">
            Selesaikan aktivitas belajar untuk membuka seluruh 12 lencana berkilau!
          </p>
        </div>
        <div className="bg-amber-100 border-2 border-amber-300 rounded-2xl px-4 py-2 text-center shrink-0">
          <p className="text-xs font-readable font-bold text-amber-700">Lencana Terbuka</p>
          <p className="text-xl font-bold text-amber-900 tabular-nums">{unlockedCount} / 12</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {BADGES.map((badge) => {
          const unlocked = completedCount >= badge.requiredCount;
          return (
            <div
              key={badge.id}
              className={`toy-card p-5 flex items-center gap-4 transition-all ${
                unlocked ? 'bg-white/95' : 'bg-slate-100/85 opacity-80'
              }`}
            >
              <div className="relative shrink-0">
                <div className={unlocked ? '' : 'grayscale opacity-50'}>
                  <ThemedIcon
                    theme={badge.visualType}
                    color={badge.accentColor}
                    size={64}
                  />
                </div>
                {!unlocked && (
                  <span className="absolute -bottom-1 -right-1 bg-slate-600 text-white rounded-full p-1.5 border-2 border-white">
                    <Lock className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base md:text-lg font-bold text-slate-800 truncate">
                    {badge.title}
                  </h2>
                </div>
                <p className="text-xs md:text-sm font-readable font-medium text-slate-600 mt-0.5">
                  {badge.description}
                </p>
                <p
                  className={`text-xs font-readable font-bold mt-2 tabular-nums ${
                    unlocked ? 'text-emerald-600' : 'text-slate-500'
                  }`}
                >
                  {unlocked
                    ? 'Sudah Terbuka!'
                    : `Target: ${completedCount} / ${badge.requiredCount} Aktivitas`}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
