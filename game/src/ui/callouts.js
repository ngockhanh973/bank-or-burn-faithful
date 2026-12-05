// Callouts: the one story sentence per shot. Shot 1 warns about the last
// runner; shot 3 names the fog; shot 4 names the win. One line, never
// more — the story is a whisper, not a wall of text.
export const CALLOUTS = {
  thesis: 'The fog took the last runner at chain x7. — Don\'t be the next.',
  decision: 'Three lanes. One of them is the way home. Two of them are not.',
  stranded: 'The fog does not hurry. It does not need to.',
  debrief: 'The lantern is still lit. So are you.',
};

export function calloutFor(shot) {
  return CALLOUTS[shot] || CALLOUTS.thesis;
}

export function paintCallout(ctx, shot, x, y) {
  ctx.save();
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillStyle = '#D8CBAF';
  ctx.textAlign = 'left';
  ctx.fillText(calloutFor(shot), x, y);
  ctx.restore();
}

// Sol callouts: the one-line lesson the game pins to the screen at the
// start of each sol. The player reads one sentence, not a manual.
export function solCallout(sol) {
  return [
    'SOL 1 — FLY. BANK. LEARN.',
    'SOL 2 — THE CHAIN STARTS TO PAY.',
    'SOL 3 — THE FOG KEEPS ITS PROMISES.',
    'SOL 4 — THE RIM CALLS. BANK BEFORE IT.',
    'SOL 5 — DEAD CALM. STEADY HANDS.',
    'SOL 6 — THE LONG DARK. BANK EVERYTHING.',
  ][Math.min(6, Math.max(1, sol)) - 1];
}

export function warningCallout(state) {
  if (state.oil < 22) return 'OIL BELOW 22 — BUY OR BANK';
  if (state.chain >= 6) return `CHAIN x${state.chain} — BANK BEFORE THE RIM`;
  if (state.fogTier >= 4) return `FOG T${state.fogTier} — THE WALL IS CLOSE`;
  return null;
}
