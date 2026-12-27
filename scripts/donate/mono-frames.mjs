// Separate correctness pass. Never called during the performance series.
import { createHash } from 'node:crypto';
import { setTimeout as wait } from 'node:timers/promises';

function scene() {
  const host=document.querySelector('#topup .nd-tabs.lg-tabs');
  const tabs=LiquidGlass.glass.get(host), d=tabs.drop;
  if (document.hidden || !d.optics?.single || tabs.on!==0) throw Error('Expected Mono on Steam');
  const r=host.getBoundingClientRect();
  const centre=({x,y,w,h})=>({x:x+w/2,y:y+h/2});
  // Manual clock for the actual controllers. Run rest callbacks separately.
  const callbacks=new Map();
  let next=0, step=0;
  window.requestAnimationFrame=fn=>{callbacks.set(++next,fn);return next;};
  window.cancelAnimationFrame=id=>callbacks.delete(id);
  window.advanceMono=()=>{
    if ([0,60,120,129,138,147,180].includes(step)) {
      const i=step===180?tabs.on:1-tabs.on;
      tabs.p={i,at:centre(tabs.items[i])};
      tabs.grab();
    }
    if ([3,63,123,132,141,150].includes(step)) {
      const i=tabs.p.i;
      tabs.p=null;
      tabs.give.to(false);
      tabs.go(i);
    }
    if (step>180 && step<=200) {
      const a=centre(tabs.items[0]), b=centre(tabs.items[1]);
      tabs.p.at={x:a.x+(b.x-a.x)*(step-180)/20,y:a.y};
      tabs.drag(true);
    }
    if (step===201) {
      tabs.p=null;
      tabs.give.to(false,true);
      tabs.thrown=true;
      tabs.go(1);
      tabs.thrown=false;
    }
    const batch=[...callbacks.values()];
    callbacks.clear();
    step++;
    for (const fn of batch) fn(1000+step*1000/60);
    return [d.now.key, d.el.style.transform, d.top.style.transform, d.rest.style.transform,
      d.up.x, d.w.x, d.h.x, d.m.x.x, d.m.y.x, d.m.ex.x, d.m.ey.x, tabs.give.up.x,
      host.style.scale, d.light.style.opacity, ...tabs.items.map(t=>t.el.style.clipPath)];
  };
  return {x:Math.floor(r.x)-6,y:Math.floor(r.y)-10,width:Math.ceil(r.width)+12,height:Math.ceil(r.height)+20,scale:1};
}

export async function compare(client, variants) {
  const {send,run,origin}=client;
  const shots=new Set([1,2,3,4,5,6,7,8,9,10,12,15,20,25,35,60,61,63,65,68,71,76,85,120,126,132,141,152,180,185,190,195,200,205,215,240,270]);
  const controls=[], reference=new Map();
  for (const [index,v] of variants.entries()) {
    const url=origin+'/?demo=1&assets=1&ink=mono&flow='+v+'&trial='+Date.now()+'#home';
    await send('Page.navigate',{url});
    await wait(2800);
    if (await run('location.href')!==url) throw Error('Unexpected navigation');
    const clip=await run('('+scene.toString()+')()');
    const motion=[], pixels=[];
    for (let step=1;step<=270;step++) {
      const state=JSON.stringify(await run('advanceMono()'));
      if (!index) controls.push(state);
      else if (state!==controls[step-1]) motion.push(step);
      if (!shots.has(step)) continue;
      await wait(145);
      const {data}=await send('Page.captureScreenshot',{format:'png',clip,fromSurface:true});
      const hash=createHash('sha256').update(data,'base64').digest('hex');
      if (!index) reference.set(step,hash);
      else if (hash!==reference.get(step)) pixels.push(step);
    }
    console.log({variant:v, steps:controls.length, shots:reference.size, motion, pixels});
  }
}
