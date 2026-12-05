// Ship render data: the hull's draw parameters for one frame — position,
// angle, plume, lantern glow, chain badge. Geometry only; the painter is
// render/shipDraw.js.
import { plumeLength } from './thrustPlume.js';
import { lanternGlowRadius, lanternFlicker } from './lantern.js';
import { chainLinkCount } from '../chain/trail.js';

export function shipFrame(state, time) {
  return {
    x: state.ship.x,
    y: state.ship.y,
    angle: state.ship.angle,
    thrusting: state.ship.thrusting,
    plume: plumeLength(state.ship, time),
    glow: lanternGlowRadius(state) * lanternFlicker(time),
    chainLinks: chainLinkCount(state.chain),
    stranded: state.stranded,
  };
}
