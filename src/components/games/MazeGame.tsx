import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { calculateStars, canMoveMaze, generateMaze } from '../../utils/gameLogic';
import { ThemedIcon } from '../ThemedIcon';

interface MazeGameProps {
  size: 5 | 7 | 9;
  seed: number;
  startVisual: string;
  goalVisual: string;
  startLabel: string;
  goalLabel: string;
  onTap: () => void;
  onWrong: () => void;
  onComplete: (stars: 1 | 2 | 3) => void;
}

export const MazeGame: React.FC<MazeGameProps> = ({
  size,
  seed,
  startVisual,
  goalVisual,
  startLabel,
  goalLabel,
  onTap,
  onWrong,
  onComplete,
}) => {
  const grid = useMemo(() => generateMaze(size, seed), [size, seed]);
  const [pos, setPos] = useState({ r: 0, c: 0 });
  const [bumps, setBumps] = useState(0);
  const [finished, setFinished] = useState(false);

  const attemptMove = useCallback(
    (dr: number, dc: number) => {
      if (finished) return;
      if (canMoveMaze(grid, pos, dr, dc)) {
        const nextPos = { r: pos.r + dr, c: pos.c + dc };
        setPos(nextPos);
        onTap();
        if (nextPos.r === size - 1 && nextPos.c === size - 1) {
          setFinished(true);
          onComplete(calculateStars(Math.floor(bumps / 2), 0));
        }
      } else {
        setBumps((b) => b + 1);
        onWrong();
      }
    },
    [finished, grid, pos, size, bumps, onTap, onWrong, onComplete]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return; // Never allow held-key double movement
      const key = e.key.toLowerCase();
      if (key === 'arrowup' || key === 'w') {
        e.preventDefault();
        attemptMove(-1, 0);
      } else if (key === 'arrowdown' || key === 's') {
        e.preventDefault();
        attemptMove(1, 0);
      } else if (key === 'arrowleft' || key === 'a') {
        e.preventDefault();
        attemptMove(0, -1);
      } else if (key === 'arrowright' || key === 'd') {
        e.preventDefault();
        attemptMove(0, 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [attemptMove]);

  const handleCellClick = (r: number, c: number) => {
    const dr = r - pos.r;
    const dc = c - pos.c;
    if (Math.abs(dr) + Math.abs(dc) === 1) {
      attemptMove(dr, dc);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-6">
      {/* Maze Grid */}
      <div
        className="bg-emerald-100 p-3 rounded-[1.75rem] border-4 border-white shadow-lg w-full max-w-[380px] aspect-square grid gap-1"
        style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
        role="grid"
        aria-label={`Labirin ${size} kali ${size} dari ${startLabel} ke ${goalLabel}`}
      >
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const isPlayer = pos.r === r && pos.c === c;
            const isGoal = r === size - 1 && c === size - 1;
            const isWall = cell === 1;
            const isAdjacent = Math.abs(r - pos.r) + Math.abs(c - pos.c) === 1;

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                disabled={isWall}
                onClick={() => handleCellClick(r, c)}
                aria-label={
                  isPlayer
                    ? `${startLabel} berada di sini`
                    : isGoal
                      ? `Tujuan: ${goalLabel}`
                      : isWall
                        ? 'Dinding'
                        : `Jalan baris ${r + 1} kolom ${c + 1}`
                }
                className={`rounded-xl flex items-center justify-center transition-colors ${
                  isWall
                    ? 'bg-emerald-600 border-b-4 border-emerald-800 cursor-default'
                    : isPlayer
                      ? 'bg-sky-200 ring-3 ring-sky-500'
                      : isGoal
                        ? 'bg-amber-100 ring-3 ring-amber-400'
                        : isAdjacent
                          ? 'bg-white hover:bg-sky-50 cursor-pointer'
                          : 'bg-white/90'
                }`}
              >
                {isPlayer && (
                  <ThemedIcon
                    theme={startVisual}
                    size={size === 9 ? 26 : size === 7 ? 32 : 40}
                  />
                )}
                {!isPlayer && isGoal && (
                  <ThemedIcon
                    theme={goalVisual}
                    size={size === 9 ? 26 : size === 7 ? 32 : 40}
                  />
                )}
              </button>
            );
          })
        )}
      </div>

      {/* 3D D-Pad Controls + Info */}
      <div className="flex flex-col items-center gap-4">
        <div className="bg-sky-50/90 border-2 border-white rounded-2xl px-4 py-2 text-center">
          <p className="text-sm font-bold text-slate-800">
            {startLabel} → {goalLabel}
          </p>
          <p className="text-xs font-readable font-semibold text-slate-600">
            Gunakan D-Pad, ketuk kotak sebelah, atau panah/WASD!
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 w-44">
          <div />
          <button
            type="button"
            onClick={() => attemptMove(-1, 0)}
            aria-label="Gerak ke Atas"
            className="toy-btn toy-btn-sky p-3.5 flex items-center justify-center"
          >
            <ArrowUp className="w-6 h-6" />
          </button>
          <div />
          <button
            type="button"
            onClick={() => attemptMove(0, -1)}
            aria-label="Gerak ke Kiri"
            className="toy-btn toy-btn-sky p-3.5 flex items-center justify-center"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={() => attemptMove(1, 0)}
            aria-label="Gerak ke Bawah"
            className="toy-btn toy-btn-sky p-3.5 flex items-center justify-center"
          >
            <ArrowDown className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={() => attemptMove(0, 1)}
            aria-label="Gerak ke Kanan"
            className="toy-btn toy-btn-sky p-3.5 flex items-center justify-center"
          >
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};
