// Strand sting: the low dissonant hit when the chain breaks. One note,
// falling, that stays in the room after the hold is gone.
export function playStrandSting(audio) {
  if (!audio || !audio.ctx) return;
  const t = audio.ctx.currentTime;
  const ctx = audio.ctx;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(220, t);
  osc.frequency.exponentialRampToValueAtTime(55, t + 0.9);
  gain.gain.setValueAtTime(0.12, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.9);
}
