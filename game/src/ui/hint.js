// First-move hint: the one line a new player cannot miss. Press W, fly
// into the green glint — the first find, the first chain link, the first
// number jumping, all inside five seconds.
import { drawPanel } from './panel.js';

export function paintFirstMoveHint(ctx, state) {
  if (state.sites > 0 || state.banked > 0) return;
  const x = 380;
  const y = 640;
  const w = 520;
  const h = 44;
  drawPanel(ctx, x, y, w, h, { borderColor: '#7ED491', borderWidth: 2 });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = '#7ED491';
  ctx.fillText('PRESS W — FLY INTO THE GREEN GLINT (1 CHART · CHAIN x2)', 640, y + 28);
  ctx.restore();
}

export function hintText() {
  return 'PRESS W — FLY INTO THE GREEN GLINT';
}

// Hints rotate: the first-move hint changes with the state, so the player
// is never told the same thing twice in a row.
export function rotatingHint(state, step) {
  const hints = [
    'W TO FLY · SPACE TO SCAN · F TO DOCK AND BANK',
    'CHAIN FINDS TO MULTIPLY — BANK AT x6',
    'OIL BELOW 22? BUY 40 FOR 25 AT A BEACON',
    'THE FORECAST NAMES THE FOG 3 SOLS EARLY',
    'T SKIPS TO DAWN — THE DARK WILL WAIT',
    'A WONDER IN FOG T5 IS WORTH 52 × CHAIN',
  ];
  return hints[step % hints.length];
}

export function firstMoveHint(state) {
  if (state.sites === 0) return 'FLY WITH W — THE FIRST GLINT IS DEAD AHEAD';
  if (state.hold.length === 0) return 'SCAN WITH SPACE — THE PING LIGHTS THE NEAREST FINDS';
  if (state.chain >= 4) return `CHAIN x${state.chain} — DOCK WITH F TO BANK +${state.holdValue}`;
  return 'W TO FLY · SPACE TO SCAN · F TO DOCK';
}
