// Find render data: the live glints' screen positions, pulse phase and
// labels for one frame. Geometry only — the painter is render/worldDraw.js.
export function glintDrawList(glints, time) {
  return glints.map((g, i) => ({
    x: g.x,
    y: g.y,
    kind: g.kind,
    value: g.value,
    pulse: 0.7 + Math.sin(time * 3 + i * 1.7) * 0.3,
    r: g.kind === 'cache' ? 15 : 11,
    label: `${g.kind === 'cache' ? 'CACHE' : 'GLINT'} +${g.value}`,
  }));
}

export function glintLabelColor(kind) {
  return kind === 'cache' ? '#7ED491' : '#F7D774';
}
