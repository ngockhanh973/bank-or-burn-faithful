// Ping sound: the lantern's chime when Space fires a scan. A short
// two-note gold blip, synthesized — no audio files, no network.
export function playPing(audio) {
  if (!audio || !audio.ctx) return;
  const t = audio.ctx.currentTime;
  blip(audio.ctx, 880, t, 0.12, 0.08);
  blip(audio.ctx, 1318, t + 0.08, 0.18, 0.06);
}

export function createAudio() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    return { ctx: new Ctx(), enabled: true };
  } catch {
    return null;
  }
}

function blip(ctx, freq, t, dur, vol) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur);
}
