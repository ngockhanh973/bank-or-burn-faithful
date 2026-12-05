// Bank chime: the warm three-note chord when the hold lands in the bank.
// The sound of safety — the player should want to hear it again.
import { createAudio } from './ping.js';

export function playBankChime(audio) {
  if (!audio || !audio.ctx) return;
  const t = audio.ctx.currentTime;
  const ctx = audio.ctx;
  [523, 659, 784].forEach((f, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = f;
    gain.gain.setValueAtTime(0.09, t + i * 0.07);
    gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.07 + 0.3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t + i * 0.07);
    osc.stop(t + i * 0.07 + 0.3);
  });
}

export { createAudio };

// One-shot sounds for the moments that matter: jump, warning, strand,
// bank. Each is two tones — a rise for a jump, a fall for a strand.
export function playJumpSound(audio) {
  playTone(audio, 196, 0.25, 'sine', 0.12);
  setTimeout(() => playTone(audio, 392, 0.18, 'sine', 0.10), 120);
}

export function playWarnSound(audio) {
  playTone(audio, 220, 0.3, 'square', 0.08);
  setTimeout(() => playTone(audio, 220, 0.3, 'square', 0.08), 200);
}

export function playStrandSound(audio) {
  playTone(audio, 330, 0.4, 'sawtooth', 0.08);
  setTimeout(() => playTone(audio, 165, 0.6, 'sawtooth', 0.08), 180);
}

export function playBankSound(audio) {
  playTone(audio, 659, 0.1, 'triangle', 0.10);
  setTimeout(() => playTone(audio, 784, 0.1, 'triangle', 0.10), 90);
  setTimeout(() => playTone(audio, 1046, 0.2, 'triangle', 0.10), 180);
}
