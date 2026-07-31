/**
 * Shared scroll lock for overlays (mobile drawer, booking modal).
 * Uses a counter so two overlays can't unlock each other, and dispatches
 * events that SmoothScroll listens to so Lenis pauses too.
 */
let depth = 0;

export function lockScroll() {
  depth += 1;
  if (depth === 1) {
    document.documentElement.classList.add("scroll-locked");
    window.dispatchEvent(new CustomEvent("lenis-stop"));
  }
}

export function unlockScroll() {
  depth = Math.max(0, depth - 1);
  if (depth === 0) {
    document.documentElement.classList.remove("scroll-locked");
    window.dispatchEvent(new CustomEvent("lenis-start"));
  }
}
