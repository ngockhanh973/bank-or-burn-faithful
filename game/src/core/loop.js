// Fixed-timestep loop: simulation ticks at 60 Hz, rendering follows the
// display. Shot scenes render exactly once; the playable game loops.
export function startLoop(update, render) {
  let last = performance.now();
  let acc = 0;
  const STEP = 1000 / 60;
  let raf = 0;
  let running = true;
  function frame(now) {
    if (!running) return;
    const elapsed = Math.min(100, now - last);
    last = now;
    acc += elapsed;
    while (acc >= STEP) {
      update(STEP / 1000);
      acc -= STEP;
    }
    render();
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return {
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
  };
}

export function renderOnce(render) {
  render();
}
