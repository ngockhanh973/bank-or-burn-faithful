// Discovery log: the five most recent finds, newest first, each with its
// real value and chain. The log is the game's memory — and the crew's
// voices live in it, attributed, inside this existing panel.
import { crewLogLine } from '../crew/lines.js';

export function pushLog(state, text, sol) {
  state.log.unshift({ sol: sol ?? state.sol, text });
  if (state.log.length > 5) state.log.length = 5;
}

export function logWithCrew(state) {
  // Two of the five lines carry crew voices: Yuki calls the glints, Ileen
  // reads the fog. The lines stay inside the existing log panel.
  const lines = state.log.map((e) => e.text);
  const out = lines.slice();
  if (out.length >= 2) out[1] = crewLogLine('yuki', out[1]);
  if (out.length >= 4) out[3] = crewLogLine('ileen', out[3]);
  return out;
}

export function logLine(entry) {
  return `S${entry.sol} ${entry.text}`;
}
