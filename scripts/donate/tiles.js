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

function position(groups, axis, extent, offset, scale) {
  for (const g of groups) {
    const origin = (offset + g.start * scale).toFixed(3);
    const size = (g.length * scale).toFixed(3);
    if (origin !== g.origin) {
      for (const el of g.nodes) el.setAttribute(axis,origin);
      g.origin = origin;
    }
    if (size !== g.size) {
      for (const el of g.nodes) el.setAttribute(extent,size);
      g.size = size;
    }
  }
}

export function placeTiles(list,w,h,x,y,kx,ky) {
  let layout = layouts.get(list);
  if (!layout || layout.w !== w || layout.h !== h || layout.count !== list.length) {
    layout = {w,h,count:list.length,cols:groups(list,'x',w),rows:groups(list,'y',h)};
    layouts.set(list,layout);
  }
  position(layout.cols,'x','width',x,kx);
  position(layout.rows,'y','height',y,ky);
}
