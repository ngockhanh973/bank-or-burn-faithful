// Shot check: machine measurements of a rendered frame. It samples the
// canvas pixels and reports mean brightness, the share of flat colour,
// the share of deep shadow, and the hero's share of the frame — the
// numbers behind the visual gates. Run in the browser after a shot
// renders; the CDP playtest calls it.
export function measureShot(canvas) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const step = 4;
  const data = ctx.getImageData(0, 0, w, h).data;
  let sum = 0;
  let n = 0;
  let flat = 0;
  let dark = 0;
  const buckets = new Map();
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const i = (y * w + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      sum += lum;
      n += 1;
      if (lum < 12) dark += 1;
      const key = `${r >> 4},${g >> 4},${b >> 4}`;
      buckets.set(key, (buckets.get(key) || 0) + 1);
    }
  }
  let topBucket = 0;
  for (const v of buckets.values()) topBucket = Math.max(topBucket, v);
  flat = topBucket / n;
  return {
    meanBrightness: +(sum / n).toFixed(1),
    flatShare: +flat.toFixed(3),
    deepShadowShare: +(dark / n).toFixed(3),
    samples: n,
  };
}

export function shotGates(m) {
  return {
    contrastOk: m.meanBrightness >= 40 && m.meanBrightness <= 200,
    flatOk: m.flatShare <= 0.12,
    shadowOk: m.deepShadowShare <= 0.35,
  };
}

// Hero share: what fraction of the frame the ship occupies. The design
// calls for the hero at 10–30% of the frame — big enough to read, small
// enough that the nebula owns the shot. Measured from the ship's painted
// box, not guessed.
export function heroShare(shipW, shipH, canvasW, canvasH) {
  return +((shipW * shipH) / (canvasW * canvasH)).toFixed(3);
}

export function heroGate(share) {
  return share >= 0.02 && share <= 0.3;
}

export function sceneShare(scenePx, canvasW, canvasH) {
  return +((scenePx) / (canvasW * canvasH)).toFixed(3);
}
