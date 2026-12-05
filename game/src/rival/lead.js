// Rival lead: the one line in the forecast strip that names the race.
// "YOU LEAD IORI KETT BY 136 — BANK IT BEFORE THEY CATCH UP" — 136 is
// 746 banked minus Iori's 610 at sol 4, straight from the sim state.
import { leadOverIori } from './iori.js';

export function rivalLeadLine(state) {
  const lead = leadOverIori(state.banked, state.sol);
  if (lead >= 0) return `YOU LEAD IORI KETT BY ${lead} — BANK IT BEFORE THEY CATCH UP`;
  return `IORI KETT LEADS YOU BY ${-lead} — PUSH HARDER OR BANK SAFER`;
}

export function leadValue(state) {
  return leadOverIori(state.banked, state.sol);
}
