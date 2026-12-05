// Rival board: the debrief's standings. You first at 1,234, then Sable
// Quill 900, Iori Kett 820, Vex Marlowe 720. The board is the run's
// verdict in four lines.
import { AUDIT } from '../config.js';
import { ioriFinal } from './iori.js';

export function rivalBoard(state) {
  const rows = [
    { rank: 1, name: 'YOU', banked: state.banked },
    { rank: 2, name: 'SABLE QUILL', banked: 900 },
    { rank: 3, name: 'IORI KETT', banked: ioriFinal() },
    { rank: 4, name: 'VEX MARLOWE', banked: 720 },
  ];
  return rows.sort((a, b) => b.banked - a.banked).map((r, i) => ({ ...r, rank: i + 1 }));
}

export function boardLine(row) {
  return `${row.rank}. ${row.name} — ${row.banked.toLocaleString('en-US')}`;
}

export function finalMargin(state) {
  return state.banked - 900;
}

// Head-to-head: the player's banked total against each rival, one line
// each. The board is the standings; these are the margins.
export function headToHead(state) {
  return [
    { rival: 'SABLE QUILL', margin: state.banked - 900 },
    { rival: 'IORI KETT', margin: state.banked - ioriFinal() },
    { rival: 'VEX MARLOWE', margin: state.banked - 720 },
  ];
}

export function headToHeadLine(row) {
  const verb = row.margin >= 0 ? 'LEAD' : 'TRAIL';
  return `${verb} ${row.rival} BY ${Math.abs(row.margin)}`;
}

export function closestRival(state) {
  const rows = headToHead(state).filter((r) => r.margin >= 0);
  if (rows.length === 0) return null;
  return rows.sort((a, b) => a.margin - b.margin)[0];
}
