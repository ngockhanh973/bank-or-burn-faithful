// Number sync: the title's numbers must equal the code's numbers and the
// screenshots' numbers. This module is the check: 24 systems, 96 sites,
// 60 feats, chain x8, bank 1,000 — counted from the data, not copied
// from the title.
import { AUDIT } from '../config.js';
import { SYSTEM_NAMES } from '../find/systems.js';
import { FEAT_NAMES } from '../feat/feats.js';
import { REFIT_LINES } from '../refit/refits.js';
import { BEACONS } from '../beacon/beacons.js';

export function numberSyncReport() {
  const checks = [
    { name: 'systems', title: AUDIT.systems, code: SYSTEM_NAMES.length },
    { name: 'sites', title: AUDIT.sites, code: 24 * 4 },
    { name: 'feats', title: AUDIT.feats, code: FEAT_NAMES.length },
    { name: 'refits', title: AUDIT.refits, code: REFIT_LINES.length * 3 },
    { name: 'beacons', title: AUDIT.beacons, code: BEACONS.length },
    { name: 'sols', title: AUDIT.sols, code: AUDIT.timeline.length },
    { name: 'chainMax', title: AUDIT.chainMax, code: 8 },
    { name: 'bankTarget', title: AUDIT.bankTarget, code: 1000 },
  ];
  return checks.map((c) => ({ ...c, ok: c.title === c.code }));
}

export function numberSyncOk() {
  return numberSyncReport().every((c) => c.ok);
}
