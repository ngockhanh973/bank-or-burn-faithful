// Discovery: the moment a find is made. The toast names the find, its
// value and its chain — and the log keeps it. Discoveries are the only
// way the site counter moves.
export function discoveryText(find) {
  return `${find.name} +${find.value} at chain x${find.chain}`;
}

export function discoveryToast(find) {
  return `FOUND +${find.value} · CHAIN x${find.chain}`;
}

export function isWonder(find) {
  return find.kind === 'wonder';
}

// Discovery streaks: consecutive finds without banking. A streak of three
// or more is the chain doing its work — the log says so.
export function streakOf(hold) {
  return hold.length;
}

export function streakLabel(hold) {
  const n = streakOf(hold);
  if (n >= 6) return `STREAK x${n} — THE CHAIN IS SINGING`;
  if (n >= 4) return `STREAK x${n} — PUSHING HARD`;
  if (n >= 2) return `STREAK x${n}`;
  return 'FIRST FIND OF THE CHAIN';
}

// Best single find of the run, for the debrief's bragging line.
export function bestFind(hold, previous) {
  let best = previous || null;
  for (const f of hold) {
    if (!best || f.value > best.value) best = f;
  }
  return best;
}

export function bestFindLine(best) {
  if (!best) return 'NO FINDS YET';
  return `BEST FIND: ${best.name} +${best.value} AT CHAIN x${best.chain}`;
}
