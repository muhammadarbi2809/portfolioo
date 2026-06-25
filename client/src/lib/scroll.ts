/**
 * Global scroll-progress signal (0..1 across whole page).
 * Updated by Lenis in App; read by the 3D scene + UI without React re-renders.
 */
export const scrollState = {
  progress: 0, // 0..1 page progress
  velocity: 0,
  mouseX: 0, // -1..1
  mouseY: 0, // -1..1
};

if (typeof window !== "undefined") {
  window.addEventListener("mousemove", (e) => {
    scrollState.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    scrollState.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
  });
}

/** Smooth lerp helper */
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
