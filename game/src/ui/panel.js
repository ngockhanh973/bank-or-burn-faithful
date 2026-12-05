// Panel: the shared rounded-rectangle panel every HUD element is built
// from. Dark glass, gold or teal edge, optional cream fill for the
// diagnostic panels that must read like paper.
export function drawPanel(ctx, x, y, w, h, opts) {
  const o = opts || {};
  const r = o.radius == null ? 10 : o.radius;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fillStyle = o.fill || 'rgba(8,24,28,0.88)';
  ctx.fill();
  if (o.border !== false) {
    ctx.strokeStyle = o.borderColor || '#F5B942';
    ctx.lineWidth = o.borderWidth || 2;
    ctx.stroke();
  }
  ctx.restore();
}

export function drawCreamPanel(ctx, x, y, w, h) {
  drawPanel(ctx, x, y, w, h, { fill: '#F2E8D5', borderColor: '#E4572E', borderWidth: 2 });
}

export function panelText(ctx, text, x, y, opts) {
  const o = opts || {};
  ctx.save();
  ctx.font = o.font || 'bold 14px Georgia, serif';
  ctx.fillStyle = o.color || '#F2E8D5';
  ctx.textAlign = o.align || 'left';
  ctx.textBaseline = o.baseline || 'alphabetic';
  ctx.fillText(text, x, y, o.maxWidth);
  ctx.restore();
}
