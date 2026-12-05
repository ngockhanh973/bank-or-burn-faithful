// Keys panel: bottom-right, the 8-key grid. W thrust, A/D turn, S brake,
// Space scan, F dock/bank, M star chart, 1–3 refits, P/R pause/new. The
// player learns the game from this panel, not from a tutorial screen.
import { drawPanel } from './panel.js';

export const KEYS = [
  { key: 'W', label: 'Thrust' },
  { key: 'A / D', label: 'Turn' },
  { key: 'S', label: 'Brake' },
  { key: 'SPACE', label: 'Scan Ping' },
  { key: 'F', label: 'Dock / Bank' },
  { key: 'M', label: 'Star Chart' },
  { key: '1 - 3', label: 'Buy Refit' },
  { key: 'P / R', label: 'Pause / New' },
];

export function paintKeysPanel(ctx) {
  const x = 790;
  const y = 556;
  const w = 474;
  const h = 148;
  drawPanel(ctx, x, y, w, h, { borderColor: '#2E8B8B' });
  const cw = 112;
  const ch = 58;
  KEYS.forEach((k, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const kx = x + 8 + col * (cw + 4);
    const ky = y + 10 + row * (ch + 8);
    drawPanel(ctx, kx, ky, cw, ch, { fill: 'rgba(46,90,90,0.5)', borderColor: '#2E8B8B', borderWidth: 1, radius: 6 });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillStyle = '#F5B942';
    ctx.fillText(k.key, kx + cw / 2, ky + 22);
    ctx.font = '12px Georgia, serif';
    ctx.fillStyle = '#F2E8D5';
    ctx.fillText(k.label, kx + cw / 2, ky + 42);
    ctx.restore();
  });
}
