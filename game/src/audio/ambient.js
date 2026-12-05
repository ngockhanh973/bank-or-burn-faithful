// Ambient hum: the low engine drone and the fog's soft static, built from
// two detuned oscillators through a low-pass filter. It starts on the
// first user gesture (browsers demand one) and stays quiet enough to
// ignore. No audio files, no network.
export function createAmbient(audio) {
  if (!audio || !audio.ctx) return null;
  const ctx = audio.ctx;
  try {
    const gain = ctx.createGain();
    gain.gain.value = 0.0;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 320;
    const oscA = ctx.createOscillator();
    oscA.type = 'sawtooth';
    oscA.frequency.value = 55;
    const oscB = ctx.createOscillator();
    oscB.type = 'sine';
    oscB.frequency.value = 55.7;
    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    oscA.start();
    oscB.start();
    return { gain, oscA, oscB, on: false };
  } catch {
    return null;
  }
}

export function setAmbient(ambient, on, fogTier) {
  if (!ambient) return;
  const target = on ? 0.05 + (fogTier || 1) * 0.008 : 0.0;
  ambient.gain.gain.setTargetAtTime(target, ambient.gain.context.currentTime, 0.4);
  ambient.on = on;
}

export function stopAmbient(ambient) {
  if (!ambient) return;
  try {
    ambient.oscA.stop();
    ambient.oscB.stop();
  } catch {
    // Already stopped.
  }
}
