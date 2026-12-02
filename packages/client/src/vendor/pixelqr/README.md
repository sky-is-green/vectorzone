# Vendored PixelQR

Source: https://github.com/sky-is-green/pixelqr
Vendored from workspace `pixelqr/` at commit `e8b08ff`.

Only the standard QR backend is used. `lib/jsQR.js` is replaced by a stub:
the game generates QR images but does not decode them in-browser. Tests can
verify generated matrices with the real jsQR separately.
