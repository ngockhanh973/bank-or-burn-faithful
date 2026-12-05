// Overlays: the paused veil, the low-oil warning and the new-run prompt.
// They paint on top of the flight scene without replacing it — the game
// is still visible behind the words, so the player never loses the thread.
import { VIEW_W, VIEW_H } from '../config.js';
import { isLow, isDry } from '../oil/tank.js';

export function paintOverlays(ctx, play) {
  const { state } = play;
  if (play.paused) {
    ctx.save();
    ctx.fillStyle = 'rgba(6,18,26,0.62)';
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx.font = 'bold 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F5B942';
    ctx.fillText('PAUSED', 640, 340);
    ctx.font = 'bold 18px Georgia, serif';
    ctx.fillStyle = '#F2E8D5';
    ctx.fillText('[P] TO RESUME · [R] NEW RUN · [T] SKIP TO DAWN', 640, 380);
    ctx.restore();
    return;
  }
  if (state.over) return;
  if (isDry(state)) {
    paintWarning(ctx, 'TANK DRY — DRIFT ONLY · FIND A BEACON OR BURN TO JUMP');
  } else if (isLow(state)) {
    paintWarning(ctx, 'OIL LOW — BANK AT CHAIN x6 OR BUY 40 OIL AT A BEACON');
  }
}

function paintWarning(ctx, text) {
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(text).width + 36;
  ctx.fillStyle = 'rgba(228,87,46,0.92)';
  ctx.fillRect(640 - w / 2, 668, w, 34);
  ctx.fillStyle = '#F2E8D5';
  ctx.textAlign = 'center';
  ctx.fillText(text, 640, 690);
  ctx.restore();
}
