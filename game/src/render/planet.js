// Ringed gas giant: the hero of shot 1. A big banded sphere, upper right,
// with thin gold rings tilted across it and a pale storm spot. Painted
// with horizontal bands and shading — a world, not a circle.
export function paintGasGiant(ctx, cx, cy, r, time) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  const bands = [
    ['#7FA8A0', 0.0], ['#5E8F88', 0.12], ['#8FB8A8', 0.22], ['#6E9A8E', 0.34],
    ['#A8C4A8', 0.46], ['#5E8F88', 0.58], ['#7FA8A0', 0.68], ['#4E7A72', 0.8],
    ['#8FB8A8', 0.9], ['#5E8F88', 1.0],
  ];
  for (let i = 0; i < bands.length - 1; i++) {
    ctx.fillStyle = bands[i][0];
    const y0 = cy - r + (bands[i][1] * 2 * r);
    const y1 = cy - r + (bands[i + 1][1] * 2 * r);
    ctx.fillRect(cx - r, y0, r * 2, y1 - y0 + 1);
  }
  // Shading: dark limb on the lower left, warm light upper right.
  const shade = ctx.createRadialGradient(cx + r * 0.5, cy - r * 0.5, r * 0.2, cx, cy, r * 1.15);
  shade.addColorStop(0, 'rgba(245,185,66,0.18)');
  shade.addColorStop(0.6, 'rgba(10,30,40,0.05)');
  shade.addColorStop(1, 'rgba(6,18,26,0.55)');
  ctx.fillStyle = shade;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  // Pale storm spot.
  ctx.fillStyle = 'rgba(242,232,213,0.55)';
  ctx.beginPath();
  ctx.ellipse(cx + r * 0.28, cy + r * 0.3, r * 0.16, r * 0.09, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Rings: two thin gold ellipses tilted across the sphere.
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.32);
  ctx.strokeStyle = 'rgba(245,185,66,0.75)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.32, r * 0.30, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(242,232,213,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.48, r * 0.36, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
export function paintLavaWorld(ctx, cx, cy, r, time) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
  g.addColorStop(0, '#5A3A30');
  g.addColorStop(0.7, '#3A2620');
  g.addColorStop(1, '#1E1210');
  ctx.fillStyle = g;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  // Glowing cracks.
  ctx.strokeStyle = 'rgba(245,120,40,0.9)';
  ctx.lineWidth = 2;
  const cracks = [
    [[-0.5, -0.4], [-0.1, -0.2], [0.3, -0.35]],
    [[-0.3, 0.3], [0.1, 0.15], [0.5, 0.3]],
    [[0.1, -0.6], [0.2, -0.2], [-0.1, 0.1]],
    [[-0.6, 0.1], [-0.3, 0.35], [0.0, 0.55]],
  ];
  for (const crack of cracks) {
    ctx.beginPath();
    crack.forEach(([px, py], i) => {
      const x = cx + px * r;
      const y = cy + py * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(245,185,66,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
}

// Ice orb: pale crystal with fracture spokes radiating from the centre.
export function paintIceWorld(ctx, cx, cy, r, time) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
  g.addColorStop(0, '#CFE8E8');
  g.addColorStop(0.7, '#8FB8C4');
  g.addColorStop(1, '#5E8FA0');
  ctx.fillStyle = g;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(242,232,213,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
}

// Ocean world: deep teal with pale swell lines rolling across it.
export function paintOceanWorld(ctx, cx, cy, r, time) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  const g = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  g.addColorStop(0, '#2E6B7A');
  g.addColorStop(0.5, '#1E4A5E');
  g.addColorStop(1, '#122E42');
  ctx.fillStyle = g;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.strokeStyle = 'rgba(242,232,213,0.5)';
  ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.ellipse(cx, cy + i * r * 0.32, r * 0.9, r * 0.14, 0.1, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Slow swell drift with time.
  const swell = Math.sin(time * 0.5) * r * 0.06;
  ctx.strokeStyle = 'rgba(126,212,145,0.35)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + swell, r * 0.7, r * 0.1, -0.1, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}