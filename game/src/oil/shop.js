// Oil shop: at a beacon, 25 credits buys 40 oil. The price is in credits
// — the currency finds also earn — so refuelling competes with refits for
// the same purse. Never buy oil with banked charts: the bank is sacred.
import { AUDIT } from '../config.js';

export function oilPrice() {
  return { credits: AUDIT.oilBuyCredits, oil: AUDIT.oilBuyAmount };
}

export function canBuyOil(state) {
  return state.credits >= AUDIT.oilBuyCredits && state.oil < state.oilMax;
}

export function buyOil(state) {
  if (!canBuyOil(state)) return false;
  state.credits -= AUDIT.oilBuyCredits;
  state.oil = Math.min(state.oilMax, state.oil + AUDIT.oilBuyAmount);
  state.oilBought += AUDIT.oilBuyAmount;
  state.spent.oil += AUDIT.oilBuyCredits;
  return true;
}

export function oilShopLabel(state) {
  return `BUY +40 OIL (${AUDIT.oilBuyCredits} CREDITS) · NOW ${Math.floor(state.oil)}/${state.oilMax}`;
}
