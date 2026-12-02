/* Stub for the optional jsQR decoder. PixelQR only needs it for in-browser
 * decode verification, which the game does not bundle. Reading QR images at
 * runtime is intentionally unsupported here. */
module.exports = function jsQR() {
  throw new Error('jsQR is not bundled');
};
