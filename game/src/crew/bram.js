// Bram Okonkwo, Engineer — "Light Sleeper". He wakes at the first cough
// of the engine and knows the tank by sound. His warnings are always
// about oil, because oil is the only thing between the ship and drifting.
export const BRAM = {
  id: 'bram',
  name: 'BRAM OKONKWO',
  role: 'Engineer',
  trait: 'Light Sleeper',
};

export function bramOilCall(oil) {
  if (oil <= 0) return 'BRAM: "Tank is dry. I told you at 22. I always tell you at 22."';
  if (oil < 22) return `BRAM: "Oil ${Math.floor(oil)}. I can hear the pump straining. Refuel."`;
  return `BRAM: "Oil ${Math.floor(oil)}. She is running clean. Push on."`;
}

export function bramRefitCall() {
  return 'BRAM: "Twin engine is in. She sips now instead of gulping."';
}
