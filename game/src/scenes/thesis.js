// Thesis scene (shot 1): the live flight shot. Ringed gas giant upper
// right, the Pale Lantern mid-frame with her x6 chain, the coral fog wall
// closing from the left, Brinegate beacon lit ahead, two green caches
// waiting, and the full HUD — top bar, decision banner, discovery log,
// keys. The whole game in one frame.
import { paintBackground } from '../render/background.js';
import { paintGasGiant } from '../render/planet.js';
import { paintFogBanks, paintFogWall } from '../render/fogRender.js';
import { paintShip } from '../render/shipDraw.js';
import { paintChain, paintChainBadge } from '../render/chainDraw.js';
import { paintBeacon } from '../render/beaconDraw.js';
import { paintOrbitRings } from '../render/rings.js';
import { paintVignette } from '../render/vignette.js';
import { paintHud } from '../ui/hud.js';
import { glintDrawList } from '../find/findRender.js';
import { paintGlints } from '../render/glintDraw.js';
import { VIEW_W } from '../config.js';

export const THESIS_TIME = 1.7; // fixed, so the shot is identical every load

export function paintThesis(ctx, state, time) {
  const t = time == null ? THESIS_TIME : time;
  paintBackground(ctx, state.seed, t);
  paintOrbitRings(ctx, 640, 360, [210, 300, 390]);
  // Ringed gas giant, upper right — the hero of the frame.
  paintGasGiant(ctx, 1075, 195, 148, t);
  paintFogBanks(ctx, state.seed, t);
  paintFogWall(ctx, state, t);
  // Brinegate beacon, lit, ahead of the ship.
  paintBeacon(ctx, { x: 855, y: 352, name: 'Brinegate', doomed: false }, t, {
    dockLabel: 'DOCK [F] TO BANK +387 SAFE',
  });
  // Two live caches, green and pulsing.
  paintGlints(ctx, glintDrawList([
    { kind: 'cache', x: 755, y: 478, value: 189 },
    { kind: 'cache', x: 600, y: 545, value: 189 },
  ], t));
  // Ship, chain links, badge.
  paintChain(ctx, state, t);
  paintShip(ctx, state, t, 1.35);
  paintChainBadge(ctx, state, t);
  paintVignette(ctx, VIEW_W, 720, 0.22);
  paintHud(ctx, state);
}
