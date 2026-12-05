// Best-run persistence. Only the best banked total and the best chain are
// kept; nothing else leaves the machine. All access is guarded: a blocked
// store must never break the game.
const KEY = 'bank-or-burn-best-v1';

export function loadBest() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { banked: 0, chain: 1 };
    const parsed = JSON.parse(raw);
    return {
      banked: Number(parsed.banked) || 0,
      chain: Number(parsed.chain) || 1,
    };
  } catch {
    return { banked: 0, chain: 1 };
  }
}

export function saveBest(state) {
  try {
    const best = loadBest();
    const next = {
      banked: Math.max(best.banked, state.banked),
      chain: Math.max(best.chain, state.bestChain || 1),
    };
    window.localStorage.setItem(KEY, JSON.stringify(next));
    return next;
  } catch {
    return { banked: state.banked, chain: state.bestChain || 1 };
  }
}

export function isNewBest(state) {
  const best = loadBest();
  return state.banked > best.banked;
}

// Run history: the last five finished runs, newest first. The debrief's
// "NEW BEST" line and the title screen's memory both read from here.
const HISTORY_KEY = 'bank-or-burn-history-v1';

export function loadHistory() {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

export function recordRun(state) {
  try {
    const history = loadHistory();
    history.unshift({
      banked: state.banked,
      sols: state.sol,
      bestChain: state.bestChain || 1,
      sites: state.sites,
      feats: state.feats,
      won: state.banked >= 1000,
      at: Date.now(),
    });
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 5)));
    return history;
  } catch {
    return [];
  }
}

export function historySummary() {
  const h = loadHistory();
  if (h.length === 0) return 'NO RUNS YET — FLY THE FIRST ONE.';
  const wins = h.filter((r) => r.won).length;
  const best = Math.max(...h.map((r) => r.banked));
  return `${h.length} RUN${h.length === 1 ? '' : 'S'} · ${wins} WON · BEST ${best.toLocaleString('en-US')}`;
}
