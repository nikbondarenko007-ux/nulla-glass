// Nulla Glass Android preview. A tab has only one visible width at a time.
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

export class LiveLens {
  constructor(owner,Lens) { this.owner = owner; this.Lens = Lens; }
  set(map,w,h,options) {
    const {turn,pad,melt} = options;
    const key = ['glass',topology(map),topology(turn),topology(map.blue),melt].join(':');
    let program = this.owner.programs?.get(key)?.program;
    if (!program) {
      program = new this.Lens(false);
      program.set(map,w,h,options);
    }
    this.slot = attach(this,this.owner,key,program);
    this.map = map;
    this.turn = turn || null;
    this.maps = [map,turn || map.blue].filter(Boolean);
    this.w = w;
    this.h = h;
    this.pad = pad;
  }
  select() {
    const slot = this.slot, lens = slot.program;
    if (slot.active === this) return;
    slot.active = this;
    if (lens.map === this.map && lens.turned === this.turn && lens.pad === this.pad &&
        lens.w === this.w + this.pad*2 && lens.h === this.h + this.pad*2) return;
    bind(lens.pictures,this.maps);
    lens.map = this.map;
    lens.turned = this.turn;
    lens.pad = this.pad;
    lens.size(this.w + this.pad*2,this.h + this.pad*2);
    lens.lay(this.w,this.h);
  }
  strength(k) { this.slot.program.strength(k); }
  part(px) { this.slot.program.part(px); }
}

// The four chromatic readings always use one image each here. Keep separate
// placement caches out of the equation when switching back to a prior width.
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
