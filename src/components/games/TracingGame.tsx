import React, { useMemo, useRef, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { Point2D, TRACING_TEMPLATES } from '../../data/tracingTemplates';
import { calculateStars } from '../../utils/gameLogic';

interface TracingGameProps {
  templateId: string;
  onTap: () => void;
  onComplete: (stars: 1 | 2 | 3) => void;
}

export const TracingGame: React.FC<TracingGameProps> = ({
  templateId,
  onTap,
  onComplete,
}) => {
  const template = useMemo(
    () => TRACING_TEMPLATES[templateId] ?? TRACING_TEMPLATES['line-h'],
    [templateId]
  );

  const allTargetPoints = useMemo(() => {
    const pts: Point2D[] = [];
    template.strokes.forEach((stroke) => {
      stroke.forEach((pt) => pts.push(pt));
    });
    return pts;
  }, [template]);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const [drawnPaths, setDrawnPaths] = useState<Point2D[][]>([]);
  const [drawing, setDrawing] = useState(false);
  const [coveredIndices, setCoveredIndices] = useState<Set<number>>(new Set());
  const [completedOnce, setCompletedOnce] = useState(false);

  const accuracy =
    allTargetPoints.length > 0
      ? Math.round((coveredIndices.size / allTargetPoints.length) * 100)
      : 0;

  const toSvgCoords = (clientX: number, clientY: number): Point2D | null => {
    const el = svgRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 300;
    const y = ((clientY - rect.top) / rect.height) * 300;
    return { x, y };
  };

  const markCoveredNear = (pt: Point2D) => {
    setCoveredIndices((prev) => {
      const next = new Set(prev);
      let changed = false;
      allTargetPoints.forEach((target, idx) => {
        if (!next.has(idx)) {
          const dx = target.x - pt.x;
          const dy = target.y - pt.y;
          if (dx * dx + dy * dy <= 28 * 28) {
            next.add(idx);
            changed = true;
          }
        }
      });
      if (changed && !completedOnce && next.size / allTargetPoints.length >= 0.8) {
        setCompletedOnce(true);
        setTimeout(() => {
          onComplete(calculateStars(0, 0));
        }, 250);
      }
      return changed ? next : prev;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = toSvgCoords(e.clientX, e.clientY);
    if (!pt) return;
    onTap();
    setDrawing(true);
    setDrawnPaths((prev) => [...prev, [pt]]);
    markCoveredNear(pt);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawing) return;
    const pt = toSvgCoords(e.clientX, e.clientY);
    if (!pt) return;
    setDrawnPaths((prev) => {
      if (prev.length === 0) return [[pt]];
      const copy = [...prev];
      copy[copy.length - 1] = [...copy[copy.length - 1], pt];
      return copy;
    });
    markCoveredNear(pt);
  };

  const handlePointerUp = () => {
    setDrawing(false);
  };

  const handleClear = () => {
    onTap();
    setDrawnPaths([]);
    setCoveredIndices(new Set());
    setCompletedOnce(false);
  };

  const firstPt = template.strokes[0]?.[0];

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Progress Accuracy Bar */}
      <div className="w-full max-w-[360px] flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-sm font-bold text-slate-700">
          <span>Ketepatan Garis</span>
          <span className="text-sky-600 tabular-nums">{accuracy}%</span>
        </div>
        <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden border-2 border-white shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-150"
            style={{ width: `${accuracy}%` }}
          />
        </div>
      </div>

      {/* Dotted Tracing Canvas */}
      <svg
        ref={svgRef}
        viewBox="0 0 300 300"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="img"
        aria-label={`Kanvas menebalkan ${template.label}`}
        className="w-full max-w-[360px] aspect-square bg-white rounded-[2rem] border-4 border-amber-200 shadow-lg touch-none cursor-crosshair select-none"
      >
        {/* Guide Dotted Strokes */}
        {template.strokes.map((stroke, sIdx) => {
          const d = stroke.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
          return (
            <path
              key={sIdx}
              d={d}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="4 18"
            />
          );
        })}

        {/* Highlighted Covered Checkpoints */}
        {allTargetPoints.map((pt, idx) =>
          coveredIndices.has(idx) ? (
            <circle key={idx} cx={pt.x} cy={pt.y} r="6" fill="#4ADE80" opacity="0.55" />
          ) : null
        )}

        {/* User Drawn Lines */}
        {drawnPaths.map((stroke, i) => {
          const d = stroke.map((p, j) => `${j === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
          return (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="#0EA5E9"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}

        {/* Start Marker */}
        {firstPt && (
          <circle
            cx={firstPt.x}
            cy={firstPt.y}
            r="11"
            fill="#22C55E"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
        )}
      </svg>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleClear}
          className="toy-btn toy-btn-white px-4 py-2.5 text-sm font-bold flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Hapus Goresan</span>
        </button>
        {accuracy >= 50 && (
          <button
            type="button"
            onClick={() => onComplete(accuracy >= 80 ? 3 : 2)}
            className="toy-btn toy-btn-mint px-5 py-2.5 text-sm font-bold flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Selesai</span>
          </button>
        )}
      </div>
    </div>
  );
};
