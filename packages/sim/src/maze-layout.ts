/**
 * Deterministic braided maze layout. A recursive-backtracker maze is fully
 * connected but full of dead ends; braiding opens one extra wall at every
 * dead-end cell until every cell has at least two exits. The result is a
 * proper looped maze for CQB and AI pathfinding, with no cul-de-sacs.
 */
import { createRng } from './rng';

export interface MazeCell {
  /** Open passages on each side. Walls are the negation. */
  n: boolean;
  e: boolean;
  s: boolean;
  w: boolean;
}

export interface MazeLayout {
  n: number;
  cells: MazeCell[];
}

const DIRS = [
  { dc: 0, dr: 1, from: 'n', to: 's' },
  { dc: 1, dr: 0, from: 'e', to: 'w' },
  { dc: 0, dr: -1, from: 's', to: 'n' },
  { dc: -1, dr: 0, from: 'w', to: 'e' },
] as const;

type Side = 'n' | 'e' | 's' | 'w';

const emptyCell = (): MazeCell => ({ n: false, e: false, s: false, w: false });

const degree = (c: MazeCell): number =>
  (c.n ? 1 : 0) + (c.e ? 1 : 0) + (c.s ? 1 : 0) + (c.w ? 1 : 0);

export function buildMazeLayout(n = 7, seed = 0x51ace): MazeLayout {
  if (n < 2) throw new Error('maze needs at least 2 cells per side');
  const rng = createRng(seed);
  const cells = Array.from({ length: n * n }, emptyCell);
  const at = (c: number, r: number): number => r * n + c;
  const inside = (c: number, r: number): boolean => c >= 0 && r >= 0 && c < n && r < n;

  // 1. Perfect maze: recursive backtracker carves one connected tree.
  const visited = new Uint8Array(n * n);
  const stack: number[] = [at(0, 0)];
  visited[0] = 1;
  while (stack.length) {
    const current = stack[stack.length - 1];
    const c = current % n;
    const r = Math.floor(current / n);
    const open = DIRS.filter((d) => inside(c + d.dc, r + d.dr) && !visited[at(c + d.dc, r + d.dr)]);
    if (!open.length) {
      stack.pop();
      continue;
    }
    const pick = open[Math.floor(rng.next() * open.length)];
    const next = at(c + pick.dc, r + pick.dr);
    cells[current][pick.from] = true;
    cells[next][pick.to] = true;
    visited[next] = 1;
    stack.push(next);
  }

  // 2. Braid every dead end into a loop. Opening a wall only increases
  // degrees, so this terminates with no degree-1 cells.
  for (;;) {
    const dead = cells.findIndex((cell) => degree(cell) <= 1);
    if (dead < 0) break;
    const c = dead % n;
    const r = Math.floor(dead / n);
    const closed = DIRS.filter(
      (d) => inside(c + d.dc, r + d.dr) && !cells[dead][d.from as Side],
    );
    if (!closed.length) break;
    const pick = closed[Math.floor(rng.next() * closed.length)];
    const next = at(c + pick.dc, r + pick.dr);
    cells[dead][pick.from] = true;
    cells[next][pick.to] = true;
  }

  return { n, cells };
}

export const MAZE_LAYOUT: MazeLayout = buildMazeLayout(7);

/** TDM seed chosen so the two base entrances have two edge-disjoint routes,
 * a 22-step shortest path, no four-way rooms, and a centre the shortest route
 * avoids. */
export const MAZE_TDM_LAYOUT: MazeLayout = buildMazeLayout(7, 1217);
