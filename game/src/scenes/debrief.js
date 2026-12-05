// Debrief scene (shot 4): the victory screen. Nebula behind, the
// Chartmaster headline, seven stat tiles, the sol timeline, the
// postmortem, the rival board and the BURN → CHAIN → BANK guide.
import { paintBackground } from '../render/background.js';
import { paintDebrief } from '../ui/debrief.js';

export function paintDebriefScene(ctx, state, time) {
  const t = time == null ? 1.7 : time;
  paintBackground(ctx, state.seed, t);
  paintDebrief(ctx, state);
}
