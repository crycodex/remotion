export const COLORS = {
  bg: "#0A0E1A",
  bgCard: "#111827",
  bgCard2: "#1A2235",
  accent: "#6C63FF",
  accentLight: "#8B84FF",
  teal: "#00D4AA",
  orange: "#FF6B35",
  white: "#FFFFFF",
  gray: "#94A3B8",
  grayDark: "#1E293B",
};

// Each scene duration in frames (30fps)
// TransitionSeries subtracts transition frames from total
export const SCENE_DURATIONS = {
  intro: 100,
  problem: 90,
  solution: 100,
  features: 110,
  cta: 100,
};

export const TRANSITION_DURATION = 18; // frames per transition

// Total = sum(scenes) - transitions*(count-1)
// 500 - 18*4 = 428 frames (~14.3s)
export const TOTAL_FRAMES =
  Object.values(SCENE_DURATIONS).reduce((a, b) => a + b, 0) -
  TRANSITION_DURATION * (Object.keys(SCENE_DURATIONS).length - 1);
