// Input: the full key map for the game, plus pointer support for the big
// on-screen buttons. One table owns every binding, so the keys panel, the
// help text and the actual handlers can never disagree.
export const KEY_BINDINGS = [
  { code: 'KeyW', label: 'W', action: 'thrust', desc: 'Thrust — burn 1 oil / second' },
  { code: 'KeyA', label: 'A', action: 'turn-left', desc: 'Turn left' },
  { code: 'KeyD', label: 'D', action: 'turn-right', desc: 'Turn right' },
  { code: 'KeyS', label: 'S', action: 'brake', desc: 'Brake' },
  { code: 'Space', label: 'SPACE', action: 'scan', desc: 'Scan ping — light the nearest glints' },
  { code: 'KeyF', label: 'F', action: 'dock', desc: 'Dock at a beacon / bank the hold' },
  { code: 'KeyM', label: 'M', action: 'chart', desc: 'Open the star chart' },
  { code: 'Digit1', label: '1', action: 'route-a', desc: 'Jump route A (near) — in chart' },
  { code: 'Digit2', label: '2', action: 'route-b', desc: 'Jump route B (mid) — in chart' },
  { code: 'Digit3', label: '3', action: 'route-c', desc: 'Jump route C (far) — in chart' },
  { code: 'Digit4', label: '4', action: 'refit-engine', desc: 'Buy next engine tier — in chart' },
  { code: 'Digit5', label: '5', action: 'refit-tank', desc: 'Buy next tank tier — in chart' },
  { code: 'Digit6', label: '6', action: 'refit-scanner', desc: 'Buy next scanner tier — in chart' },
  { code: 'Digit7', label: '7', action: 'refit-hull', desc: 'Buy next hull tier — in chart' },
  { code: 'KeyB', label: 'B', action: 'buy-oil', desc: 'Buy 40 oil for 25 credits — in chart' },
  { code: 'KeyT', label: 'T', action: 'skip-dawn', desc: 'Skip to dawn — fast-forward to the next sol' },
  { code: 'KeyP', label: 'P', action: 'pause', desc: 'Pause' },
  { code: 'KeyR', label: 'R', action: 'new-run', desc: 'New run' },
  { code: 'Escape', label: 'ESC', action: 'close', desc: 'Close the chart' },
];

export function actionFor(code) {
  const b = KEY_BINDINGS.find((k) => k.code === code);
  return b ? b.action : null;
}

export function labelFor(action) {
  const b = KEY_BINDINGS.find((k) => k.action === action);
  return b ? b.label : '?';
}

export function createInputState() {
  const state = {
    keys: new Set(),
    pressed: new Set(),
    get thrust() { return this.keys.has('KeyW') || this.keys.has('ArrowUp'); },
    get left() { return this.keys.has('KeyA') || this.keys.has('ArrowLeft'); },
    get right() { return this.keys.has('KeyD') || this.keys.has('ArrowRight'); },
    get brake() { return this.keys.has('KeyS') || this.keys.has('ArrowDown'); },
    consume(code) {
      if (this.pressed.has(code)) {
        this.pressed.delete(code);
        return true;
      }
      return false;
    },
    endFrame() { this.pressed.clear(); },
  };
  window.addEventListener('keydown', (e) => {
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    if (!e.repeat) state.pressed.add(e.code);
    state.keys.add(e.code);
  });
  window.addEventListener('keyup', (e) => state.keys.delete(e.code));
  window.addEventListener('blur', () => state.keys.clear());
  return state;
}

// Pointer: clicking a big button dispatches the same action as its key.
// The canvas maps click regions registered by the scenes.
export function createClickMap() {
  const regions = [];
  return {
    add(x, y, w, h, action) { regions.push({ x, y, w, h, action }); },
    clear() { regions.length = 0; },
    at(px, py) {
      for (let i = regions.length - 1; i >= 0; i--) {
        const r = regions[i];
        if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return r.action;
      }
      return null;
    },
  };
}

export function helpLines() {
  return KEY_BINDINGS.filter((k) => ['thrust', 'scan', 'dock', 'chart', 'skip-dawn', 'pause', 'new-run'].includes(k.action))
    .map((k) => `${k.label} — ${k.desc}`);
}
