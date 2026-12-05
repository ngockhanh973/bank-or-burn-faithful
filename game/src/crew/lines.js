// Crew lines: the exact sentences the crew speaks inside existing text
// areas — the discovery log and the forecast strip. No new panels, no new
// screens: the crew lives in the text the game already prints.
import { ileenFogCall } from './ileen.js';
import { bramOilCall } from './bram.js';
import { yukiBearingCall } from './yuki.js';

export function crewLogLine(member, fallback) {
  if (member === 'yuki') return yukiBearingCall('Cache', 42).replace('YUKI: ', 'YUKI TAN: ');
  if (member === 'ileen') return ileenFogCall(4);
  if (member === 'bram') return bramOilCall(66);
  return fallback;
}

export function crewForecastLine(state) {
  return `CREW: ${ileenFogCall(state.fogTier)} ${bramOilCall(state.oil)}`;
}

export function crewDebriefLine() {
  return 'CREW: ILEEN called the fog 3 sols out. BRAM kept the engines lit. YUKI found the last Wonder at night.';
}

// One crew line per sol of the audited run, for the debrief's story strip.
export const CREW_SOL_LINES = [
  'SOL 1 — YUKI: "First glint on the scope. It is warm."',
  'SOL 2 — BRAM: "Engines are holding. She likes the thin fog."',
  'SOL 3 — ILEEN: "Tier 3 at Merrow. The forecast was right again."',
  'SOL 4 — ILEEN: "Bank it. I can feel the dark on the hull."',
  'SOL 5 — BRAM: "Oil 22. I am not flying below that again."',
  'SOL 6 — YUKI: "Last Wonder, dead ahead. Night shift pays."',
];

export function crewSolLine(sol) {
  return CREW_SOL_LINES[Math.min(6, Math.max(1, sol)) - 1];
}

export function crewRosterLine() {
  return 'ILEEN VOSS (Navigator, "Fears the Dark") · BRAM OKONKWO (Engineer, "Light Sleeper") · YUKI TAN (Scanner, "Night Owl")';
}
