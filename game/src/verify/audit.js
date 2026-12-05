// Audit runner: the one command that checks everything countable before
// a build is called done — timeline sums, number sync, find values and
// the balance sim. It runs in node, no browser needed.
import { checkTimelineSums } from './economy.js';
import { numberSyncReport, numberSyncOk } from './numberSync.js';
import { runBalanceSim } from './balanceSim.js';
import { AUDIT } from '../config.js';

export function runAudit(runs) {
  const timelineIssues = checkTimelineSums();
  const numbers = numberSyncReport();
  const sim = runBalanceSim(runs || 500, 1);
  const findIssues = [];
  if (AUDIT.findBase.glint !== 9) findIssues.push('glint base != 9');
  if (AUDIT.findBase.cache !== 18) findIssues.push('cache base != 18');
  if (AUDIT.findBase.relic !== 32) findIssues.push('relic base != 32');
  if (AUDIT.findBase.wonder !== 52) findIssues.push('wonder base != 52');
  const ok = timelineIssues.length === 0 && numberSyncOk() && findIssues.length === 0;
  return { ok, timelineIssues, numbers, findIssues, sim };
}

export function auditSummary(runs) {
  const a = runAudit(runs);
  const lines = [];
  lines.push(`timeline: ${a.timelineIssues.length === 0 ? 'OK' : a.timelineIssues.join('; ')}`);
  lines.push(`numbers: ${a.numbers.filter((n) => n.ok).length}/${a.numbers.length} in sync`);
  lines.push(`finds: ${a.findIssues.length === 0 ? 'OK 9/18/32/52' : a.findIssues.join('; ')}`);
  for (const [policy, r] of Object.entries(a.sim)) {
    lines.push(`sim ${policy}: win ${(r.winRate * 100).toFixed(1)}% (target ${(r.target.win * 100).toFixed(1)}%) avg net ${r.avgNet} (target ${r.target.net ?? '-'})`);
  }
  lines.push(`AUDIT: ${a.ok ? 'PASS' : 'FAIL'}`);
  return lines.join('\n');
}
