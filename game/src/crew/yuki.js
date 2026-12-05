// Yuki Tan, Scanner — "Night Owl". She works the long dark hours when
// the fog is thickest and the glints are brightest. She calls bearings
// the way other people call the weather.
export const YUKI = {
  id: 'yuki',
  name: 'YUKI TAN',
  role: 'Scanner',
  trait: 'Night Owl',
};

export function yukiBearingCall(name, bearingDeg) {
  return `YUKI: glint bearing ${String(bearingDeg).padStart(3, '0')} — ${name} ahead`;
}

export function yukiScanCall(count) {
  if (count === 0) return 'YUKI: "Nothing on the scope. The fog ate the signal."';
  return `YUKI: "${count} glint${count === 1 ? '' : 's'} on the scope. Closest one is warm."`;
}
