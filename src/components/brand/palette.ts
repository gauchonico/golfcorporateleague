/**
 * GCL palette for SVG/canvas use (Tailwind classes can't reach SVG attributes).
 * Mirrors the @theme tokens in src/app/globals.css. Keep the two in sync.
 *
 * Core brand guideline colours: forest, fairway, gold, ivory, charcoal.
 * Everything else is a tint or shade derived from those five.
 */
export const brand = {
  // core
  forest: "#123D2B",
  fairway: "#397B4E",
  gold: "#C7A45D",
  ivory: "#F7F5EF",
  charcoal: "#202722",
  stone: "#5F6B63",
  // derived
  forest950: "#0A2419",
  forest800: "#184A35",
  fairway300: "#8FBF98",
  fairway100: "#DCEBDC",
  gold700: "#7A5D22",
  gold300: "#E2CC98",
  gold100: "#F3EAD4",
} as const;
