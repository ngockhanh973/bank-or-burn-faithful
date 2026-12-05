// Crew: three people on the Pale Lantern. Ileen Voss navigates and fears
// the dark; Bram Okonkwo keeps the engines alive on broken sleep; Yuki
// Tan reads the scanner through the night. Their traits are mechanics in
// plain sight — fear, light sleep and night work shape what they say.
export const CREW = [
  { id: 'ileen', name: 'ILEEN VOSS', role: 'Navigator', trait: 'Fears the Dark', status: 'ACTIVE NOW' },
  { id: 'bram', name: 'BRAM OKONKWO', role: 'Engineer', trait: 'Light Sleeper', status: 'ACTIVE NOW' },
  { id: 'yuki', name: 'YUKI TAN', role: 'Scanner', trait: 'Night Owl', status: 'WAITING' },
];

export function crewById(id) {
  return CREW.find((c) => c.id === id) || CREW[0];
}

export function crewLine(id) {
  const c = crewById(id);
  return `${c.name} · ${c.role} "${c.trait}" — ${c.status}`;
}

export function crewNames() {
  return CREW.map((c) => c.name);
}
