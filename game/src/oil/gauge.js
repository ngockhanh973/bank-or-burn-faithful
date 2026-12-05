// Oil gauge: the tank read the player checks before every push. Green
// above half, gold below half, coral below 22 — the same 22 the fix line
// warns never to fly below.
export function gaugeColor(oil, max) {
  const r = oil / max;
  if (r < 0.22) return '#E4572E';
  if (r < 0.5) return '#F5B942';
  return '#7ED491';
}

export function gaugeFill(oil, max, width) {
  return Math.max(0, Math.min(1, oil / max)) * width;
}

export function gaugeLabel(state) {
  return `OIL ${Math.floor(state.oil)}/${state.oilMax}`;
}
