// Play scene: the playable game. Thrust, scan, collect, chain, burn,
// bank, refit, strand, win — the whole loop, driven by the same state,
// the same formulas and the same painters as the four staged shots.
import { createRunState, createStrandedState, createDebriefState } from '../core/state.js';
import { createEntityState, tickEntities } from '../entities/entityState.js';
import { applyThrust } from '../oil/thrust.js';
import { applyFogDrift } from '../fog/drift.js';
import { advanceClock } from '../core/clock.js';
import { advanceSol } from '../storm/solAdvance.js';
import { firePing, updatePing, pingLabel } from '../find/ping.js';
import { visibleRange } from '../fog/visibility.js';
import { collectGlint } from '../find/collect.js';
import { liveGlints, glintHit } from '../entities/glintEntity.js';
import { bankHold } from '../beacon/bank.js';
import { inDockRange, dock } from '../beacon/dock.js';
import { applyStrand, canStrand } from '../chain/break.js';
import { buyOil } from '../oil/shop.js';
import { installRefit } from '../refit/install.js';
import { auditedRoutes } from '../burn/routePlanner.js';
import { warpTo } from '../burn/warp.js';
import { updateParticles, spawnBurst } from '../entities/particle.js';
import { updateFeatToast, showFeatToast } from '../feat/toast.js';
import { checkFeats } from '../feat/featCheck.js';
import { earnFeat } from '../feat/counter.js';
import { saveBest } from '../core/save.js';
import { playPing, createAudio } from '../audio/ping.js';
import { playBankChime } from '../audio/chime.js';
import { playStrandSting } from '../audio/sting.js';
import { paintBackground } from '../render/background.js';
import { paintGasGiant, paintLavaWorld } from '../render/planet.js';
import { paintFogBanks, paintFogWall } from '../render/fogRender.js';
import { paintShip } from '../render/shipDraw.js';
import { paintChain, paintChainBadge } from '../render/chainDraw.js';
import { paintBeacon } from '../render/beaconDraw.js';
import { paintScanRing } from '../render/scanRing.js';
import { paintVignette } from '../render/vignette.js';
import { paintHud } from '../ui/hud.js';
import { paintFirstMoveHint } from '../ui/hint.js';
import { glintDrawList } from '../find/findRender.js';
import { paintDecision } from './decision.js';
import { paintStranded } from './stranded.js';
import { paintDebriefScene } from './debrief.js';
import { createInputState } from '../core/input.js';
import { paintToast } from '../ui/toast.js';
import { paintOverlays } from './overlay.js';
import { paintHelp } from './help.js';
import { paintGlints } from '../render/glintDraw.js';
import { VIEW_W, VIEW_H } from '../config.js';

export function createInput() {
  // Single owner for the key map is core/input.js; this is its thin
  // per-scene alias so the play scene keeps one call site.
  return createInputState();
}

export function createPlay(seed) {
  const state = createRunState(seed);
  const es = createEntityState(seed, state.ship);
  es.glints = liveGlints(seed, state.ship);
  return {
    state,
    es,
    input: createInput(),
    audio: null,
    chartOpen: false,
    paused: false,
    helpOpen: false,
    dryTimer: 0,
    strandedView: null,
    earnedFeats: new Set(),
    time: 0,
  };
}

export function updatePlay(play, dt) {
  const { state, input, es } = play;
  play.time += dt;
  tickEntities(es, dt);
  updateParticles(es.particles, dt);
  updatePing(es.ping, dt);
  updateFeatToast(es.featToast, dt);
  if (play.paused) {
    if (input.consume('KeyP')) play.paused = false;
    input.endFrame();
    return;
  }
  if (input.consume('KeyP')) { play.paused = true; input.endFrame(); return; }
  if (input.consume('KeyR')) { resetPlay(play); input.endFrame(); return; }
  if (input.consume('KeyH')) { play.helpOpen = !play.helpOpen; input.endFrame(); return; }
  if (play.helpOpen) {
    if (input.consume('Escape')) play.helpOpen = false;
    input.endFrame();
    return;
  }

  // Time-skip: T fast-forwards to the next dawn. Banked total unchanged.
  if (input.consume('KeyT') && !state.stranded && !state.over) {
    state.solElapsed = 120;
  }

  // Clock + sol advance.
  const dawned = advanceClock(state, dt);
  if (dawned) advanceSol(state);

  if (state.over) {
    if (state.banked >= 1000) state.won = true;
    saveBest(state);
    input.endFrame();
    return;
  }

  if (play.chartOpen) {
    if (input.consume('KeyM') || input.consume('Escape')) play.chartOpen = false;
    if (input.consume('Digit1')) jumpRoute(play, 0);
    if (input.consume('Digit2')) jumpRoute(play, 1);
    if (input.consume('Digit3')) jumpRoute(play, 2);
    if (input.consume('Digit4')) installRefit(state, 'engine');
    if (input.consume('Digit5')) installRefit(state, 'tank');
    if (input.consume('Digit6')) installRefit(state, 'scanner');
    if (input.consume('Digit7')) installRefit(state, 'hull');
    if (input.consume('KeyB')) { buyOil(state); }
    input.endFrame();
    return;
  }

  if (state.stranded) {
    if (input.consume('KeyF')) {
      // Tow to the nearest beacon: partial refill, continue the run.
      state.stranded = false;
      play.strandedView = null;
      state.oil = 40;
      state.system = 'Brinegate';
      state.fogTier = 4;
    }
    input.endFrame();
    return;
  }

  // Flight.
  applyThrust(state, input, dt);
  applyFogDrift(state, dt, play.time);
  if (state.ship.thrusting && Math.random() < 0.5) {
    spawnBurst(es.particles, state.ship.x - 40, state.ship.y, '#F5B942', 1, 40);
  }
  // Scan ping.
  if (input.consume('Space')) {
    if (!play.audio) play.audio = createAudio();
    firePing(es.ping, state.ship, es.glints, visibleRange(state));
    playPing(play.audio);
  }
  // Collect glints.
  for (let i = es.glints.length - 1; i >= 0; i--) {
    const g = es.glints[i];
    if (glintHit(state.ship, g)) {
      const found = collectGlint(state, g);
      if (found) {
        spawnBurst(es.particles, g.x, g.y, '#7ED491', 10, 90);
        es.glints.splice(i, 1);
        es.glints.push(newGlint(play, g));
      }
    }
  }
  // Dock / bank.
  if (input.consume('KeyF')) {
    const beacon = inDockRange(state, VIEW_W, VIEW_H);
    if (beacon) {
      dock(state, beacon);
      const banked = bankHold(state);
      if (banked > 0) {
        if (!play.audio) play.audio = createAudio();
        playBankChime(play.audio);
      }
      play.chartOpen = true;
    }
  }
  if (input.consume('KeyM')) play.chartOpen = true;
  // Strand: oil dry with a hold, after 2.2s.
  if (canStrand(state)) {
    play.dryTimer += dt;
    if (play.dryTimer >= 2.2) {
      const lost = applyStrand(state);
      play.dryTimer = 0;
      play.strandedView = buildStrandedView(play, lost);
      if (!play.audio) play.audio = createAudio();
      playStrandSting(play.audio);
    }
  } else {
    play.dryTimer = 0;
  }
  // Feats.
  for (const name of checkFeats(state, play.earnedFeats)) {
    earnFeat(state, name);
    showFeatToast(es.featToast, name, state.feats);
  }
  input.endFrame();
}

function newGlint(play, old) {
  const a = Math.random() * Math.PI * 2;
  const d = 260 + Math.random() * 160;
  return {
    kind: Math.random() < 0.5 ? 'cache' : 'glint',
    x: Math.min(1220, Math.max(60, play.state.ship.x + Math.cos(a) * d)),
    y: Math.min(680, Math.max(160, play.state.ship.y + Math.sin(a) * d)),
    value: 189,
  };
}

function jumpRoute(play, idx) {
  const routes = auditedRoutes(play.state);
  const route = routes[idx];
  if (!route) return;
  if (warpTo(play.state, route)) {
    play.chartOpen = false;
    play.es.glints = liveGlints(play.state.seed + play.state.sol, play.state.ship);
  }
}

function buildStrandedView(play, lost) {
  const s = createStrandedState();
  s.banked = play.state.banked;
  s.longDarkSec = play.state.longDarkSec;
  s.bestChain = play.state.bestChain;
  return s;
}

function resetPlay(play) {
  const seed = play.state.seed;
  const fresh = createPlay(seed);
  play.state = fresh.state;
  play.es = fresh.es;
  play.chartOpen = false;
  play.paused = false;
  play.helpOpen = false;
  play.strandedView = null;
  play.dryTimer = 0;
  play.earnedFeats = new Set();
}

export function renderPlay(ctx, play) {
  const { state, es } = play;
  const t = play.time;
  if (play.strandedView) {
    paintStranded(ctx, play.strandedView, t);
    return;
  }
  if (state.over) {
    const d = createDebriefState();
    d.banked = state.banked;
    d.won = state.banked >= 1000;
    paintDebriefScene(ctx, d, t);
    return;
  }
  if (play.chartOpen) {
    paintDecision(ctx, state);
    return;
  }
  paintBackground(ctx, state.seed, t);
  // Current system's world, upper right.
  if (state.system === 'Pyre Caldera') paintLavaWorld(ctx, 1075, 195, 110, t);
  else paintGasGiant(ctx, 1075, 195, 148, t);
  paintFogBanks(ctx, state.seed, t);
  paintFogWall(ctx, state, t);
  // Beacons.
  const beaconSpots = [
    { x: 855, y: 352, name: 'Brinegate', doomed: false },
    { x: 1080, y: 480, name: 'Tidedeep', doomed: false },
    { x: 220, y: 300, name: 'Saltsplre', doomed: false },
  ];
  for (const b of beaconSpots) paintBeacon(ctx, b, t, b.name === state.system ? { dockLabel: `DOCK [F] TO BANK +${state.holdValue} SAFE` } : {});
  // Glints.
  paintGlints(ctx, glintDrawList(es.glints, t));
  paintScanRing(ctx, es.ping);
  // Particles.
  for (const p of es.particles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - p.t / p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  paintChain(ctx, state, t);
  paintShip(ctx, state, t);
  paintChainBadge(ctx, state, t);
  paintVignette(ctx, VIEW_W, VIEW_H, 0.22);
  paintHud(ctx, state);
  paintFirstMoveHint(ctx, state);
  if (es.ping.active && es.ping.target) {
    ctx.save();
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F5B942';
    ctx.fillText(pingLabel(es.ping), 640, 530);
    ctx.restore();
  }
  if (es.featToast.active) paintToast(ctx, es.featToast);
  if (play.helpOpen) paintHelp(ctx);
  paintOverlays(ctx, play);
}