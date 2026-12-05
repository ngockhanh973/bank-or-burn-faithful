// A tiny event bus for game moments: finds, banks, strands, feats.
// UI toasts and the discovery log listen; the sim never touches the DOM.
export function createBus() {
  const handlers = new Map();
  return {
    on(type, fn) {
      if (!handlers.has(type)) handlers.set(type, []);
      handlers.get(type).push(fn);
    },
    emit(type, payload) {
      const list = handlers.get(type) || [];
      for (const fn of list) fn(payload);
    },
    clear(type) {
      if (type) handlers.delete(type);
      else handlers.clear();
    },
  };
}

export const EVENTS = {
  FIND: 'find',
  BANK: 'bank',
  BURN: 'burn',
  STRAND: 'strand',
  FEAT: 'feat',
  DOCK: 'dock',
  SOL: 'sol',
  WIN: 'win',
};
