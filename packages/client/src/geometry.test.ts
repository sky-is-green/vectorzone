import { describe, expect, it } from 'vitest';
import { createGrid, setCell } from '@vectorzone/sim';
import { buildEntityGeometryRange } from './geometry';

function wallGrid() {
  const g = createGrid({ x: 20, y: 1, z: 10 });
  for (let z = 0; z < 10; z++) {
    for (let x = 0; x < 20; x++) setCell(g, x, 0, z, { type: 'hull', hp: 3 });
  }
  return g;
}

const segments = (g: ReturnType<typeof buildEntityGeometryRange>): number =>
  g.edges.getAttribute('position').count / 2;

describe('entity geometry edge styles', () => {
  it('silhouette mode drops coplanar wall seams but keeps the outline', () => {
    const g = wallGrid();
    const bounds = { x0: 0, y0: 0, z0: 0, x1: 19, y1: 0, z1: 9 };
    const cells = buildEntityGeometryRange(g, bounds, 'cells');
    const silhouette = buildEntityGeometryRange(g, bounds, 'silhouette');
    expect(segments(silhouette)).toBeGreaterThan(0);
    expect(segments(silhouette)).toBeLessThan(segments(cells) * 0.5);
    // Faces are unaffected; only the line overlay is thinned.
    expect(silhouette.faces.getAttribute('position').count)
      .toBe(cells.faces.getAttribute('position').count);
  });

  it('thins tank-style seams while preserving an outline', () => {
    const g = createGrid({ x: 2, y: 1, z: 1 });
    setCell(g, 0, 0, 0, { type: 'hull', hp: 3 });
    setCell(g, 1, 0, 0, { type: 'hull', hp: 3 });
    const bounds = { x0: 0, y0: 0, z0: 0, x1: 1, y1: 0, z1: 0 };
    const cells = buildEntityGeometryRange(g, bounds, 'cells');
    const silhouette = buildEntityGeometryRange(g, bounds, 'silhouette');
    expect(segments(cells)).toBeGreaterThan(segments(silhouette));
    expect(segments(silhouette)).toBeGreaterThan(0);
  });
});
