// Refit render data: the shop's grid — four lines, three tiers each, with
// the status (INSTALLED / price / LOCKED) the painter needs. Geometry
// only; refitUi.js paints it.
import { shopState } from './shop.js';

export function refitGrid(state, x, y, w, colW) {
  const lines = shopState(state);
  return lines.map((line, li) => ({
    name: line.name,
    y: y + li * 108,
    tiers: line.tiers.map((t, ti) => ({
      name: t.name,
      desc: t.desc,
      price: t.price,
      status: t.status,
      x: x + ti * (colW + 8),
      y: y + li * 108 + 22,
      w: colW,
      h: 52,
    })),
  }));
}

export function refitHeader(state) {
  return `REFIT BAY (${state.refitsOwned}/12) · CREDITS ${state.credits}`;
}
