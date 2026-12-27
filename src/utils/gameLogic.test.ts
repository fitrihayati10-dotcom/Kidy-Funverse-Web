import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateStars,
  canMoveMaze,
  checkPuzzleSolved,
  countCompletedActivities,
  countTotalStars,
  generateMaze,
  generateShuffledTiles,
  isMazeSolvable,
  swapTiles,
  TOTAL_ACTIVITIES,
} from './gameLogic';
import { processAntiDoubleInput } from './antiDoubleInput';
import { ISLANDS } from '../data/islands';
import { getActivitiesForIsland } from '../data/activities';
import { COLORING_SCENES } from '../data/coloringScenes';
import { TRACING_TEMPLATES } from '../data/tracingTemplates';

test('total activities constant equals 20 * 20 = 400', () => {
  assert.equal(TOTAL_ACTIVITIES, 400);
});

test('all 20 islands have 20 real activities = 400 total with valid references', () => {
  assert.equal(ISLANDS.length, 20);
  let total = 0;
  for (const island of ISLANDS) {
    const acts = getActivitiesForIsland(island.id);
    assert.equal(acts.length, 20, `Island ${island.id} must have 20 activities`);
    for (const act of acts) {
      total += 1;
      assert.ok(act.title.length > 0);
      assert.ok(act.instruction.length > 0);
      if (act.mode === 'coloring') {
        assert.ok(COLORING_SCENES.some((s) => s.id === act.coloringSceneId));
      }
      if (act.mode === 'tracing') {
        assert.ok(act.tracingTemplateId && TRACING_TEMPLATES[act.tracingTemplateId]);
      }
    }
  }
  assert.equal(total, 400);
});

test('calculateStars awards 3, 2, or 1 stars based on mistakes', () => {
  assert.equal(calculateStars(0, 0), 3);
  assert.equal(calculateStars(1, 0), 2);
  assert.equal(calculateStars(2, 0), 2);
  assert.equal(calculateStars(3, 0), 1);
  assert.equal(calculateStars(0, 1), 2);
});

test('puzzle tile shuffling is never solved initially and swapping works', () => {
  for (let seed = 1; seed <= 20; seed += 1) {
    const size: 2 | 3 = seed <= 10 ? 2 : 3;
    const tiles = generateShuffledTiles(size, seed);
    assert.equal(tiles.length, size * size);
    assert.equal(checkPuzzleSolved(tiles), false);
  }
  const solved = [0, 1, 2, 3];
  assert.equal(checkPuzzleSolved(solved), true);
  const swapped = swapTiles(solved, 0, 3);
  assert.deepEqual(swapped, [3, 1, 2, 0]);
});

test('all 20 generated mazes (5x5, 7x7, 9x9) are solvable', () => {
  for (let lvl = 1; lvl <= 20; lvl += 1) {
    const size: 5 | 7 | 9 = lvl <= 7 ? 5 : lvl <= 14 ? 7 : 9;
    const maze = generateMaze(size, lvl);
    assert.equal(maze.length, size);
    assert.equal(isMazeSolvable(maze), true);
    assert.equal(canMoveMaze(maze, { r: 0, c: 0 }, -1, 0), false);
  }
});

test('progress counters compute completed activities and total stars', () => {
  const progress = {
    '1-1': 3,
    '1-2': 2,
    '7-1': 1,
  };
  assert.equal(countCompletedActivities(progress), 3);
  assert.equal(countTotalStars(progress), 6);
});

test('anti-double keyboard blocks <65ms hardware bounce but allows natural double letters like Azzam', () => {
  // Typing 'A' at t=100
  const r1 = processAntiDoubleInput('', 'A', 100, null);
  assert.equal(r1.value, 'A');

  // Typing 'z' at t=250
  const r2 = processAntiDoubleInput('A', 'Az', 250, r1.lastKey);
  assert.equal(r2.value, 'Az');

  // Hardware key-bounce 'z' at t=270 (20ms later) -> blocked!
  const bounce = processAntiDoubleInput('Az', 'Azz', 270, r2.lastKey);
  assert.equal(bounce.blockedDuplicate, true);
  assert.equal(bounce.value, 'Az');

  // Intentional second 'z' for "Azzam" at t=410 (160ms later) -> allowed!
  const intentional = processAntiDoubleInput('Az', 'Azz', 410, r2.lastKey);
  assert.equal(intentional.blockedDuplicate, false);
  assert.equal(intentional.value, 'Azz');

  // Finish typing 'am'
  const r4 = processAntiDoubleInput('Azz', 'Azza', 550, intentional.lastKey);
  const r5 = processAntiDoubleInput('Azza', 'Azzam', 700, r4.lastKey);
  assert.equal(r5.value, 'Azzam');
});
