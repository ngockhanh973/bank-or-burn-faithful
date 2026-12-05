// Fog rendering data: the wall's edge points and the bank ellipses for one
// frame. Pure geometry — the canvas code in render/fogRender.js paints it.
import { wallX, isEngulfing } from './wall.js';
import { wallCurve } from './fogMath.js';
import { fogBanks, bankX } from './bank.js';
import { VIEW_H } from '../config.js';

export function wallEdgePoints(state, time, step) {
  const pts = [];
  const x0 = wallX(state, time);
  for (let y = 0; y <= VIEW_H; y += step || 24) {
    pts.push({ x: x0 + wallCurve(y, VIEW_H), y });
  }
  return pts;
}

export function wallState(state) {
  return { engulfing: isEngulfing(state), x: wallX(state, 0) };
}

export function banksForFrame(seed, time, width) {
  return fogBanks(seed).map((b) => ({ ...b, drawX: bankX(b, time, width) }));
}
