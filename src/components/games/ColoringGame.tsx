import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { COLOR_PALETTE, COLORING_SCENES } from '../../data/coloringScenes';
import { calculateStars } from '../../utils/gameLogic';

interface ColoringGameProps {
  sceneId: string;
  onColorFill: () => void;
  onTap: () => void;
  onComplete: (stars: 1 | 2 | 3) => void;
}

interface ParsedSvgTag {
  tag: 'path' | 'circle' | 'ellipse' | 'rect' | 'polygon';
  attrs: Record<string, string>;
}

function parseStaticDetailTags(svgSnippet: string): ParsedSvgTag[] {
  const tags: ParsedSvgTag[] = [];
  const regex = /<(path|circle|ellipse|rect|polygon)\s+([^>]*?)\/>/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(svgSnippet)) !== null) {
    const tag = match[1] as ParsedSvgTag['tag'];
    const rawAttrs = match[2];
    const attrs: Record<string, string> = {};
    const attrRegex = /([a-zA-Z-]+)="([^"]*)"/g;
    let attrMatch: RegExpExecArray | null;
    while ((attrMatch = attrRegex.exec(rawAttrs)) !== null) {
      const k = attrMatch[1];
      const reactKey =
        k === 'stroke-width'
          ? 'strokeWidth'
          : k === 'stroke-linecap'
            ? 'strokeLinecap'
            : k === 'stroke-linejoin'
              ? 'strokeLinejoin'
              : k;
      attrs[reactKey] = attrMatch[2];
    }
    tags.push({ tag, attrs });
  }
  return tags;
}

export const ColoringGame: React.FC<ColoringGameProps> = ({
  sceneId,
  onColorFill,
  onTap,
  onComplete,
}) => {
  const scene = useMemo(
    () => COLORING_SCENES.find((s) => s.id === sceneId) ?? COLORING_SCENES[0],
    [sceneId]
  );

  const detailTags = useMemo(() => parseStaticDetailTags(scene.detailsSvg), [scene.detailsSvg]);

  const [selectedColor, setSelectedColor] = useState<string>(COLOR_PALETTE[0].hex);
  const [fills, setFills] = useState<Record<string, string>>({});

  const coloredCount = Object.values(fills).filter((c) => c && c !== '#FFFFFF').length;

  const handleRegionClick = (regionId: string) => {
    setFills((prev) => ({
      ...prev,
      [regionId]: selectedColor,
    }));
    onColorFill();
  };

  const handleResetColors = () => {
    onTap();
    setFills({});
  };

  const handleFinish = () => {
    const stars = calculateStars(coloredCount >= 2 ? 0 : 1, 0);
    onComplete(stars);
  };

  return (
    <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6">
      {/* Realistic Smooth-Curve Coloring Canvas */}
      <div className="bg-white rounded-[2rem] border-4 border-sky-200 shadow-lg p-4 w-full max-w-[380px] flex flex-col items-center gap-3">
        <div className="w-full flex items-center justify-between text-xs font-readable font-bold text-slate-500 px-1">
          <span>{scene.title}</span>
          <span className="tabular-nums">
            {coloredCount} / {scene.regions.length} Bagian Diwarnai
          </span>
        </div>

        <svg
          viewBox="0 0 300 300"
          role="img"
          aria-label={`Kanvas mewarnai ${scene.title}`}
          className="w-full aspect-square rounded-2xl bg-white border-2 border-slate-200 touch-manipulation select-none"
        >
          {/* Tappable Regions */}
          <g>
            {scene.regions.map((reg) => (
              <path
                key={reg.id}
                d={reg.d}
                fill={fills[reg.id] ?? '#FFFFFF'}
                stroke="#1E293B"
                strokeWidth="4.5"
                strokeLinejoin="round"
                strokeLinecap="round"
                onClick={() => handleRegionClick(reg.id)}
                className="cursor-pointer transition-colors duration-150 hover:opacity-90"
                aria-label={`Warnai ${reg.label}`}
              />
            ))}
          </g>

          {/* Non-clickable Detail Overlay (eyes, smiles, leaf veins, highlights) */}
          <g pointerEvents="none">
            {detailTags.map((item, idx) => {
              if (item.tag === 'path') return <path key={idx} {...item.attrs} />;
              if (item.tag === 'circle') return <circle key={idx} {...item.attrs} />;
              if (item.tag === 'ellipse') return <ellipse key={idx} {...item.attrs} />;
              if (item.tag === 'rect') return <rect key={idx} {...item.attrs} />;
              if (item.tag === 'polygon') return <polygon key={idx} {...item.attrs} />;
              return null;
            })}
          </g>
        </svg>
      </div>

      {/* 12-Color Palette + Actions */}
      <div className="flex-1 w-full max-w-md flex flex-col gap-4">
        <div className="bg-sky-50/90 rounded-3xl border-3 border-white p-4 shadow-sm">
          <p className="text-sm font-bold text-slate-700 mb-3">
            Pilih 12 Warna Ceria:
          </p>
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-4 gap-3">
            {COLOR_PALETTE.map((swatch) => {
              const active = selectedColor === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => {
                    onTap();
                    setSelectedColor(swatch.hex);
                  }}
                  aria-label={`Warna ${swatch.name}`}
                  aria-pressed={active}
                  title={swatch.name}
                  className={`h-12 rounded-2xl border-3 transition-transform cursor-pointer ${
                    active
                      ? 'border-slate-900 scale-110 ring-4 ring-sky-300 shadow-md'
                      : 'border-white shadow hover:scale-105'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleResetColors}
            className="toy-btn toy-btn-white px-4 py-3 text-sm font-bold flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Warna</span>
          </button>

          <button
            type="button"
            onClick={handleFinish}
            disabled={coloredCount < 1}
            className="toy-btn toy-btn-mint px-6 py-3 text-base font-bold flex items-center gap-2 flex-1 justify-center"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>Selesai Mewarnai!</span>
          </button>
        </div>
      </div>
    </div>
  );
};
