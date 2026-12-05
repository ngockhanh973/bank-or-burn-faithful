// Background: the base layer of every flight scene — nebula, stars, then
// the far ringed giant's glow. Everything else paints on top of this.
import { paintNebula } from './nebula.js';
import { starLayers, paintStars } from './starfield.js';
import { VIEW_W, VIEW_H } from '../config.js';

export function paintBackground(ctx, seed, time) {
  paintNebula(ctx, VIEW_W, VIEW_H, seed, time);
  paintStars(ctx, starLayers(seed, VIEW_W, VIEW_H), time);
}

export function paintSceneBase(ctx, seed, time) {
  paintBackground(ctx, seed, time);
}
