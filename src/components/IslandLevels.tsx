import React from 'react';
import { ArrowLeft, Star } from 'lucide-react';
import { IslandDefinition } from '../types';
import { getActivitiesForIsland } from '../data/activities';
import { activityKey, countIslandCompleted } from '../utils/gameLogic';
import { ThemedIcon } from './ThemedIcon';
import { KawaiiIslandIcon } from './KawaiiIcons';

interface IslandLevelsProps {
  island: IslandDefinition;
  progress: Record<string, number>;
  onBack: () => void;
  onSelectLevel: (level: number) => void;
}

export const IslandLevels: React.FC<IslandLevelsProps> = ({
  island,
  progress,
  onBack,
  onSelectLevel,
}) => {
  const activities = getActivitiesForIsland(island.id);
  const doneCount = countIslandCompleted(progress, island.id);

  return (
    <section aria-labelledby="island-detail-heading" className="flex flex-col gap-5 max-w-5xl mx-auto">
      {/* Island Header Banner */}
      <div className="toy-card bg-white/90 backdrop-blur-xs p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali ke Peta Pulau"
            className="toy-btn toy-btn-white px-4 py-2.5 flex items-center gap-2 text-sm font-bold shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Peta</span>
          </button>

          <div
            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${island.bgGradient} border-2 border-white shadow flex items-center justify-center shrink-0`}
          >
            <KawaiiIslandIcon islandId={island.id} size={52} />
          </div>

          <div>
            <p className="text-xs font-readable font-bold text-sky-600">
              Pulau {island.id} · {island.category} · 10 baris × 2 kolom
            </p>
            <h1 id="island-detail-heading" className="text-xl md:text-3xl font-bold text-slate-800">
              {island.title}
            </h1>
          </div>
        </div>

        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl px-4 py-2 text-center shrink-0">
          <p className="text-xs font-readable font-bold text-amber-700">Progres Pulau</p>
          <p className="text-lg font-bold text-amber-900 tabular-nums">{doneCount} / 20 Aktivitas</p>
        </div>
      </div>

      {/* 20 Level Cards in 10 Rows x 2 Columns */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {activities.map((act) => {
          const earned = progress[activityKey(island.id, act.level)] ?? 0;

          return (
            <button
              key={act.level}
              type="button"
              onClick={() => onSelectLevel(act.level)}
              aria-label={`Level ${act.level}: ${act.title}, ${earned} bintang`}
              className="toy-card bg-white/90 backdrop-blur-xs p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-2.5 sm:gap-4 hover:-translate-y-1 transition-transform active:translate-y-0.5 cursor-pointer group focus-visible:outline-4 focus-visible:outline-sky-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-50 to-pink-50 border-2 border-white shadow-sm flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <ThemedIcon theme={act.iconTheme} color={act.iconColor} size={56} />
              </div>

              <div className="w-full min-w-0 flex-1 flex flex-col items-center sm:items-start gap-1">
                <div className="w-full flex items-center justify-between text-[11px] font-readable font-bold text-slate-500">
                  <span className="text-sky-700 tabular-nums">Level {act.level}</span>
                  {earned > 0 && <span className="text-emerald-600">Selesai</span>}
                </div>

                <p className="text-sm sm:text-base font-bold text-slate-800 line-clamp-2 leading-tight">
                  {act.title}
                </p>

                {/* 0-3 Gold Stars */}
                <div className="flex items-center gap-1 pt-0.5" aria-hidden="true">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 sm:w-5 sm:h-5 ${
                        s <= earned
                          ? 'text-amber-500 fill-amber-400 drop-shadow-xs'
                          : 'text-slate-300 fill-slate-100'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
