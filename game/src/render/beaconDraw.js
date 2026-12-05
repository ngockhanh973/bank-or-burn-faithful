// Beacon painter: the lamp itself — a gold diamond in a ring, standing
// on a warm halo. A doomed beacon is drawn dark and cold; the current
// system beacon gets the wide "DOCK [F]" label.
import { beaconGlowRadius, beaconCoreColor } from '../beacon/light.js';

export function paintBeacon(ctx, b, time, opts) {
  const o = opts || {};
  ctx.save();
  // Halo.
  const halo = ctx.createRadialGradient(b.x, b.y, 4, b.x, b.y, beaconGlowRadius(b, time));
  halo.addColorStop(0, b.doomed ? 'rgba(120,100,80,0.25)' : 'rgba(245,185,66,0.5)');
  halo.addColorStop(1, 'rgba(245,185,66,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(b.x - 100, b.y - 100, 200, 200);
  // Ring.
  ctx.strokeStyle = b.doomed ? '#5A4A3A' : '#F5B942';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(b.x, b.y, 34, 0, Math.PI * 2);
  ctx.stroke();
  // Diamond lamp.
  ctx.fillStyle = beaconCoreColor(b.doomed);
  ctx.beginPath();
  ctx.moveTo(b.x, b.y - 16);
  ctx.lineTo(b.x + 11, b.y);
  ctx.lineTo(b.x, b.y + 16);
  ctx.lineTo(b.x - 11, b.y);
  ctx.closePath();
  ctx.fill();
  // Label.
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F2E8D5';
  ctx.fillText(`${b.name.toUpperCase()} BEACON`, b.x, b.y + 56);
  if (o.dockLabel) {
    ctx.font = 'bold 12px Georgia, serif';
    ctx.fillStyle = '#F5B942';
    ctx.fillText(o.dockLabel, b.x, b.y + 74);
  }
  ctx.restore();
}
