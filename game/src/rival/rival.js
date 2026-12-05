// Rivals: the other chart-runners in the shoal. They are not decoration —
// their banked totals come from the same sim that prices the player's
// routes, so the lead the HUD prints is a real number that moves.
export const RIVALS = [
  { id: 'iori', name: 'IORI KETT', final: 820 },
  { id: 'sable', name: 'SABLE QUILL', final: 900 },
  { id: 'vex', name: 'VEX MARLOWE', final: 720 },
];

export function rivalById(id) {
  return RIVALS.find((r) => r.id === id) || RIVALS[0];
}

export function rivalNames() {
  return RIVALS.map((r) => r.name);
}
