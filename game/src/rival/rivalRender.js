// Rival render data: the board rows with their screen slots for the
// debrief. Geometry only; ui/debrief.js paints it.
import { rivalBoard } from './board.js';

export function boardRows(state) {
  return rivalBoard(state).map((row, i) => ({
    ...row,
    x: 950,
    y: 500 + i * 26,
    gold: row.name === 'YOU',
  }));
}

export function leadChip(state) {
  const lead = state.banked - 820;
  return lead >= 0 ? `+${lead} OVER IORI KETT` : `${lead} BEHIND IORI KETT`;
}
