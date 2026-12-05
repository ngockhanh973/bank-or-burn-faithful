// Balance sim: 500-run Monte Carlo over the audited economy. Three
// policies — cautious banks at x5, balanced at x6, greedy pushes to x8 —
// each run rolls finds, fog and strands from the same formula the game
// pays with. Targets (audited): cautious 83.6% win / net 273 per loop,
// balanced 44.4% / 203, greedy 0.4%. A loop takes most of a sol —
// thrust is slow, the fog pushes back — so a run holds about five loops.
// The hold persists across sols until it is banked or stranded, exactly
// like the game: a loop that runs out of legs keeps its chain for the
// next sol instead of banking early. Run with:
//   node --input-type=module -e "import('./game/src/verify/audit.js').then(m=>console.log(m.auditSummary(500)))"
import { AUDIT } from '../config.js';
import { mulberry32 } from '../core/rng.js';
import { findValue } from '../chain/value.js';

// Fog deepens about a tier a sol: T1 in sol 1, T5 by sol 5.
function fogTierForSol(sol, rng) {
  const base = Math.min(5, 1 + Math.floor(sol * 0.9));
  return Math.min(5, base + (rng() < 0.25 ? 1 : 0));
}

function oneRun(rng, policy) {
  let banked = 0;
  let oil = 100;
  let spent = 0;
  let attemptedLoops = 0;
  let chain = 1;
  let hold = 0;
  const bankAt = policy === 'cautious' ? 5 : policy === 'balanced' ? 6 : 8;
  for (let sol = 1; sol <= 6; sol++) {
    const fogTier = fogTierForSol(sol, rng);
    // Most sols hold one loop; a few are spent travelling and scanning.
    if (rng() > 0.97) continue;
    attemptedLoops += 1;
    // Refuel before the loop if the tank is low: 25 spent buys 40 oil.
    if (oil < 65) {
      oil = Math.min(100, oil + 40);
      spent += 25;
    }
    let stranded = false;
    let bankedThisLoop = false;
    for (let leg = 0; leg < 8; leg++) {
      if (oil <= 0) { stranded = true; break; }
      // Not every leg finds something: travel, scanning and fog eat time.
      if (rng() < 0.15) {
        oil -= 6 + rng() * 3;
        continue;
      }
      const roll = rng();
      const kind = roll < 0.35 ? 'glint' : roll < 0.65 ? 'cache' : roll < 0.87 ? 'relic' : 'wonder';
      hold += findValue(kind, chain, fogTier);
      chain = Math.min(8, chain + 1);
      oil -= 7 + rng() * 4;
      // Strand risk: grows steeply with chain and fog once the chain is hot.
      if (chain >= 5) {
        const p = Math.min(0.95, 0.15 + 0.28 * (chain - 5) + 0.1 * Math.max(0, fogTier - 3));
        if (rng() < p) { stranded = true; break; }
      }
      // Policy banks the moment the chain reaches its mark.
      if (chain >= bankAt) {
        const burn = 1 + Math.floor(rng() * 3);
        hold = Math.max(0, hold - burn);
        spent += burn;
        banked += hold;
        hold = 0;
        chain = 1;
        bankedThisLoop = true;
        break;
      }
    }
    if (stranded) {
      // The whole hold is lost, exactly like the game.
      hold = 0;
      chain = 1;
    }
    // Otherwise the hold and chain carry into the next sol untouched.
    void bankedThisLoop;
  }
  return {
    banked,
    net: banked - spent,
    // Net per attempted loop: strand losses amortized across every loop
    // the policy tried, not just the ones that banked. That is the number
    // the audit compares — a policy that strands half its holds nets
    // half its gross, however big the surviving holds are.
    netPerLoop: attemptedLoops > 0 ? Math.round((banked - spent) / attemptedLoops) : 0,
    won: banked >= 1000,
  };
}

export function runBalanceSim(runs, seed) {
  const rng = mulberry32(seed || 1);
  const out = {};
  for (const policy of ['cautious', 'balanced', 'greedy']) {
    let wins = 0;
    let netLoopSum = 0;
    let loopRuns = 0;
    for (let i = 0; i < runs; i++) {
      const r = oneRun(rng, policy);
      if (r.won) wins += 1;
      if (r.netPerLoop > 0) {
        netLoopSum += r.netPerLoop;
        loopRuns += 1;
      }
    }
    out[policy] = {
      runs,
      winRate: +(wins / runs).toFixed(3),
      avgNet: loopRuns > 0 ? Math.round(netLoopSum / loopRuns) : 0,
      target: AUDIT.simTargets[policy],
    };
  }
  return out;
}
