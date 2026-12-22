// The site's shared motion vocabulary: the numbers and the single easing curve that every
// animated surface uses, so motion stays consistent and restrained. These mirror the CSS tokens
// in globals.css (--ease-out and the durations below); the animations themselves are CSS
// transitions and keyframes driven by lightweight browser APIs (see use-in-view.ts), not an
// animation library — nothing here ships framer-motion to the browser.
//
// Principles:
//   - Motion draws attention or confirms an action; it never runs continuously in a way that
//     distracts from reading.
//   - Everything degrades to nothing under prefers-reduced-motion (handled by the global media
//     query in globals.css).
//   - Reveals move with transform and opacity only, so a hidden element still occupies its box
//     and nothing reflows when it animates in (no layout shift).

/** Milliseconds, matched to the CSS tokens. */
export const MS = {
  micro: 150, // hovers, presses, colour changes
  base: 320, // section and element reveals
  slow: 520, // the hero's one page-load reveal
} as const;

/** The site's single easing curve (globals.css --ease-out). */
export const EASE_OUT = "cubic-bezier(0.2, 0.7, 0.2, 1)";

/** Default viewport trigger for reveals: a little before the element is fully on screen, once. */
export const viewportOnce = { amount: 0.2, rootMargin: "0px 0px -10% 0px" } as const;
