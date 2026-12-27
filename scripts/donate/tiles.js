// The nine pieces of a map share three rows and columns. Print can also
// have four colour samples with the same geometry. Keep SVG precision.
import { spanOf } from '../../src/paint.js';

const layouts = new WeakMap();
export function invalidateTiles(list) { layouts.delete(list); }

function groups(list, axis, size) {
  const spans = new Map();
  for (const [map,part,el] of list) {
    const [start,length] = spanOf(part[axis],size,map.c,map.m);
    const key = start + '/' + length;
    if (!spans.has(key)) spans.set(key,{start,length,nodes:[]});
    spans.get(key).nodes.push(el);
  }
  return [...spans.values()];
}

function setLength(el,key,value,direct) {
  if (direct && el[key]?.baseVal?.unitType===1) el[key].baseVal.value=Number(value);
  else el.setAttribute(key,value);
}

function position(groups, axis, extent, offset, scale, direct) {
  for (const g of groups) {
    const origin = (offset + g.start * scale).toFixed(3);
    const size = (g.length * scale).toFixed(3);
    if (origin !== g.origin) {
      for (const el of g.nodes) setLength(el,axis,origin,direct);
      g.origin = origin;
    }
    if (size !== g.size) {
      for (const el of g.nodes) setLength(el,extent,size,direct);
      g.size = size;
    }
  }
}

export function placeTiles(list,w,h,x,y,kx,ky,direct=false) {
  let layout = layouts.get(list);
  if (!layout || layout.w !== w || layout.h !== h || layout.count !== list.length) {
    layout = {w,h,count:list.length,cols:groups(list,'x',w),rows:groups(list,'y',h)};
    layouts.set(list,layout);
  }
  position(layout.cols,'x','width',x,kx,direct);
  position(layout.rows,'y','height',y,ky,direct);
}
