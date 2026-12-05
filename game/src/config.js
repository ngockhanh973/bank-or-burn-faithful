// BANK OR BURN — shared constants.
// One poster palette, one audited economy, one canvas size. Every module
// reads its numbers from here so the HUD, the shots and the sim can never
// disagree with each other.
export const VIEW_W = 1280;
export const VIEW_H = 720;

export const PALETTE = {
  gold: '#F5B942',
  goldDim: '#C98F2B',
  goldPale: '#F7D774',
  tealDeep: '#0E3A3A',
  tealMid: '#155E5E',
  tealGlow: '#2E8B8B',
  cream: '#F2E8D5',
  creamDim: '#D8CBAF',
  coral: '#E4572E',
  coralSoft: '#F08A5C',
  red: '#C0392B',
  ink: '#0A1A1E',
  panel: 'rgba(8, 24, 28, 0.88)',
  panelSolid: '#0B2024',
  panelCream: '#F2E8D5',
  lineGold: '#F5B942',
  lineTeal: '#2E8B8B',
  textDark: '#12262A',
  textMuted: '#9FB8B0',
  green: '#7ED491',
  greenDeep: '#2F9E5F',
};

// Audited economy (Monte Carlo + real CDP run, base 951c6e8f). These numbers
// are the truth: never invent a bigger one, never let a sum drift from them.
export const AUDIT = {
  findBase: { glint: 9, cache: 18, relic: 32, wonder: 52 },
  fogMult: [1.0, 1.25, 1.5, 1.75, 2.0], // tiers 1..5
  chainMin: 1,
  chainMax: 8,
  holdMax: 10,
  oilMax: 100,
  oilPerSecond: 1, // thrust burns 1 oil / second
  oilBuyCredits: 25, // 25 credits buys 40 oil at a beacon
  oilBuyAmount: 40,
  bankTarget: 1000,
  systems: 24,
  sites: 96,
  feats: 60,
  refits: 12,
  beacons: 6,
  sols: 6,
  solSeconds: 120, // one sol = 2:00 of real time
  // Audited run timeline: cumulative banked at the end of each sol.
  timeline: [
    { sol: 1, label: 'first bank', gain: 225, total: 225 },
    { sol: 2, label: 'banked', gain: 237, total: 462 },
    { sol: 3, label: 'banked', gain: 284, total: 746 },
    { sol: 4, label: 'stranded', gain: -369, total: 746 },
    { sol: 5, label: 'banked', gain: 216, total: 962 },
    { sol: 6, label: 'banked', gain: 272, total: 1234 },
  ],
  finalBanked: 1234,
  spent: 465, // burns 15 + oil 150 + refits 300 (audited ledger)
  net: 769, // 1234 banked - 465 spent
  spentLedger: { burns: 15, oil: 150, refits: 300 },
  strandLoss: 369, // charts lost in the sol-4 strand at chain x7, fog T5
  bestChain: 7,
  bestSingleBank: 284,
  oilBought: 118,
  chartsBurned: 15,
  sitesVisited: 30,
  featsEarned: 40,
  refitsOwnedEnd: 5,
  // Balance-sim targets (500-run Monte Carlo).
  simTargets: { cautious: { win: 0.836, net: 273 }, balanced: { win: 0.444, net: 203 }, greedy: { win: 0.004 } },
  // Shot-1 snapshot (sol 4, mid-run): the numbers the thesis shot prints.
  shot1: {
    chain: 6, holdCount: 3, holdValue: 387, banked: 746,
    oil: 66, sol: 4, longDarkSec: 294, // 04:54
    feats: 29, sites: 21, refits: 2, credits: 576,
    nextFind: 252, // Cache 18 x chain 7 x fog T5 2.0 at Pyre Caldera
    nextFindSite: 'Pyre Caldera',
  },
};

export const SHIP_NAME = 'LV "PALE LANTERN"';
export const GAME_TITLE = 'BANK OR BURN';
export const GAME_TAGLINE = 'BURN CHARTS TO FLY · CHAIN FINDS TO MULTIPLY · BANK OR LOSE IT ALL';
export const GAME_TITLE_FULL =
  'BANK OR BURN — burn charts to fly, chain finds x8, bank 1,000 or lose it all: 24 systems · 96 sites · 60 feats';
