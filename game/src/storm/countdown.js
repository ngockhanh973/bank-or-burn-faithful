// Countdown: the "04:54" the top bar prints. Minutes and seconds, always
// two digits, never negative. The same formatter feeds the HUD, the
// decision screen and the debrief.
export function countdownText(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function countdownLong(seconds) {
  const m = Math.floor(Math.max(0, seconds) / 60);
  const s = Math.floor(Math.max(0, seconds) % 60);
  return `${m}m ${String(s).padStart(2, '0')}s`;
}
