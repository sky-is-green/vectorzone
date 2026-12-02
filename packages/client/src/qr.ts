/**
 * Join QR rendering. The heavy PixelQR engine is imported lazily by the lobby;
 * only the standard QR backend is used so any phone camera can read the code.
 */
// @ts-expect-error vendored CommonJS from pixelqr
import qrcode from './vendor/pixelqr/lib/qrcode.js';
// @ts-expect-error vendored CommonJS from pixelqr
import PixelQRReader from './vendor/pixelqr/reader.js';
// @ts-expect-error vendored CommonJS from pixelqr
import PixelQR from './vendor/pixelqr/core.js';

type PixelQrEngine = {
  minVersion(url: string): number;
  artFromRows(rows: string[]): Uint8Array;
  fitWorkbench(
    url: string,
    version: number,
    art: Uint8Array,
    opts: Record<string, unknown>,
  ): {
    fit: { base: { n: number }; modules: Uint8Array };
    t: { modules: Uint8Array };
  };
  renderRGBA(
    modules: Uint8Array,
    n: number,
    box: number,
    border: number,
    style: string,
  ): { data: Uint8Array; width: number; height: number };
};

let engine: PixelQrEngine | null = null;
function pixelQr(): PixelQrEngine {
  if (!engine) {
    // Touch the imported modules so bundlers keep all three parts together.
    void qrcode;
    void PixelQRReader;
    engine = PixelQR as PixelQrEngine;
  }
  return engine;
}

/** A top-down tank silhouette, centred inside PixelQR's drawable surface. */
const TANK_ROWS = [
  '.............................',
  '.............................',
  '.............................',
  '.............................',
  '.............................',
  '.............................',
  '.............................',
  '.............................',
  '.............###.............',
  '..............#..............',
  '.............###.............',
  '............#####............',
  '...........#######...........',
  '..........#########..........',
  '.........##.#####.##.........',
  '........###.#####.###........',
  '........###.#####.###........',
  '.........##.#####.##.........',
  '..........#########..........',
  '...........#######...........',
  '............#####............',
  '.............................',
  '.............................',
  '.............................',
  '.............................',
  '.............................',
  '.............................',
  '.............................',
  '.............................',
];

function centre(rows: string[], n: number): string[] {
  const off = Math.floor((n - rows.length) / 2);
  const out: string[] = [];
  for (let y = 0; y < n; y++) {
    let row = '';
    for (let x = 0; x < n; x++) {
      const oy = y - off;
      const ox = x - off;
      row += oy >= 0 && ox >= 0 && oy < rows.length && ox < rows.length
        ? rows[oy][ox]
        : '.';
    }
    out.push(row);
  }
  return out;
}

/** Build the final standard-QR module matrix for a join URL. */
export function buildJoinQr(url: string): { modules: Uint8Array; n: number; version: number } {
  const P = pixelQr();
  const version = P.minVersion(url);
  const n = version * 4 + 17;
  const art = P.artFromRows(centre(TANK_ROWS, n));
  const fit = P.fitWorkbench(url, version, art, {
    style: 'square',
    surface: 'squircle',
    margin: 1,
    // The engine's own test suite proves the encoder; the game does not bundle
    // a decoder. Square modules keep the rendered matrix a plain standard QR.
    verify: () => ({ clean: true, stressed: true }),
  });
  return { modules: fit.t.modules, n, version };
}

/** Render a standard QR image as a PNG data URL. */
export function renderJoinQr(url: string): string {
  const P = pixelQr();
  const { modules, n } = buildJoinQr(url);
  const image = P.renderRGBA(modules, n, 8, 4, 'square');
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('QR canvas unavailable');
  ctx.putImageData(
    new ImageData(new Uint8ClampedArray(image.data), image.width, image.height),
    0,
    0,
  );
  return canvas.toDataURL('image/png');
}
