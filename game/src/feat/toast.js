// Feat toast: the small gold banner when a feat lands. It names the feat
// and the new total, then fades. Nothing in it is clickable, nothing in
// it pays.
export function featToastText(name, total) {
  return `FEAT: ${name.toUpperCase()} (${total}/60)`;
}

export function createFeatToast() {
  return { active: false, t: 0, text: '' };
}

export function showFeatToast(toast, name, total) {
  toast.active = true;
  toast.t = 0;
  toast.text = featToastText(name, total);
}

export function updateFeatToast(toast, dt) {
  if (!toast.active) return;
  toast.t += dt;
  if (toast.t > 2.4) toast.active = false;
}
