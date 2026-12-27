// Nulla Glass local lab, Node 22+. Only operate on an already open Mono demo.
import { setTimeout as wait } from 'node:timers/promises';
import { capture, timeline } from './frame-timeline.mjs';
import { compare } from './mono-frames.mjs';

const intervals = times => times.slice(1).map((t,i)=>t-times[i]);
function stats(values) {
  if (!values.length) return null;
  const sorted = values.slice().sort((a,b)=>a-b);
  const p = n => +sorted[Math.ceil(n*sorted.length)-1].toFixed(2);
  return {n:values.length, hz:+(1000*values.length/values.reduce((a,b)=>a+b)).toFixed(2),
    p50:p(.5), p95:p(.95), p99:p(.99), max:p(1),
    slow:values.filter(t=>t>18).length,
    missed60:values.reduce((n,t)=>n+Math.max(0, Math.round(t*.06)-1),0)};
}

function instrument() {
  const host = document.querySelector('#topup .nd-tabs.lg-tabs');
  const tabs = window.LiquidGlass?.glass.get(host);
  if (document.hidden || !tabs?.drop?.optics?.single || tabs.on!==0 ||
      document.querySelector('.lg-stage,#nd-launch')) throw Error('Expected idle Mono on Steam');
  const rows=[], downs=[], events=[];
  new PerformanceObserver(list=>{
    for (const e of list.getEntries()) if (e.name==='pointerdown') events.push([e.startTime,e.duration]);
  }).observe({type:'event',durationThreshold:16});
  window.monoRun={rows,downs,events,tabs};
  let active=false;
  host.addEventListener('pointerdown', e=>{
    const start=performance.now();
    downs.push(e.timeStamp);
    if (active) return;
    active=true;
    const row=[start], duration=rows.length<4?900:1300;
    rows.push(row);
    requestAnimationFrame(function step(){
      const now=performance.now();
      row.push(now);
      if (now-start<duration) requestAnimationFrame(step);
      else active=false;
    });
  },true);
  return {at:performance.timeOrigin, build:document.documentElement.dataset.nullaGlass,
    width:innerWidth, height:innerHeight, dpr:devicePixelRatio, items:tabs.items.slice(0,2).map(({el})=>{
      const r=el.getBoundingClientRect();
      return {x:r.left+r.width/2,y:r.top+r.height/2};
    })};
}

async function connect() {
  const port=Number(process.env.CDP);
  const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  const target=targets.find(t=>t.type==='page' && /^http:\/\/(127\.0\.0\.1|192\.168\.\d+\.\d+):417[56]\/\?demo=1&assets=1&ink=mono(?:&|#|$)/.test(t.url));
  if (!target) throw Error('Open the local Mono demo in Chrome');
  const ws=new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject;});
  const pending=new Map();
  let id=0;
  ws.onmessage=({data})=>{
    const m=JSON.parse(data);
    pending.get(m.id)?.(m);
    pending.delete(m.id);
  };
  function send(method,params={}) {
    return new Promise((resolve,reject)=>{
      const key=++id;
      const timer=setTimeout(()=>{pending.delete(key); reject(Error('Timeout: '+method));},10000);
      pending.set(key,m=>{
        clearTimeout(timer);
        if (m.error) reject(Error(m.error.message));
        else resolve(m.result);
      });
      ws.send(JSON.stringify({id:key,method,params}));
    });
  }
  async function run(expression) {
    const result=await send('Runtime.evaluate',{expression,returnByValue:true});
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || 'Page error');
    return result.result.value;
  }
  const metrics=async()=>Object.fromEntries((await send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));
  return {ws, send, run, metrics, origin:new URL(target.url).origin};
}

async function measure({send, run, metrics, origin}, variant) {
  const url=origin+'/?demo=1&assets=1&ink=mono&flow='+variant+'&trial='+Date.now()+'#home';
  await send('Page.navigate',{url});
  await wait(2800);
  if (await run('location.href')!==url) throw Error('Unexpected navigation');
  const {at,items,...device}=await run('('+instrument.toString()+')()');
  const trace=capture().then(bytes=>timeline(bytes,at)).catch(error=>({error}));
  const touch=(type,point)=>send('Input.dispatchTouchEvent',{type,
    touchPoints:point?[{...point,id:1,radiusX:4,radiusY:4,force:.6}]:[]});
  const tap=async i=>{await touch('touchStart',items[i]);await wait(44);await touch('touchEnd');};
  const costs=[];
  async function time(fn) {
    const a=await metrics();
    await fn();
    const b=await metrics();
    costs.push(Object.fromEntries(['TaskDuration','ScriptDuration','RecalcStyleDuration','LayoutDuration']
      .map(k=>[k,Math.round((b[k]-a[k])*1000)])));
  }
  await time(()=>wait(1050));
  for (const i of [1,0,1,0]) {
    await time(async()=>{await tap(i);await wait(1030);});
    if (await run('monoRun.tabs.on')!==i) throw Error('Switch failed');
  }
  for (const i of [1,0,1,0]) { await tap(i); await wait(80); }
  await wait(1100);
  await touch('touchStart',items[0]);
  for (let k=1;k<=23;k++) {
    await wait(13);
    await touch('touchMove',{x:items[0].x+(items[1].x-items[0].x)*k/23,y:items[0].y});
  }
  await touch('touchEnd');
  await wait(1450);
  const {rows,downs,events,on,hidden,active}=await run(`(()=>{
    const {rows,downs,events,tabs}=monoRun;
    return {rows,downs,events,on:tabs.on,hidden:document.hidden,active:tabs.drop.busy};
  })()`);
  const {shown,dropped,error}=await trace;
  if (error) throw error;
  if (rows.length!==6 || downs.length!==9 || hidden || on!==1 || active) throw Error('Incomplete gesture sequence');
  const samples=rows.map(([start,...ticks],i)=>{
    const end=start+(i<4?900:1300);
    const presented=shown.filter(t=>t>=start && t<end);
    if (presented.length<2 || ticks.at(-1)<end) throw Error('Incomplete frame window');
    return {rAF:intervals(ticks),display:intervals(presented),firstRAF:ticks[0]-start,
      dropped:dropped.filter(t=>t>=start && t<end).length};
  });
  const summary=range=>Object.fromEntries(['rAF','display'].map(k=>[k,stats(range.flatMap(r=>r[k]))]));
  return {device,variant,firstEventMs:events.find(([t])=>t===downs[0])?.[1]??null,
    idleFrames:shown.filter(t=>t<rows[0][0]-50).length,costs,
    taps:summary(samples.slice(0,4)),samples};
}

const variants=process.argv.slice(2);
const visual=variants[0]==='--frames';
if (visual) variants.shift();
if (!variants.length || !variants.every(v=>/^\d+$/.test(v))) throw Error('Specify numeric flow variants');
const client=await connect();
try {
  await client.send('Page.bringToFront');
  await client.send('Performance.enable');
  if (visual) {
    try { await compare(client,variants); }
    finally { if (await client.run('typeof advanceMono==="function"')) await client.send('Page.reload'); }
  } else for (const v of variants) console.log(JSON.stringify(await measure(client,v)));
} finally { client.ws.close(); }
