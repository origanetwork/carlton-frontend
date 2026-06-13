/** Carlton logo palette — shared between CSS and Three.js */
export const BRAND = {
  black: "#000000",
  teal: "#205F66",
  tealLight: "#2E8A94",
  tealBright: "#3CB8C4",
  tealGlow: "#5FD4DE",
  tealDark: "#164A50",
  foreground: "#E2F0F2",
  muted: "#5A7D82",
  bullish: "#3CB8C4",
  bearish: "#E85D5D",
} as const;

export const MOTION = {
  ease: [0.22, 1, 0.36, 1] as const,
  duration: {
    fast: 0.3,
    normal: 0.6,
    slow: 0.9,
  },
};
