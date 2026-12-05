// The run state. One object carries everything the HUD, the scenes and the
// sim read: chain, hold, banked, oil, sol, clock, crew, rival and refits.
// The audited snapshot builders below freeze the exact numbers the four
// reference shots print, so a screenshot can never show a number the
// economy does not support.
import { AUDIT, SHIP_NAME } from '../config.js';

export function createRunState(seed) {
  return {
    seed,
    mode: 'play',
    sol: 1,
    solMax: AUDIT.sols,
    solElapsed: 0, // seconds into the current sol
    longDarkSec: AUDIT.sols * AUDIT.solSeconds,
    banked: 0,
    bankTarget: AUDIT.bankTarget,
    hold: [],
    holdValue: 0,
    holdMax: AUDIT.holdMax,
    chain: 1,
    chainMax: AUDIT.chainMax,
    oil: AUDIT.oilMax,
    oilMax: AUDIT.oilMax,
    credits: 0,
    feats: 0,
    featsMax: AUDIT.feats,
    sites: 0,
    sitesMax: AUDIT.sites,
    refitsOwned: 0,
    refitsMax: AUDIT.refits,
    refits: { engine: 0, tank: 0, scanner: 0, hull: 0 },
    system: 'Brinegate',
    fogTier: 1,
    ship: { x: 520, y: 380, angle: -0.12, vx: 0, vy: 0, thrusting: false },
    scanPing: 0,
    docked: false,
    stranded: false,
    won: false,
    over: false,
    log: [],
    spent: { burns: 0, oil: 0, refits: 0 },
    timeline: [],
    bestChain: 1,
    bestSingleBank: 0,
    oilBought: 0,
    chartsBurned: 0,
    strands: 0,
    strandLossTotal: 0,
    time: 0,
  };
}

// The sol-4 mid-run snapshot every shot is staged from: chain x6, hold 387,
// banked 746, oil 66, 04:54 to the Long Dark. Hold items sum exactly to 387
// with real find math: 189 = 18x7x1.5, 126 = 18x4x1.75, 72 = 9x8x1.0.
export function createAuditedState(shot) {
  const s = createRunState(1);
  const snap = AUDIT.shot1;
  s.mode = shot;
  s.sol = snap.sol;
  s.solElapsed = 66; // 1:06 into sol 4
  s.longDarkSec = snap.longDarkSec;
  s.banked = snap.banked;
  s.hold = [
    { name: 'Cache', kind: 'cache', base: 18, chain: 7, fog: 3, value: 189 },
    { name: 'Drowned Coffer', kind: 'cache', base: 18, chain: 4, fog: 4, value: 126 },
    { name: 'Hollow Glint', kind: 'glint', base: 9, chain: 8, fog: 1, value: 72 },
  ];
  s.holdValue = snap.holdValue;
  s.chain = snap.chain;
  s.oil = snap.oil;
  s.credits = snap.credits;
  s.feats = snap.feats;
  s.sites = snap.sites;
  s.refitsOwned = snap.refits;
  // Audited refits at sol 4: Engine T2 Twin + Scanner T1 Fresnel installed.
  s.refits = { engine: 2, tank: 0, scanner: 1, hull: 0 };
  s.system = 'Brinegate';
  s.fogTier = 4;
  s.bestChain = 6;
  // The next find waits at Pyre Caldera in fog T5: Cache 18 x chain 7 x 2.0.
  s.nextFind = snap.nextFind;
  s.log = [
    { sol: 4, text: 'Verge Relic +384 · x6' },
    { sol: 4, text: 'Deep Mote +79 · x5' },
    { sol: 4, text: 'Drowned Coffer +126 · x4' },
    { sol: 4, text: 'Tide Glint +47 · x3' },
    { sol: 4, text: 'Deep Cache +63 · x2' },
  ];
  return s;
}

// Stranded snapshot: oil 0, hold wiped, chain x7 broken, banked still 746.
export function createStrandedState() {
  const s = createAuditedState('stranded');
  s.oil = 0;
  s.hold = [];
  s.holdValue = 0;
  s.chain = 7;
  s.system = 'Pyre Caldera';
  s.fogTier = 5;
  s.longDarkSec = 246; // 04:06
  s.stranded = true;
  s.strands = 1;
  s.strandLossTotal = AUDIT.strandLoss;
  return s;
}

// Debrief snapshot: the won run, 1,234 banked, full timeline attached.
export function createDebriefState() {
  const s = createAuditedState('debrief');
  s.sol = 6;
  s.banked = AUDIT.finalBanked;
  s.hold = [];
  s.holdValue = 0;
  s.chain = 1;
  s.oil = 41;
  s.credits = 769;
  s.feats = AUDIT.featsEarned;
  s.sites = AUDIT.sitesVisited;
  s.refitsOwned = AUDIT.refitsOwnedEnd;
  s.refits = { engine: 2, tank: 1, scanner: 1, hull: 1 }; // 5 installed by the win
  s.longDarkSec = 0;
  s.won = true;
  s.over = true;
  s.timeline = AUDIT.timeline.map((t) => ({ ...t }));
  s.spent = { ...AUDIT.spentLedger };
  s.bestChain = AUDIT.bestChain;
  s.bestSingleBank = AUDIT.bestSingleBank;
  s.oilBought = AUDIT.oilBought;
  s.chartsBurned = AUDIT.chartsBurned;
  s.strands = 1;
  s.strandLossTotal = AUDIT.strandLoss;
  return s;
}

export function shipName() {
  return SHIP_NAME;
}
