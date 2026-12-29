// Modified by Nulla Glass. Batched equivalent of the untiled boxBend path
// from Liquid Glass 1.4.1 src/paint.js. Preserve the exact dither, coverage,
// rounding and displacement scale for each of the four independent images.
import { once, walkBox, grain, pen, fade, cutOf, ALL, canvas, bandOf } from './paint.js';
import { bendTable } from './optics.js';

export function printKey(w,h,r,o,offsets) {
  if (w*h>16000 || cutOf(w,h,r,o.bezel,1) || !o.near || o.zoom) return null;
  return ['printMaps',w,h,r,o.bezel,o.depth,o.gap,o.ior,o.profile,o.most,...offsets];
}

export function printMaps(w,h,r,o,offsets) {
  const key=printKey(w,h,r,o,offsets);
  if (!key) return null;
  return once(key,()=>{
    const m=2, W=Math.round(w+2*m), H=Math.round(h+2*m);
    const bend=bendTable(o), band=bandOf(w,h,o);
    const surface=canvas(W,H), ctx=pen(surface);
    const images=offsets.map(aside=>{
      const image=ctx.createImageData(W,H);
      // Neutral map, including pixels skipped on the flat part of the lens.
      const p=image.data;
      for(let i=0;i<p.length;i+=4) { p[i]=p[i+1]=128; p[i+3]=255; }
      return {image,p,aside,max:Math.hypot(bend.max,2*aside)||1};
    });
    // Mono's single centred ray has no tangential displacement. Keep the
    // same arithmetic order, grain, coverage and scale as the batched path.
    const mono = images.length === 1 && images[0].aside === 0;
    const {p,max} = images[0] || {};
    walkBox(w,h,r,o.bezel,[-m,w+2*m,W],[-m,h+2*m,H],mono ? (i,d,q)=>{
      const x=i%W, y=(i/W)|0, s=bend.at(d);
      const u=Math.max(0,Math.min(1,(1-d/o.bezel)/.35));
      p[i*4]=Math.floor(127.5+(127.5*(q.x*s))/max+grain(x,y));
      p[i*4+1]=Math.floor(127.5+(127.5*(q.y*s))/max+grain(x+47,y+17));
      p[i*4+2]=Math.round(255*(u*u*(3-2*u)));
      p[i*4+3]=Math.round(255*Math.max(0,Math.min(1,d+.5)));
    } : (i,d,q)=>{
      const x=i%W, y=(i/W)|0, a=grain(x,y), b=grain(x+47,y+17);
      const s=bend.at(d), falloff=fade(d,band);
      const tangent=Math.max(-2,Math.min(2,1-s/q.round));
      const u=Math.max(0,Math.min(1,(1-d/o.bezel)/.35));
      const near=Math.round(255*(u*u*(3-2*u)));
      const alpha=Math.round(255*Math.max(0,Math.min(1,d+.5)));
      for(let j=0;j<images.length;j++){
        const {p,aside,max}=images[j], t=aside*falloff*tangent;
        const dx=q.x*s+q.y*t, dy=q.y*s-q.x*t;
        p[i*4]=Math.floor(127.5+(127.5*dx)/max+a);
        p[i*4+1]=Math.floor(127.5+(127.5*dy)/max+b);
        p[i*4+2]=near;
        p[i*4+3]=alpha;
      }
    });
    return images.map(({image,max})=>{
      ctx.putImageData(image,0,0);
      return {m,shaped:true,out:bend.out,parts:[{x:ALL,y:ALL,url:surface.toDataURL()}],scale:2*max};
    });
  });
}
