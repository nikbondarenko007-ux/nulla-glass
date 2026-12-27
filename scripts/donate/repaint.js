// Nulla Glass • local Android Donate renderer. Keep tests independent.
export function repaintMode(host) {
  if (!host.matches('#topup .nd-tabs')) return 0;
  return Number(new URLSearchParams(location.search).get('paint')) & 7;
}

// Only the parent cuts the aperture. The actual fill, its rounded corners
// and press overlay retain their own coordinate system and original styles.
export function isolateTint(pane) {
  const tint=pane.tint;
  if (tint.parentNode!==pane.pane) return null;
  const mask=document.createElement('lg-layer');
  mask.className='lg-aperture';
  mask.style.willChange='clip-path';
  pane.pane.insertBefore(mask,tint);
  mask.appendChild(tint);
  // Promoting the fill itself changes antialiasing at the aperture on A53.
  Object.assign(tint.style,{position:'absolute',inset:'0',borderRadius:'inherit'});
  return mask;
}

export function releaseTint(pane,mask) {
  const tint=pane.tint;
  if (tint.parentNode!==mask || mask.parentNode!==pane.pane) return;
  mask.replaceWith(tint);
  Object.assign(tint.style,{position:'',inset:'',borderRadius:''});
}

// The previous width already has the full SVG graph. On this renderer
// only the turn image and geometry differ. Clone the graph detached so
// the next width never invalidates the currently visible filter.
export function copyLens(source,lens,map,turn,pad,w,h,melt) {
  if (!source?.el || source.map!==map || source.gap || source.boxed ||
      !turn || turn.flat || turn.parts.length!==1 || source.turned?.flat ||
      source.turned?.parts.length!==1 || source.fog || source.on) return false;
  const copy=source.el.cloneNode(true);
  const nodes=new Map();
  for (let i=0;i<source.el.children.length;i++) nodes.set(source.el.children[i],copy.children[i]);
  lens.map=map;
  lens.turned=turn;
  lens.pad=pad;
  lens.pictures=source.pictures.map(([m,p,node])=>{
    const next=nodes.get(node);
    if (m===map) return [m,p,next];
    next.setAttribute('href',turn.parts[0].url);
    return [turn,turn.parts[0],next];
  });
  lens.bends=source.bends.map(node=>nodes.get(node));
  lens.taps=source.taps.map(([offset,node])=>[offset,nodes.get(node)]);
  lens.last=source.last.map(node=>nodes.get(node));
  lens.melt(melt);
  lens.strength(1);
  lens.part(0);
  lens.stretch(w,h);
  lens.el.replaceChildren(...copy.children);
  return true;
}

// The colour matrix reads only the mask alpha. It is identically zero
// off the image tiles. Round outwards and leave room for bilinear samples.
export function boundMask(gap,rect,pad,kx,ky) {
  const margin=gap.map.m || 0, step=32;
  const x=pad+rect.x, y=pad+rect.y;
  const l=Math.floor((x-margin*kx-2)/step)*step;
  const t=Math.floor((y-margin*ky-2)/step)*step;
  const r=Math.ceil((x+rect.w+margin*kx+2)/step)*step;
  const b=Math.ceil((y+rect.h+margin*ky+2)/step)*step;
  const el=gap.open;
  if (gap.left!==l) el.setAttribute('x',gap.left=l);
  if (gap.top!==t) el.setAttribute('y',gap.top=t);
  if (gap.width!==r-l) el.setAttribute('width',gap.width=r-l);
  if (gap.height!==b-t) el.setAttribute('height',gap.height=b-t);
}
