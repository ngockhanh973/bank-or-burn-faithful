// Forecast panel: the list of what is coming, with numbers. Fog front,
// next doom, the sol-5 storm note, beacons lit, the rival line, the crew
// line and the skip line — all inside the existing forecast strip.
import { frontLine, beaconsLit } from '../fog/front.js';
import { stormNote } from '../fog/storm.js';
import { rivalLeadLine } from '../rival/lead.js';
import { crewForecastLine } from '../crew/lines.js';

export function forecastLines(state) {
  return [
    `FOG FORECAST · ${beaconsLit(state)} OF 6 BEACONS LIT`,
    frontLine(state),
    'EVACUATE OUTER VERGE NOW (+2 CHARTS BURN TO DRIFTSPIRE)',
    'FOG FRONT: TIER 3 REACHED MERROW — HARD FOG NOW',
    stormNote(state),
    `${beaconsLit(state)} OF 6 BEACONS STILL LIT`,
    rivalLeadLine(state),
    crewForecastLine(state),
    'SKIP TO DAWN [T] — FAST-FORWARD TO SOL 5 DAWN',
  ];
}

export function forecastHeadline(state) {
  return `FOG FORECAST · ${beaconsLit(state)} OF 6 BEACONS LIT`;
}
