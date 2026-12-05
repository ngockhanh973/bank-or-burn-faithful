// Title: the one-line rule banner that tops every flight shot — "BANK OR
// BURN — BURN CHARTS TO FLY · CHAIN FINDS TO MULTIPLY · BANK OR LOSE IT
// ALL". The whole game, in one line, before the player has pressed a key.
import { GAME_TITLE, GAME_TAGLINE } from '../config.js';

export function paintTitleBanner(ctx, y) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText(`${GAME_TITLE} — ${GAME_TAGLINE}`, 640, y || 22);
  ctx.restore();
}

export function titleText() {
  return `${GAME_TITLE} — ${GAME_TAGLINE}`;
}
