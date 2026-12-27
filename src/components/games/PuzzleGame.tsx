import React, { useMemo, useState } from 'react';
import { PUZZLE_SCENES } from '../../data/puzzleScenes';
import {
  calculateStars,
  checkPuzzleSolved,
  generateShuffledTiles,
  swapTiles,
} from '../../utils/gameLogic';

interface PuzzleGameProps {
  sceneId: string;
  gridSize: 2 | 3;
  seed: number;
  onTap: () => void;
  onCorrect: () => void;
  onComplete: (stars: 1 | 2 | 3) => void;
}

export const PuzzleGame: React.FC<PuzzleGameProps> = ({
  sceneId,
  gridSize,
  seed,
  onTap,
  onCorrect,
  onComplete,
}) => {
  const scene = useMemo(
    () => PUZZLE_SCENES.find((s) => s.id === sceneId) ?? PUZZLE_SCENES[0],
    [sceneId]
  );

  const [tiles, setTiles] = useState<number[]>(() =>
    generateShuffledTiles(gridSize, seed)
  );
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);

  const tileSize = 300 / gridSize;

  const commitSwap = (a: number, b: number) => {
    if (a === b) return;
    const next = swapTiles(tiles, a, b);
    setTiles(next);
    setMoves((m) => m + 1);
    setSelectedIdx(null);
    setDraggedIdx(null);
    setHoverIdx(null);

    if (checkPuzzleSolved(next)) {
      onCorrect();
      const optimalMoves = gridSize === 2 ? 4 : 10;
      const extraMistakes = Math.max(0, Math.floor((moves + 1 - optimalMoves) / 3));
      onComplete(calculateStars(extraMistakes, 0));
    } else {
      onTap();
    }
  };

  const handleTileClick = (idx: number) => {
    if (selectedIdx === null) {
      onTap();
      setSelectedIdx(idx);
    } else if (selectedIdx === idx) {
      setSelectedIdx(null);
    } else {
      commitSwap(selectedIdx, idx);
    }
  };

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Top Example Image Card ("Contoh Gambar") */}
      <div className="bg-amber-50/90 border-3 border-white rounded-3xl px-4 py-3 shadow-sm flex items-center gap-4">
        <div className="w-20 h-20 rounded-2xl overflow-hidden border-3 border-amber-300 shadow bg-white shrink-0">
          <svg viewBox="0 0 300 300" className="w-full h-full">
            {scene.renderSvgContent()}
          </svg>
        </div>
        <div>
          <p className="text-xs font-readable font-bold text-amber-700">
            Contoh Gambar
          </p>
          <p className="text-base md:text-lg font-bold text-slate-800">
            {scene.title} ({gridSize}×{gridSize})
          </p>
          <p className="text-xs font-readable font-semibold text-slate-600">
            Seret potongan atau ketuk 2 potongan untuk bertukar posisi!
          </p>
        </div>
      </div>

      {/* Interactive Puzzle Grid */}
      <div
        className={`grid gap-2 bg-sky-100 p-3 rounded-[1.75rem] border-4 border-white shadow-inner w-full max-w-[360px] aspect-square ${
          gridSize === 2 ? 'grid-cols-2' : 'grid-cols-3'
        }`}
      >
        {tiles.map((pieceId, slotIdx) => {
          const origRow = Math.floor(pieceId / gridSize);
          const origCol = pieceId % gridSize;
          const vbX = origCol * tileSize;
          const vbY = origRow * tileSize;

          const isSelected = selectedIdx === slotIdx;
          const isDragging = draggedIdx === slotIdx;
          const isDropTarget = hoverIdx === slotIdx && draggedIdx !== slotIdx;
          const isInCorrectSpot = pieceId === slotIdx;

          return (
            <button
              key={`${slotIdx}-${pieceId}`}
              type="button"
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', String(slotIdx));
                setDraggedIdx(slotIdx);
                onTap();
              }}
              onDragOver={(e) => {
                e.preventDefault();
                if (hoverIdx !== slotIdx) setHoverIdx(slotIdx);
              }}
              onDragLeave={() => {
                if (hoverIdx === slotIdx) setHoverIdx(null);
              }}
              onDrop={(e) => {
                e.preventDefault();
                const fromStr = e.dataTransfer.getData('text/plain');
                const fromIdx = Number(fromStr);
                if (!Number.isNaN(fromIdx)) {
                  commitSwap(fromIdx, slotIdx);
                }
              }}
              onDragEnd={() => {
                setDraggedIdx(null);
                setHoverIdx(null);
              }}
              onClick={() => handleTileClick(slotIdx)}
              aria-label={`Potongan puzzle nomor ${pieceId + 1} di kotak ${slotIdx + 1}`}
              className={`relative rounded-2xl overflow-hidden border-3 transition-all cursor-grab active:cursor-grabbing select-none ${
                isDragging
                  ? 'scale-105 shadow-2xl opacity-80 border-amber-400 z-10'
                  : isDropTarget
                    ? 'border-emerald-400 ring-4 ring-emerald-300 scale-105 bg-emerald-50'
                    : isSelected
                      ? 'border-amber-400 ring-4 ring-amber-300 scale-[1.03]'
                      : isInCorrectSpot
                        ? 'border-emerald-400 shadow-md'
                        : 'border-white shadow-md hover:scale-[1.02]'
              }`}
            >
              <svg
                viewBox={`${vbX} ${vbY} ${tileSize} ${tileSize}`}
                className="w-full h-full block pointer-events-none"
              >
                {scene.renderSvgContent()}
              </svg>

              {/* Small corner guide number */}
              <span className="absolute top-1 left-1 bg-white/90 text-slate-800 text-[11px] font-bold px-1.5 py-0.5 rounded-lg border border-slate-300 shadow-xs pointer-events-none tabular-nums">
                {pieceId + 1}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-xs font-readable font-bold text-slate-500 tabular-nums">
        Langkah: {moves}
      </p>
    </div>
  );
};
