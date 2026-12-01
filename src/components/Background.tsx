/**
 * Site backdrop: pixel-art ocean GIF. Uses ocean_bg_clean.gif — a copy of ocean_bg.gif with its 1px grey
 * border trimmed (the border showed up as grey strips at the screen edges). Original file left untouched.
 * Fixed full-viewport layer (position fixed, 100vw × 100vh, z-index -1 — see .bg-layer in index.css),
 * scaled with image-rendering: pixelated so the pixels stay crisp, cropped with object-fit: cover so it
 * never leaves a gap at the bottom. A soft vignette on top keeps the UI readable.
 */
export default function Background() {
  return (
    <div className="bg-layer" aria-hidden>
      <img src="/Backgrounds/ocean_bg_clean.gif" alt="" className="pixelated absolute inset-0 h-full w-full object-cover" />
      <div className="vignette" />
    </div>
  );
}
