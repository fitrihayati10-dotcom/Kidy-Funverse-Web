export const TOTAL_ISLANDS = 20;
export const LEVELS_PER_ISLAND = 20;
export const TOTAL_ACTIVITIES = TOTAL_ISLANDS * LEVELS_PER_ISLAND;

export function activityKey(islandId: number, level: number): string {
  return `${islandId}-${level}`;
}

export function calculateStars(mistakes: number, resets = 0): 1 | 2 | 3 {
  const penalty = Math.max(0, mistakes) + Math.max(0, resets);
  if (penalty === 0) return 3;
  if (penalty <= 2) return 2;
  return 1;
}

export function countCompletedActivities(progress: Record<string, number>): number {
  let count = 0;
  for (const key of Object.keys(progress)) {
    if ((progress[key] ?? 0) > 0) {
      count += 1;
    }
  }
  return count;
}

export function countTotalStars(progress: Record<string, number>): number {
  let stars = 0;
  for (const key of Object.keys(progress)) {
    const val = progress[key] ?? 0;
    if (val > 0) {
      stars += Math.min(3, Math.max(1, val));
    }
  }
  return stars;
}

export function countIslandCompleted(progress: Record<string, number>, islandId: number): number {
  let count = 0;
  for (let lvl = 1; lvl <= LEVELS_PER_ISLAND; lvl += 1) {
    if ((progress[activityKey(islandId, lvl)] ?? 0) > 0) {
      count += 1;
    }
  }
  return count;
}

export function countIslandStars(progress: Record<string, number>, islandId: number): number {
  let stars = 0;
  for (let lvl = 1; lvl <= LEVELS_PER_ISLAND; lvl += 1) {
    const val = progress[activityKey(islandId, lvl)] ?? 0;
    if (val > 0) stars += Math.min(3, val);
  }
  return stars;
}

/* Puzzle Helpers */
export function checkPuzzleSolved(tiles: number[]): boolean {
  for (let i = 0; i < tiles.length; i += 1) {
    if (tiles[i] !== i) return false;
  }
  return tiles.length > 0;
}

export function swapTiles(tiles: number[], idxA: number, idxB: number): number[] {
  if (
    idxA < 0 ||
    idxB < 0 ||
    idxA >= tiles.length ||
    idxB >= tiles.length ||
    idxA === idxB
  ) {
    return tiles;
  }
  const copy = [...tiles];
  const tmp = copy[idxA];
  copy[idxA] = copy[idxB];
  copy[idxB] = tmp;
  return copy;
}

export function generateShuffledTiles(gridSize: 2 | 3, seed: number): number[] {
  const total = gridSize * gridSize;
  const arr = Array.from({ length: total }, (_, i) => i);
  // Deterministic PRNG shuffle
  let s = (seed * 9301 + 49297) % 233280;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  // Guarantee never starts solved
  if (checkPuzzleSolved(arr)) {
    const tmp = arr[0];
    arr[0] = arr[1];
    arr[1] = tmp;
  }
  return arr;
}

/* Maze Generator (0 = open path, 1 = wall) */
export function generateMaze(size: 5 | 7 | 9, seed: number): number[][] {
  const grid: number[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => 1)
  );

  let s = (seed * 7919 + 104729) % 2147483647;
  const nextRand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  function carve(r: number, c: number) {
    grid[r][c] = 0;
    const dirs = [
      [-2, 0],
      [2, 0],
      [0, -2],
      [0, 2],
    ];
    for (let i = dirs.length - 1; i > 0; i -= 1) {
      const j = Math.floor(nextRand() * (i + 1));
      const tmp = dirs[i];
      dirs[i] = dirs[j];
      dirs[j] = tmp;
    }
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < size && nc >= 0 && nc < size && grid[nr][nc] === 1) {
        grid[r + dr / 2][c + dc / 2] = 0;
        carve(nr, nc);
      }
    }
  }

  carve(0, 0);
  grid[0][0] = 0;
  grid[size - 1][size - 1] = 0;
  return grid;
}

export function isMazeSolvable(grid: number[][]): boolean {
  const size = grid.length;
  if (size === 0 || grid[0][0] !== 0 || grid[size - 1][size - 1] !== 0) return false;
  const visited = Array.from({ length: size }, () => Array(size).fill(false));
  const queue: [number, number][] = [[0, 0]];
  visited[0][0] = true;

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    if (r === size - 1 && c === size - 1) return true;
    const neighbors = [
      [r - 1, c],
      [r + 1, c],
      [r, c - 1],
      [r, c + 1],
    ];
    for (const [nr, nc] of neighbors) {
      if (nr >= 0 && nr < size && nc >= 0 && nc < size && !visited[nr][nc] && grid[nr][nc] === 0) {
        visited[nr][nc] = true;
        queue.push([nr, nc]);
      }
    }
  }
  return false;
}

export function canMoveMaze(
  grid: number[][],
  pos: { r: number; c: number },
  dr: number,
  dc: number
): boolean {
  const nr = pos.r + dr;
  const nc = pos.c + dc;
  if (nr < 0 || nr >= grid.length || nc < 0 || nc >= grid.length) return false;
  return grid[nr][nc] === 0;
}
