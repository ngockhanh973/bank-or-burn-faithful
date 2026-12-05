// Diagnostic render data: the stranded panel's layout — headline, the
// five WHY lines, the fix bar and the two buttons. Geometry only; the
// painter is ui/debrief.js's stranded twin in scenes/stranded.js.
import { WHY_STRANDED, whyStrandedHeadline } from './whyStranded.js';
import { fixLine } from './fixLine.js';

export function diagnosticPanel() {
  return {
    x: 130,
    y: 430,
    w: 1020,
    headline: whyStrandedHeadline(),
    lines: WHY_STRANDED.slice(),
    fix: fixLine(),
    buttons: [
      { key: 'F', label: '[F] TOW TO NEAREST BEACON (CONTINUE)', gold: true },
      { key: 'R', label: '[R] NEW RUN', gold: false },
    ],
  };
}
