import { describe, expect, it } from 'vitest';
import { buildJoinQr } from './qr';

function moduleAt(modules: Uint8Array, n: number, x: number, y: number): number {
  return modules[y * n + x] ?? 0;
}

function finderOk(modules: Uint8Array, n: number, ox: number, oy: number): boolean {
  for (let y = 0; y < 7; y++) {
    for (let x = 0; x < 7; x++) {
      const edge = x === 0 || x === 6 || y === 0 || y === 6;
      const core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
      const want = edge || core ? 1 : 0;
      if (moduleAt(modules, n, ox + x, oy + y) !== want) return false;
    }
  }
  return true;
}

describe('join QR', () => {
  it('builds a standard QR with intact finder patterns', () => {
    const qr = buildJoinQr('https://sky-is-green.github.io/vectorzone/?webrtc=join&code=LOBBY');
    expect(qr.version).toBeGreaterThanOrEqual(3);
    expect(qr.modules.length).toBe(qr.n * qr.n);
    expect(finderOk(qr.modules, qr.n, 0, 0)).toBe(true);
    expect(finderOk(qr.modules, qr.n, qr.n - 7, 0)).toBe(true);
    expect(finderOk(qr.modules, qr.n, 0, qr.n - 7)).toBe(true);
  });

  it('is deterministic and grows for a longer link', () => {
    const short = buildJoinQr('https://sky-is-green.github.io/vectorzone/?webrtc=join&code=LOBBY');
    const again = buildJoinQr('https://sky-is-green.github.io/vectorzone/?webrtc=join&code=LOBBY');
    expect(Array.from(again.modules)).toEqual(Array.from(short.modules));
    const long = buildJoinQr('https://sky-is-green.github.io/vectorzone/?webrtc=join&code=LONGROOMNAME');
    expect(long.version).toBeGreaterThanOrEqual(short.version);
  });
});
