// Decision banner: the giant middle headline of the thesis shot — the
// dilemma in one line. Bank the safe 387, push for 252 more, or strand
// and lose it all. The sub-line is the live advice, with the same numbers.
import { drawPanel } from './panel.js';
import { liveAdvice } from '../diagnostic/advice.js';
import { AUDIT } from '../config.js';

export function paintDecisionBanner(ctx, state) {
  const x = 310;
  const y = 108;
  const w = 660;
  const h = 78;
  drawPanel(ctx, x, y, w, h, { borderColor: '#F5B942', borderWidth: 2.5 });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText(
    `CHAIN x${state.chain} — ONE MORE FIND +${AUDIT.shot1.nextFind} · STRAND -${state.holdValue}`,
    640, y + 34,
  );
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillStyle = '#F2E8D5';
  ctx.fillText(liveAdvice(state), 640, y + 60);
  ctx.restore();
}

export function bannerLine(state) {
  return `CHAIN x${state.chain} — BANK +${state.holdValue} SAFE · PUSH ON +${AUDIT.shot1.nextFind} · STRAND -${state.holdValue}`;
}
