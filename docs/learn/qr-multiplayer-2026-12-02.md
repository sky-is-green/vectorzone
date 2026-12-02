# PixelQR online joins — 2026-12-02

## What landed

- The WebRTC host lobby shows a short join code and a scannable QR.
- The QR encodes the online join URL:
  `https://sky-is-green.github.io/vectorzone/?webrtc=join&code=ABCDE`
- Scanning with a phone opens the game with the code filled in; the guest just
  confirms the name and joins.
- `COPY QR`, `COPY LINK`, and the visible code cover manual sharing too.
- PixelQR is vendored as a lazy chunk; it is not part of the initial load.

## Why the standard backend

PixelQR's custom circular backend is only readable by its own reader. A join
code has to be readable by any phone camera, so the game uses the standard
layout. The custom backend stays a profile-picture feature.

## Capacity

The online join URL is short enough for QR v6-ish at level H. The tank preset
is centred into whatever drawable surface the version provides. No SDP or
session data is in the QR — only the game URL and the short room code.

## Verification

- `zbarimg` decoded a rendered lobby QR as the expected `?webrtc=join&code=...`
  URL.
- Opening that URL on the phone-sized viewport joined the same WebRTC room.
- QR unit tests check finder patterns, determinism, and version growth.
- Lazy QR chunk: **22.8 KB gzipped**.

## Limits

- The QR opens the public game URL, so the host and guest must both be able to
  load the game (GitHub Pages or the host's copy).
- WebRTC uses STUN plus PeerJS's public TURN fallback; a few locked-down
  networks still fail.
