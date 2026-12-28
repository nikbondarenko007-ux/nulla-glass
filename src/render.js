// Nulla Glass Android. A tab has only one visible width at a time.
// Keep its SVG programs connected and bind immutable map sets on selection.
// Preparing another width must never mutate the visible program.
import { invalidateTiles } from './tiles.js';

function topology(map) {
  return map ? [+!!map.flat, map.parts.length, +!!map.shaped].join('/') : '-';
}

function bind(list, maps) {
  let i = 0;
  for (const map of maps) {
    if (map.flat) list[i++][0] = map;
    for (const part of map.parts) {
      const row = list[i++];
      if (row[1].url !== part.url) row[2].setAttribute('href', part.url);
      row[0] = map;
      row[1] = part;
    }
  }
}

export function updateHole(gap,map) {
  if (topology(map) !== topology(gap.map)) return;
  bind(gap.list,[map]);
  gap.map = map;
  invalidateTiles(gap.list);
}

function attach(target, owner, key, program) {
  const pool = owner.programs ||= new Map();
  const slot = pool.get(key) || {program, users:0};
  pool.set(key,slot);
  slot.users++;
  target.url = slot.program.url;
  target.destroy = () => {
    if (slot.active === target) slot.active = null;
    if (!--slot.users) {
      slot.program.el.remove();
      pool.delete(key);
    }
    target.destroy = () => {};
  };
  return slot;
}

export function sharePrint(owner,print,maps,night,melt) {
  const key = ['ink',night,melt,...maps.map(m=>m.scale)].join(':');
  const existing = owner.programs?.get(key)?.program;
  const slot = attach(print,owner,key,print);
  if (existing) {
    print.el = existing.el;
    print.bends = existing.bends;
    print.pictures = existing.pictures;
  }
  print.select = () => {
    if (slot.active === print) return;
    bind(print.pictures,maps);
    slot.active = print;
  };
  return !!existing;
}
