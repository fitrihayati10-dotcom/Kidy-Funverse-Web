export interface Point2D {
  x: number;
  y: number;
}

export interface TracingTemplate {
  id: string;
  label: string;
  isArabic?: boolean;
  /** Polyline/curve sample points in 0..300 coordinate space */
  strokes: Point2D[][];
}

function linePoints(x1: number, y1: number, x2: number, y2: number, steps = 16): Point2D[] {
  const pts: Point2D[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    pts.push({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t });
  }
  return pts;
}

function circlePoints(cx: number, cy: number, r: number, steps = 28): Point2D[] {
  const pts: Point2D[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const a = -Math.PI / 2 + (i / steps) * Math.PI * 2;
    pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
  }
  return pts;
}

function arcPoints(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  startRad: number,
  endRad: number,
  steps = 22
): Point2D[] {
  const pts: Point2D[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const a = startRad + (i / steps) * (endRad - startRad);
    pts.push({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
  }
  return pts;
}

export const TRACING_TEMPLATES: Record<string, TracingTemplate> = {
  // Island 6: Menebalkan Garis (20 shapes/lines)
  'line-h': { id: 'line-h', label: 'Garis Lurus Mendatar', strokes: [linePoints(45, 150, 255, 150, 20)] },
  'line-v': { id: 'line-v', label: 'Garis Lurus Tegak', strokes: [linePoints(150, 45, 150, 255, 20)] },
  'line-diag': { id: 'line-diag', label: 'Garis Miring', strokes: [linePoints(55, 245, 245, 55, 22)] },
  'wave': {
    id: 'wave',
    label: 'Garis Gelombang',
    strokes: [
      Array.from({ length: 28 }, (_, i) => {
        const x = 36 + (i / 27) * 228;
        const y = 150 + Math.sin((i / 27) * Math.PI * 3) * 48;
        return { x, y };
      }),
    ],
  },
  'zigzag': {
    id: 'zigzag',
    label: 'Garis Zig-Zag',
    strokes: [
      [
        ...linePoints(40, 200, 95, 95, 8),
        ...linePoints(95, 95, 150, 200, 8),
        ...linePoints(150, 200, 205, 95, 8),
        ...linePoints(205, 95, 260, 200, 8),
      ],
    ],
  },
  'circle': { id: 'circle', label: 'Lingkaran Penuh', strokes: [circlePoints(150, 150, 92, 32)] },
  'triangle': {
    id: 'triangle',
    label: 'Segitiga Sama Sisi',
    strokes: [
      [...linePoints(150, 52, 245, 232, 12), ...linePoints(245, 232, 55, 232, 12), ...linePoints(55, 232, 150, 52, 12)],
    ],
  },
  'square': {
    id: 'square',
    label: 'Persegi Rapi',
    strokes: [
      [
        ...linePoints(68, 68, 232, 68, 10),
        ...linePoints(232, 68, 232, 232, 10),
        ...linePoints(232, 232, 68, 232, 10),
        ...linePoints(68, 232, 68, 68, 10),
      ],
    ],
  },
  'diamond': {
    id: 'diamond',
    label: 'Belah Ketupat',
    strokes: [
      [
        ...linePoints(150, 46, 244, 150, 10),
        ...linePoints(244, 150, 150, 254, 10),
        ...linePoints(150, 254, 56, 150, 10),
        ...linePoints(56, 150, 150, 46, 10),
      ],
    ],
  },
  'star': {
    id: 'star',
    label: 'Bintang Bersinar',
    strokes: [
      [
        ...linePoints(150, 42, 180, 112, 8),
        ...linePoints(180, 112, 254, 118, 8),
        ...linePoints(254, 118, 198, 166, 8),
        ...linePoints(198, 166, 214, 242, 8),
        ...linePoints(214, 242, 150, 202, 8),
        ...linePoints(150, 202, 86, 242, 8),
        ...linePoints(86, 242, 102, 166, 8),
        ...linePoints(102, 166, 46, 118, 8),
        ...linePoints(46, 118, 120, 112, 8),
        ...linePoints(120, 112, 150, 42, 8),
      ],
    ],
  },
  'crescent': {
    id: 'crescent',
    label: 'Bulan Sabit',
    strokes: [
      [
        ...arcPoints(164, 150, 96, 96, Math.PI * 0.72, Math.PI * 1.28, 18),
        ...arcPoints(184, 150, 74, 82, Math.PI * 1.25, Math.PI * 0.75, 18),
      ],
    ],
  },
  'rainbow-arc': {
    id: 'rainbow-arc',
    label: 'Lengkungan Pelangi',
    strokes: [arcPoints(150, 210, 105, 105, Math.PI, Math.PI * 2, 26)],
  },
  'dome': {
    id: 'dome',
    label: 'Kubah Masjid',
    strokes: [
      [
        ...linePoints(68, 232, 68, 150, 8),
        ...arcPoints(150, 150, 82, 82, Math.PI, Math.PI * 2, 18),
        ...linePoints(232, 150, 232, 232, 8),
      ],
    ],
  },
  'heart': {
    id: 'heart',
    label: 'Hati Penuh Kasih',
    strokes: [
      [
        ...arcPoints(108, 112, 46, 46, Math.PI, Math.PI * 2, 12),
        ...arcPoints(192, 112, 46, 46, Math.PI, Math.PI * 2, 12),
        ...linePoints(238, 114, 150, 244, 12),
        ...linePoints(150, 244, 62, 114, 12),
      ],
    ],
  },
  'spiral': {
    id: 'spiral',
    label: 'Spiral Siput',
    strokes: [
      Array.from({ length: 42 }, (_, i) => {
        const t = i / 41;
        const angle = t * Math.PI * 4.2;
        const r = 14 + t * 88;
        return { x: 150 + Math.cos(angle) * r, y: 150 + Math.sin(angle) * r };
      }),
    ],
  },
  'num-1': { id: 'num-1', label: 'Angka 1', strokes: [linePoints(115, 95, 155, 58, 8), linePoints(155, 58, 155, 242, 16)] },
  'num-2': {
    id: 'num-2',
    label: 'Angka 2',
    strokes: [[...arcPoints(148, 108, 48, 46, Math.PI, Math.PI * 2.15, 16), ...linePoints(194, 124, 98, 236, 12), ...linePoints(98, 236, 204, 236, 10)]],
  },
  'num-3': {
    id: 'num-3',
    label: 'Angka 3',
    strokes: [[...arcPoints(144, 102, 46, 44, -Math.PI * 0.8, Math.PI * 0.5, 14), ...arcPoints(144, 192, 48, 48, -Math.PI * 0.5, Math.PI * 0.85, 14)]],
  },
  'alif': { id: 'alif', label: 'Huruf Alif (ا)', isArabic: true, strokes: [linePoints(150, 52, 150, 248, 20)] },
  'ba': {
    id: 'ba',
    label: 'Huruf Ba (ب)',
    isArabic: true,
    strokes: [
      [...linePoints(226, 130, 226, 188, 8), ...linePoints(226, 188, 74, 188, 14), ...linePoints(74, 188, 74, 130, 8)],
      circlePoints(150, 224, 10, 12),
    ],
  },

  // Island 16: Belajar Menulis Huruf A - U (20 letters)
  'letter-A': {
    id: 'letter-A',
    label: 'Huruf A',
    strokes: [linePoints(150, 56, 86, 242, 14), linePoints(150, 56, 214, 242, 14), linePoints(108, 176, 192, 176, 10)],
  },
  'letter-B': {
    id: 'letter-B',
    label: 'Huruf B',
    strokes: [
      linePoints(96, 58, 96, 242, 14),
      [...arcPoints(144, 104, 52, 46, -Math.PI / 2, Math.PI / 2, 14)],
      [...arcPoints(148, 196, 56, 46, -Math.PI / 2, Math.PI / 2, 14)],
    ],
  },
  'letter-C': { id: 'letter-C', label: 'Huruf C', strokes: [arcPoints(162, 150, 74, 88, Math.PI * 0.28, Math.PI * 1.72, 24)] },
  'letter-D': {
    id: 'letter-D',
    label: 'Huruf D',
    strokes: [linePoints(96, 58, 96, 242, 14), arcPoints(118, 150, 96, 92, -Math.PI / 2, Math.PI / 2, 20)],
  },
  'letter-E': {
    id: 'letter-E',
    label: 'Huruf E',
    strokes: [linePoints(96, 58, 96, 242, 14), linePoints(96, 58, 206, 58, 10), linePoints(96, 150, 186, 150, 9), linePoints(96, 242, 206, 242, 10)],
  },
  'letter-F': {
    id: 'letter-F',
    label: 'Huruf F',
    strokes: [linePoints(98, 58, 98, 242, 14), linePoints(98, 58, 206, 58, 10), linePoints(98, 150, 186, 150, 9)],
  },
  'letter-G': {
    id: 'letter-G',
    label: 'Huruf G',
    strokes: [arcPoints(156, 150, 74, 88, Math.PI * 0.22, Math.PI * 1.75, 24), linePoints(156, 162, 224, 162, 8)],
  },
  'letter-H': {
    id: 'letter-H',
    label: 'Huruf H',
    strokes: [linePoints(90, 58, 90, 242, 14), linePoints(210, 58, 210, 242, 14), linePoints(90, 150, 210, 150, 10)],
  },
  'letter-I': {
    id: 'letter-I',
    label: 'Huruf I',
    strokes: [linePoints(110, 60, 190, 60, 8), linePoints(150, 60, 150, 240, 14), linePoints(110, 240, 190, 240, 8)],
  },
  'letter-J': {
    id: 'letter-J',
    label: 'Huruf J',
    strokes: [[...linePoints(184, 58, 184, 192, 12), ...arcPoints(138, 192, 46, 46, 0, Math.PI, 14)]],
  },
  'letter-K': {
    id: 'letter-K',
    label: 'Huruf K',
    strokes: [linePoints(96, 58, 96, 242, 14), linePoints(206, 62, 98, 154, 12), linePoints(122, 134, 212, 240, 12)],
  },
  'letter-L': {
    id: 'letter-L',
    label: 'Huruf L',
    strokes: [[...linePoints(96, 58, 96, 240, 14), ...linePoints(96, 240, 206, 240, 10)]],
  },
  'letter-M': {
    id: 'letter-M',
    label: 'Huruf M',
    strokes: [[...linePoints(74, 242, 74, 62, 12), ...linePoints(74, 62, 150, 174, 10), ...linePoints(150, 174, 226, 62, 10), ...linePoints(226, 62, 226, 242, 12)]],
  },
  'letter-N': {
    id: 'letter-N',
    label: 'Huruf N',
    strokes: [[...linePoints(86, 242, 86, 62, 12), ...linePoints(86, 62, 214, 242, 14), ...linePoints(214, 242, 214, 62, 12)]],
  },
  'letter-O': { id: 'letter-O', label: 'Huruf O', strokes: [circlePoints(150, 150, 86, 30)] },
  'letter-P': {
    id: 'letter-P',
    label: 'Huruf P',
    strokes: [linePoints(98, 58, 98, 242, 14), arcPoints(142, 108, 62, 50, -Math.PI / 2, Math.PI / 2, 16)],
  },
  'letter-R': {
    id: 'letter-R',
    label: 'Huruf R',
    strokes: [linePoints(96, 58, 96, 242, 14), arcPoints(140, 106, 60, 48, -Math.PI / 2, Math.PI / 2, 15), linePoints(138, 154, 208, 242, 12)],
  },
  'letter-S': {
    id: 'letter-S',
    label: 'Huruf S',
    strokes: [[...arcPoints(150, 102, 48, 44, -Math.PI * 0.2, -Math.PI * 1.45, 16), ...arcPoints(150, 194, 50, 46, -Math.PI * 0.55, Math.PI * 0.78, 16)]],
  },
  'letter-T': {
    id: 'letter-T',
    label: 'Huruf T',
    strokes: [linePoints(74, 64, 226, 64, 12), linePoints(150, 64, 150, 242, 14)],
  },
  'letter-U': {
    id: 'letter-U',
    label: 'Huruf U',
    strokes: [[...linePoints(86, 62, 86, 180, 10), ...arcPoints(150, 180, 64, 62, Math.PI, 0, 16), ...linePoints(214, 180, 214, 62, 10)]],
  },
};
