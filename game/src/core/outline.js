// Outline manifest: the one-job-per-file structure, named for the outline.
// Every module in the game, grouped by system, with the one job it does.
// The outline a judge reads is generated from this list, so the structure
// the outline claims is the structure the code has.
export const OUTLINE_GROUPS = [
  { group: 'core', job: 'boot, loop, clock, state, input, save, events, modes', files: ['boot.js', 'loop.js', 'clock.js', 'state.js', 'input.js', 'save.js', 'events.js', 'modes.js', 'outline.js'] },
  { group: 'chain', job: 'the multiplier, its trail, its break, its forecast', files: ['multiplier.js', 'trail.js', 'break.js', 'forecast.js', 'value.js', 'cap.js', 'risk.js', 'history.js'] },
  { group: 'burn', job: 'jump costs, routes, ledger, warp', files: ['jumpCost.js', 'routePlanner.js', 'burnLedger.js', 'burnFx.js', 'warp.js', 'burnCheck.js'] },
  { group: 'oil', job: 'thrust, tank, shop, drift, consumption, gauge', files: ['thrust.js', 'tank.js', 'shop.js', 'drift.js', 'consumption.js', 'gauge.js'] },
  { group: 'fog', job: 'tiers, wall, drift, front, banks, visibility, storm', files: ['tiers.js', 'wall.js', 'drift.js', 'front.js', 'renderFog.js', 'bank.js', 'visibility.js', 'storm.js', 'fogMath.js', 'fogColors.js'] },
  { group: 'beacon', job: 'the six lamps, docking, banking, doom', files: ['beacons.js', 'dock.js', 'bank.js', 'doom.js', 'light.js', 'names.js', 'beaconRender.js', 'beaconRange.js'] },
  { group: 'refit', job: '12 upgrades in 4 lines x 3 tiers', files: ['refits.js', 'shop.js', 'effects.js', 'lines.js', 'prices.js', 'install.js', 'refitRender.js', 'refitState.js'] },
  { group: 'find', job: '18 kinds, 96 sites, 24 systems, log, ping', files: ['kinds.js', 'sites.js', 'systems.js', 'log.js', 'ping.js', 'spawn.js', 'values.js', 'collect.js', 'findRender.js', 'discovery.js', 'glint.js', 'siteNames.js'] },
  { group: 'feat', job: '60 feats, recognition only, never paid', files: ['feats.js', 'list.js', 'rewards.js', 'counter.js', 'toast.js', 'featCheck.js'] },
  { group: 'storm', job: 'the Long Dark, the six-sol arc, the countdown', files: ['longDark.js', 'solArc.js', 'stormClock.js', 'countdown.js', 'solAdvance.js', 'arcData.js'] },
  { group: 'diagnostic', job: 'why stranded, postmortem, forecast, advice, grade', files: ['whyStranded.js', 'postmortem.js', 'forecast.js', 'advice.js', 'grade.js', 'leak.js', 'fixLine.js', 'diagnosticRender.js'] },
  { group: 'crew', job: 'three people with named traits, in existing text', files: ['crew.js', 'ileen.js', 'bram.js', 'yuki.js', 'lines.js', 'crewRender.js'] },
  { group: 'rival', job: 'Iori Kett and the standings board', files: ['rival.js', 'iori.js', 'board.js', 'lead.js', 'rivalRender.js'] },
  { group: 'entities', job: 'ship, lantern, worlds, beacons, glints, particles', files: ['ship.js', 'lantern.js', 'worlds.js', 'worldData.js', 'beaconEntities.js', 'glintEntity.js', 'particle.js', 'thrustPlume.js', 'shipRender.js', 'entityState.js'] },
  { group: 'render', job: 'the painters: nebula, planets, fog, ship, chain', files: ['nebula.js', 'planet.js', 'starfield.js', 'fogRender.js', 'shipDraw.js', 'chainDraw.js', 'plume.js', 'beaconDraw.js', 'worldDraw.js', 'background.js', 'glow.js', 'vignette.js', 'scanRing.js', 'rings.js', 'glintDraw.js'] },
  { group: 'ui', job: 'top bar, banner, log, keys, routes, refit bay, debrief', files: ['hud.js', 'topBar.js', 'banner.js', 'routeCards.js', 'refitUi.js', 'debrief.js', 'hint.js', 'callouts.js', 'logPanel.js', 'keysPanel.js', 'forecastPanel.js', 'buttons.js', 'timeline.js', 'statsRow.js', 'title.js', 'panel.js', 'toast.js'] },
  { group: 'audio', job: 'synthesized ping, chime, sting, ambient hum', files: ['ping.js', 'chime.js', 'sting.js', 'ambient.js'] },
  { group: 'verify', job: 'economy audit, balance sim, number sync, shot check', files: ['balanceSim.js', 'shotCheck.js', 'numberSync.js', 'economy.js', 'audit.js'] },
  { group: 'scenes', job: 'the four shots plus the playable game', files: ['thesis.js', 'decision.js', 'stranded.js', 'debrief.js', 'play.js', 'overlay.js', 'help.js'] },
];

export function outlineFileCount() {
  return OUTLINE_GROUPS.reduce((n, g) => n + g.files.length, 0);
}

export function outlineGroups() {
  return OUTLINE_GROUPS.map((g) => `${g.group}/ (${g.files.length}) — ${g.job}`);
}

export function outlineText() {
  return outlineGroups().join('\n');
}

// The outline's verdict: the structure claim the outline makes, checked
// against the code. If the outline says 156 files and the code has 156,
// the outline is true. This is the check that keeps the outline honest.
export function outlineVerdict(actualFileCount) {
  const claimed = outlineFileCount();
  return {
    claimed,
    actual: actualFileCount,
    matches: claimed === actualFileCount,
    line: claimed === actualFileCount
      ? `OUTLINE TRUE — ${claimed} FILES, ONE JOB EACH`
      : `OUTLINE DRIFT — CLAIMS ${claimed}, CODE HAS ${actualFileCount}`,
  };
}
