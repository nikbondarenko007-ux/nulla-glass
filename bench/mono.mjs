// Local Mono 23 reference, pinned by Git blob. No network, no storefront code in dist.
import {createRequire} from 'node:module';
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const pw=createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const reference=readFileSync(process.argv[2]);
assert.equal(createHash('sha1').update('blob '+reference.length+'\0').update(reference).digest('hex'),'d12c9bda4f1311a53f59f1168678126a3b2393ab');
const root='_lab/parity';
mkdirSync(root,{recursive:true});
const html=`<!doctype html><style>
*{box-sizing:border-box}body{background:linear-gradient(145deg,#b04933,#192443 68%,#45a3bd);margin:20px;height:220px;color:#e3e3e3}
button{color:inherit;background:none;font:bold 16px Arial;border:0;border-radius:8px}
#bar{display:flex;width:342.58px;height:43px;border:1px solid transparent;border-radius:12px;padding:3px;position:relative;overflow:hidden;background:#0a0a0a}
#bar button{flex:1}#bar button[aria-pressed=false]{color:#272727}
#press{width:210px;height:43px;border-radius:12px;margin:28px 0;background:#272727}
.ref{--glass-depth:7;--glass-gap:2;--glass-bezel:5;--glass-saturate:1.04}
#press.ref{--glass-tint:rgba(39,39,39,.9);--glass-blur:4;--glass-bezel:4;--glass-shine:.13;--glass-glow:0}
#bar.ref{--glass-pill:#272727;--glass-accent:#e3e3e3;--glass-tint:#0a0a0a;--glass-shine:.08}
</style><div id="topup"><div id="bar"><button aria-pressed="true">Steam</button><button aria-pressed="false">Stars</button><button aria-pressed="false">TF2</button></div></div><button id="press">Пополнить</button>`;
// Compare RGBA bytes in the same engine. Report raster noise separately from
// exact PNG matches, including the reference vs itself. Never hide a mismatch.
async function pixels(page,a,b){
 return page.evaluate(async ([x,y])=>{
   async function decode(data){
    const img=new Image();img.src='data:image/png;base64,'+data;await img.decode();
    const canvas=document.createElement('canvas');canvas.width=img.width;canvas.height=img.height;
    const c=canvas.getContext('2d');c.drawImage(img,0,0);
    return c.getImageData(0,0,img.width,img.height).data;
   }
   const [u,v]=await Promise.all([decode(x),decode(y)]);
   let peak=0,count=0;
   for(let i=0;i<u.length;i+=4){
    const d=Math.max(...[0,1,2,3].map(k=>Math.abs(u[i+k]-v[i+k])));
    if(d)count++;peak=Math.max(peak,d);
   }
   return {count,peak};
 },[a,b].map(path=>readFileSync(path).toString('base64')));
}
async function controls(page,ref){
 return page.evaluate(async ref=>{
  const {glass,applyPreset}=LiquidGlass;
  document.body.innerHTML='<div id="menu" style="background:#181818;color:#eee"><button>Menu</button><div style="left:0"><button>One</button><button>Two</button></div></div><label id="toggle"><input type="checkbox"></label><div id="range"><input type="range" value="10"></div>';
  const mount=(id,type)=>{
    const el=document.getElementById(id);
    if(ref&&type==='burger')el.style.cssText+=';--glass-blur:8;--glass-tint:#181818;--glass-shine:.13';
    return ref?glass(el,{type:type==='burger'?'menu':type}):applyPreset(el,type).controller;
  };
  const menu=mount('menu','burger'),sw=mount('toggle','switch'),slider=mount('range','slider');
  let id=0;const queue=new Map();
  requestAnimationFrame=fn=>{queue.set(++id,fn);return id};
  cancelAnimationFrame=i=>queue.delete(i);
  const rows=[];
  for(let n=0;n<180;n++){
   if([1,25,40,71].includes(n)){
    menu.toggle();sw.input.click();
    slider.input.value=slider.input.value==='10'?'80':'10';
    slider.input.dispatchEvent(new Event('input'));
   }
   for(const [i,fn] of [...queue])if(queue.delete(i))fn(10000+n*1000/60);
   rows.push([menu.p.x,menu.p.v,menu.hang.x,menu.turned.x,menu.up.x,sw.drop.m.x.x,sw.drop.up.x,slider.drop.m.x.x,slider.drop.up.x]);
  }
  return rows;
 },ref);
}
let failures=0;
for(const kind of ['chrome','android-ua','webkit']){
 const cold=process.argv.includes('--cold');
 const order=cold?['ref','rc','rc','ref']:process.argv.includes('--baseline')?['ref']:['ref','rc','repeat'];
 for(const phase of order){
 const b=await (kind==='webkit'?pw.webkit.launch():pw.chromium.launch({channel:'chrome'}));
 try {

 const ref=phase!=='rc';
 const mobile=kind!=='chrome';
 const p=await b.newPage({viewport:{width:384,height:240},isMobile:false,hasTouch:mobile,deviceScaleFactor:kind==='android-ua'?2.8125:mobile?2:1,
   ...(kind==='android-ua'?{userAgent:'Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 Chrome/159.0 Mobile Safari/537.36'}:{})});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.setContent(html);
 await p.addScriptTag(ref?{content:reference.toString()}:{path:'dist/liquid-glass.min.js'});
 const meta=await p.evaluate(ref=>{
  const {glass,applyPreset}=LiquidGlass;
  const bar=document.querySelector('#bar'),btn=document.querySelector('#press');
  if(ref){bar.className='nd-tabs ref';btn.className='ref'}
  const tabs=ref?glass(bar,{type:'tabs'}):applyPreset(bar,'tabs').controller;
  const button=ref?glass(btn,{type:'button'}):applyPreset(btn,'button').controller;
  window.trial={bar,btn,tabs,button};
  return [button.way, tabs.drop.optics?.flow, tabs.bar.o.blur, tabs.bar.o.shade, button.o.shade];
 },ref);
 await p.waitForTimeout(700);
 const times=await p.evaluate(async mobile=>{
  const {bar,btn}=trial;
  window.fire=(el,t)=>{const r=el.getBoundingClientRect();el.dispatchEvent(new PointerEvent('pointer'+t,{bubbles:true,pointerId:1,pointerType:mobile?'touch':'mouse',clientX:r.x+r.width/2,clientY:r.y+r.height/2}))};
  const out=[];
  const items=bar.querySelectorAll('button');
  for(const el of [btn,items[1],btn,items[0]]){
   const t=performance.now(); fire(el,'down'); const js=performance.now()-t;
   await new Promise(requestAnimationFrame);out.push([js,performance.now()-t].map(x=>+x.toFixed(2)));
   fire(el,'up');el.click();await new Promise(r=>setTimeout(r,120));
  }
  return out;
 },mobile);
 if(cold){
   await p.waitForTimeout(1800);
   const idle=await p.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length);
   console.log(kind,b.version(),phase,'down/raf',times,'idle WAAPI',idle,errors);
   if(idle||errors.length)failures++;
   continue;
 }
 await p.waitForTimeout(2000);
 await p.screenshot(); // Resolve initial compositor rasterization before freezing time.
 await p.evaluate(()=>{
  const {bar,btn,tabs,button}=trial, q=new Map();let id=0;
  requestAnimationFrame=f=>{q.set(++id,f);return id};cancelAnimationFrame=i=>q.delete(i);
  window.step=n=>{
   const item=bar.querySelectorAll('button')[n<18?1:0];
   if([1,18].includes(n)){fire(item,'down');fire(btn,'down')}
   if([9,21].includes(n)){fire(item,'up');item.click();fire(btn,'up')}
   for(const [i,f] of [...q])if(q.delete(i))f(1000+n*1000/60);
   for(const a of btn.getAnimations({subtree:true})){a.pause();a.currentTime=(n-(n>=21?21:n>=18?18:n>=9?9:1))*1000/60}
   const d=tabs.drop;
   return [tabs.on,d.m.x.x,d.m.y.x,d.w.x,d.h.x,d.up?.x,button.press.x,btn.getBoundingClientRect().width,q.size];
  };
 });
 const series=[], shots=[];
 for(let n=0;n<=140;n++){
  series.push(await p.evaluate(n=>step(n),n));
  if([0,5,12,19,32,140].includes(n)){
   await p.waitForTimeout(150);
   let png=await p.screenshot(), settled=false;
   for(let i=0;i<5;i++){
    await p.waitForTimeout(60);
    const next=await p.screenshot();
    if(next.equals(png)){settled=true;break}
    png=next;
   }
   if(!settled){console.log('unstable raster',kind,phase,n);failures++}
   writeFileSync(root+'/'+kind+'-'+phase+'-'+n+'.png',png);
   shots.push(createHash('sha256').update(png).digest('hex'));
  }
 }
 const file=root+'/'+kind+'.json';
 const other=await controls(p,ref);
 const row={version:b.version(),meta,times,series,shots,other,errors};
 writeFileSync(phase==='ref'?file:file+'.'+phase,JSON.stringify(row));
 console.log(kind,b.version(),phase,meta,'down/raf ms',times,'idle',series.at(-1),errors.slice(0,2));
 if(phase!=='ref'){
  const orig=JSON.parse(readFileSync(file));
  const diff=series.filter((r,i)=>JSON.stringify(r.slice(0,-1))!==JSON.stringify(orig.series[i].slice(0,-1))).length;
  const identical=shots.map((s,i)=>s===orig.shots[i]);
  const extraDiff=other.filter((r,i)=>JSON.stringify(r)!==JSON.stringify(orig.other[i])).length;
  console.log('trajectory mismatches',diff,'menu/controls',extraDiff,'identical PNG',identical);
  for(const [i,n] of [0,5,12,19,32,140].entries())if(!identical[i]){
   const path=key=>root+'/'+kind+'-'+key+'-'+n+'.png';
   console.log('RGBA',kind,phase,n,await pixels(p,path('ref'),path(phase)));
  }
  if(diff||extraDiff||!identical.every(Boolean)||errors.length||orig.errors.length||series.at(-1).at(-1))failures++;
 }
 await p.close();
 } finally {await b.close()}
 }
}
process.exitCode=failures?1:0;
