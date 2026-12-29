// Modified by Nulla Glass: one bounded cache for synchronous and speculative rasters.
import monoMaps from './mono-maps.js';
import { pocket } from './base.js';
export { pocket };
export const fixedTabs = pocket ? monoMaps : null;

export function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, w); c.height = Math.max(1, h);
  return c;
}
/**
 * The same piece of glass is wanted again and again. Two buttons of one kind differ in their width, and that is not even
 * in these pictures. So what has been drawn once is kept; what was asked for longest ago makes room.
 */
const shelf = new Map();
export function once(key, make) {
  key = key.join();
  const value = shelf.get(key) || fixedTabs?.[key] || make();
  shelf.delete(key);
  remember(key,value);
  return value;
}
function remember(key,value) {
  shelf.set(key,value);
  if (shelf.size > 80) shelf.delete(shelf.keys().next().value);
}

export const known = key => shelf.has(key) || !!fixedTabs?.[key];
export const keys = () => [...shelf.keys(), ...Object.keys(fixedTabs || {})];
export function admit(entries) {
  for (const [key, value] of entries) if (!known(key)) remember(key,value);
}
