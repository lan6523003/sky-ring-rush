/**
 * Sky Ring Rush — entry point.
 *
 * The playable game is implemented in index.html (single-file HTML/CSS/JS
 * using the vendored Three.js build in vendor/three.module.min.js).
 * Serve this repository root (e.g. GitHub Pages) and open index.html to play:
 * https://lan6523003.github.io/sky-ring-rush/
 */
export const GAME_URL = "./index.html";

export function start(): void {
  if (typeof window !== "undefined" && !window.location.pathname.endsWith("index.html")) {
    window.location.href = GAME_URL;
  }
}

start();
