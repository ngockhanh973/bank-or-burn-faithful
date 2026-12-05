// Refit lines: the four upgrade families, their flavour and their install
// order. A line is a commitment — credits spent on engines are credits not
// spent on tanks, and the fog punishes the gap.
import { REFIT_LINES } from './refits.js';

export const LINE_FLAVOR = {
  engine: 'Burn less oil to fly further on every thrust.',
  tank: 'Carry more oil, so the rim stops being a death sentence.',
  scanner: 'See glints further out, through thicker fog.',
  hull: 'Hold a line in deep fog instead of being shoved around.',
};

export function lineFlavor(lineId) {
  return LINE_FLAVOR[lineId] || '';
}

export function lineNames() {
  return REFIT_LINES.map((l) => l.name);
}

export function lineById(lineId) {
  return REFIT_LINES.find((l) => l.id === lineId) || null;
}
