/**
 * Single source of truth for the Tơ Wedding design tokens.
 * Change a value here and it propagates everywhere: Tailwind utility
 * classes (via tailwind.config.ts, e.g. `bg-maroon`, `text-text-secondary`)
 * and any component that needs the raw value (e.g. dynamic inline colors).
 */

export const colors = {
  cream: "#FAF7F2",
  ink: "#2B1F1B",
  maroon: "#591707",
  "maroon-hover": "#7A2313",
  blush: "#F3ECE6",
  border: "#E6DDD3",
  gold: "#C9A96E",
  "text-secondary": "#5C514C",
  "text-muted": "#9A8F88",
  success: "#4A6B4A",
  "success-bg": "#EAF0EA",
  "success-border": "#D8E4D8",
  warning: "#B07D2B",
  "warning-bg": "#F7EEDD",
  "warning-border": "#EBD9B8",
  "neutral-bg": "#F1EDE9",
  "dark-card": "#3A2B24",
  "dark-border": "#4C3A30",
  "cream-on-dark": "#EFE7DC",
  "muted-on-dark": "#C9BEB4",
  "vnpay-blue": "#0055A5",
  "vnpay-bg": "#EAF1FA",
  "vnpay-border": "#D3E3F3",
  "selected-bg": "#F9F1EF",
  "idle-radio": "#CFC3B8",
  panel: "#FCFAF7",
  "step-line": "#EAE0E2",
  "ring-idle": "#E4D3BE",
  "active-row-border": "#E8D0C9",
  selection: "#F1E4D9",
} as const;

export const fonts = {
  serif: "var(--font-serif)",
  sans: "var(--font-sans)",
} as const;

export type ColorToken = keyof typeof colors;
