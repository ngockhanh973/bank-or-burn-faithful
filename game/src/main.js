// BANK OR BURN — entry point. Reads ?shot= and ?seed=, renders one staged
// scene for screenshots or starts the playable game. Shot scenes render
// once at a fixed time so the same URL always paints the same frame.
import { setupCanvas, clearStage } from './core/boot.js';
import { parseMode } from './core/modes.js';
import { startLoop } from './core/loop.js';
import { createAuditedState, createStrandedState, createDebriefState } from './core/state.js';
import { createPlay, updatePlay, renderPlay } from './scenes/play.js';
import { paintThesis } from './scenes/thesis.js';
import { paintDecision } from './scenes/decision.js';
import { paintStranded } from './scenes/stranded.js';
import { paintDebriefScene } from './scenes/debrief.js';
import { measureShot } from './verify/shotCheck.js';
import { GAME_TITLE } from './config.js';

const canvas = document.getElementById('game');
const ctx = setupCanvas(canvas);
const statusEl = document.getElementById('status');
const { mode, seed } = parseMode(window.location.search);
document.title = GAME_TITLE;

function announce(text) {
  if (statusEl) statusEl.textContent = text;
}

function renderShot() {
  clearStage(ctx);
  if (mode === 'thesis') {
    const state = createAuditedState('thesis');
    paintThesis(ctx, state, 1.7);
    announce('Bank or Burn: chain x6, hold 387 at risk, banked 746 of 1,000.');
    return state;
  }
  if (mode === 'decision') {
    const state = createAuditedState('decision');
    paintDecision(ctx, state);
    announce('Bank or Burn: star chart, three routes, refit bay, forecast.');
    return state;
  }
  if (mode === 'stranded') {
    const state = createStrandedState();
    paintStranded(ctx, state, 1.7);
    announce('Bank or Burn: stranded at chain x7, 369 charts lost.');
    return state;
  }
  if (mode === 'debrief') {
    const state = createDebriefState();
    paintDebriefScene(ctx, state, 1.7);
    announce('Bank or Burn: Chartmaster, 1,234 charts banked.');
    return state;
  }
  return null;
}

let exposedState = null;
let exposedPlay = null;
if (mode === 'play') {
  const play = createPlay(seed);
  exposedPlay = play;
  exposedState = play.state;
  announce('Bank or Burn: press W to thrust, fly into the green glint.');
  startLoop((dt) => updatePlay(play, dt), () => {
    clearStage(ctx);
    renderPlay(ctx, play);
  });
} else {
  exposedState = renderShot();
}

// Debug handle for the CDP playtest: state, canvas and a shot measure.
// play exposes the live glints so a driver can steer toward them.
window.__BOB = {
  mode,
  seed,
  state: exposedState,
  play: exposedPlay,
  canvas,
  measure: () => measureShot(canvas),
};
