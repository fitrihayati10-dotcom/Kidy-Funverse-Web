import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { ISLANDS } from '../data/islands';
import { IslandCategory, IslandDefinition } from '../types';
import { countIslandCompleted, countIslandStars } from '../utils/gameLogic';
import { KawaiiIslandIcon } from './KawaiiIcons';

interface IslandMapProps {
  progress: Record<string, number>;
  onSelectIsland: (island: IslandDefinition) => void;
}

const CATEGORIES: ('Semua' | IslandCategory)[] = [
  'Semua',
  'Islami',
  'Kreatif',
  'Logika',
  'Bahasa',
  'Dunia',
];

export const IslandMap: React.FC<IslandMapProps> = ({ progress, onSelectIsland }) => {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | IslandCategory>('Semua');

  const filtered =
    selectedCategory === 'Semua'
      ? ISLANDS
      : ISLANDS.filter((isl) => isl.category === selectedCategory);

  return (
    <section aria-labelledby="island-map-heading" className="flex flex-col gap-5 max-w-5xl mx-auto">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-3">
        <div>
          <h1
            id="island-map-heading"
            className="text-2xl md:text-3xl font-bold text-slate-800 drop-shadow-xs"
          >
            Peta 20 Pulau Belajar
          </h1>
          <p className="text-xs md:text-sm font-readable font-semibold text-slate-700 mt-0.5">
            Pilih pulau petualanganmu (10 baris × 2 kolom) dan kumpulkan bintang emas!
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter kategori pulau"
          className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 md:gap-2 shrink-0"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`toy-btn px-3 py-1.5 text-xs md:text-sm font-bold whitespace-nowrap ${
                  active ? 'toy-btn-yellow' : 'toy-btn-white text-slate-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 10 Rows x 2 Columns Island Grid across Android, iPhone, Tablet, and PC */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {filtered.map((island) => {
          const done = countIslandCompleted(progress, island.id);
          const stars = countIslandStars(progress, island.id);
          const pct = Math.round((done / 20) * 100);

          return (
            <button
              key={island.id}
              type="button"
              onClick={() => onSelectIsland(island)}
              className="toy-card bg-white/90 backdrop-blur-xs p-3 sm:p-4 text-left flex flex-col sm:flex-row items-center gap-2.5 sm:gap-4 hover:-translate-y-1 transition-transform active:translate-y-0.5 cursor-pointer group focus-visible:outline-4 focus-visible:outline-sky-500"
            >
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-3xl bg-gradient-to-br ${island.bgGradient} border-3 border-white shadow-md flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:rotate-2 transition-transform`}
              >
                <KawaiiIslandIcon islandId={island.id} size={58} />
              </div>

              <div className="w-full min-w-0 flex-1 flex flex-col items-center sm:items-start gap-1.5 text-center sm:text-left">
                <div className="w-full flex items-center justify-between gap-1 text-[11px] font-readable font-bold text-slate-500">
                  <span className="text-sky-700 tabular-nums">Pulau {island.id}</span>
                  <span className="text-sky-600 truncate">{island.category}</span>
                </div>

                <h2 className="text-sm sm:text-base md:text-lg font-bold text-slate-800 leading-tight line-clamp-2 sm:line-clamp-1">
                  {island.title}
                </h2>

                <p className="hidden md:block text-xs font-readable font-semibold text-slate-600 line-clamp-1">
                  {island.description}
                </p>

                <div className="w-full flex flex-col gap-1 pt-0.5">
                  <div className="flex items-center justify-between text-[11px] sm:text-xs font-readable font-bold">
                    <span className="text-slate-600 tabular-nums">{done} / 20</span>
                    <span className="flex items-center gap-0.5 text-amber-600 tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                      {stars}
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                    <div
                      className={`h-full bg-gradient-to-r ${island.bgGradient} transition-all duration-300`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
