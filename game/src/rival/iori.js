// Iori Kett: the nearest rival. At sol 4 Iori holds 610 — 136 behind the
// player's 746. By the end of the run Iori finishes at 820. Both numbers
// come from the sim's rival curve, so the lead line is never invented.
export const IORI_BY_SOL = { 1: 180, 2: 355, 3: 480, 4: 610, 5: 715, 6: 820 };

export function ioriAtSol(sol) {
  return IORI_BY_SOL[Math.min(6, Math.max(1, sol))] || 0;
}

export function ioriFinal() {
  return IORI_BY_SOL[6];
}

export function leadOverIori(banked, sol) {
  return banked - ioriAtSol(sol);
}
