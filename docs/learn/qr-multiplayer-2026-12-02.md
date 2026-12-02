# PixelQR joins — 2026-12-02

## What landed

- Vendored PixelQR's standard backend from `pixelqr/`:
  `core.js`, `reader.js`, and `lib/qrcode.js`.
- Replaced `lib/jsQR.js` with a tiny stub. The game generates QR images but
  never decodes them in the browser.
- `packages/client/src/qr.ts` builds a standard QR with a centred top-down tank
  silhouette, using square modules and a squircle free surface.
- The engine is loaded as a **lazy chunk** only when the lobby renders.
- Lobby QR panel with `COPY QR` (PNG clipboard, download fallback) and
  `COPY LINK`.
- Node server now serves the built client, advertises LAN origins, and redirects
  `/j/:room` to the client with `mp`/room/config parameters.
- `npm run serve` builds the client and starts the combined HTTP + WebSocket
  server on `:8788`.

## Join flow

1. Host runs `npm run serve`.
2. Host opens `http://<LAN-IP>:8788/host` (or the printed host URL).
3. `/host` picks a room code and redirects into the client. The lobby asks
   `/health` for LAN origins, then renders a QR and join link for
   `http://<LAN-IP>:8788/j/<ROOM>`.
4. Phone camera opens that URL.
5. Server redirects to
   `/?mp=ws://<host>:8788&room=<ROOM>&players=...&map=...&ability=...`.
6. The phone loads the client from the same server and joins the normal lobby.

The room code and config come from the existing session, so the QR does not
need to encode a seed or the full room parameters.

## Why the standard backend

PixelQR's custom circular backend is only readable by its own reader. A join
code has to be readable by any phone camera, so the game uses the standard
layout. The custom backend stays a profile-picture feature.

## Capacity

Join URLs are short (`http://192.168.x.x:8788/j/LOBBY`), which fits at QR v5-H
in practice. Longer hostnames or room names bump the version and shrink the
drawable surface. The tank preset is centred into whatever surface is
available.

## Verification

- Browser lobby generated a 328×328 PNG data URL with visible tank art.
- `zbarimg` decoded the rendered screenshot as
  `QR-Code:http://192.168.1.2:8788/j/QRLOBBY`.
- Opening that LAN URL redirected, loaded the client, joined the room, and
  started the match.
- QR unit tests check finder patterns, determinism, and version growth.
- Lazy QR chunk: **22.8 KB gzipped**; initial client stays **183.5 KB gzipped**;
  total **208.3 KB** against the 300 KB budget.

## Limits

- Self-host/LAN only: a GitHub Pages HTTPS client cannot open a plain `ws://`
  LAN socket.
- Both devices must reach port 8788; firewalls and guest-network isolation
  still apply.
- No in-game camera scanner; the phone's normal camera/reader opens the link.
- WebRTC browser-host signaling still uses copy-paste codes, not QR (SDP offers
  do not fit reliably).
