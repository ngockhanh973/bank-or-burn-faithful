// Grade: the run's rank. S is Chartmaster — 1,000 banked or more. A is a
// strong run, B a finished one, C a run that ended early. The grade is
// printed next to the headline so the player knows at a glance.
export function gradeFor(banked) {
  if (banked >= 1000) return 'S';
  if (banked >= 750) return 'A';
  if (banked >= 500) return 'B';
  return 'C';
}

export function gradeLabel(banked) {
  const g = gradeFor(banked);
  if (g === 'S') return 'RANK S (CHARTMASTER)';
  return `RANK ${g}`;
}

export function rankTitle(banked) {
  return banked >= 1000 ? 'CHARTMASTER' : 'RUN COMPLETE';
}
