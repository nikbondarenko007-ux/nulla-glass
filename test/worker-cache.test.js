import test from 'node:test';
import assert from 'node:assert/strict';
import {queueWarm,cancelWarm} from '../src/warm.js';
import {known,admit,once,keys} from '../src/raster.js';
import {config,mono23} from '../src/base.js';
import {Drop} from '../src/drop.js';
import {lightKey} from '../src/paint.js';
import {printKey} from '../src/print-maps.js';

test('fixed Mono tabs only request missing exact maps, including intermediate widths',t=>{
  const previous=Object.getOwnPropertyDescriptor(globalThis,'window');
  globalThis.window={devicePixelRatio:2.8125};
  t.after(()=>previous?Object.defineProperty(globalThis,'window',previous):delete globalThis.window);
  const drop=Object.assign(Object.create(Drop.prototype),{
    way:'live',optics:mono23,shapes:new Map(),inks:[],o:{scale:1,grow:0.16,wide:1.3}
  });
  const next=()=>drop.warmRequests([164.09375,35,8,115],true);
  const [[,light],[,print]]=next();
  assert.deepEqual(light.slice(0,3),[136,48,13.600000000000001]);
  const other=light.slice();other[2]=13.692444458007813;
  admit([[lightKey(...other).join(),{}]]);
  assert.deepEqual(next().map(([name])=>name),['light','printMono']);
  admit([[lightKey(...light).join(),{}]]);
  assert.deepEqual(next(),[['printMono',print]]);
  admit([[printKey(...print).join(),{}]]);
  assert.equal(next(),null);
  window.devicePixelRatio=2;
  assert.deepEqual(next().map(([name])=>name),['light']);
  assert.notEqual(drop.shapeKey(136,48,13.6),drop.shapeKey(136,48,13.601));
});

test('worker entries never displace newer exact hits and keep the 80-entry limit',()=>{
  const real=once(['light',42],()=>({url:'synchronous'}));
  admit([['light,42',{url:'old worker'}]]);
  assert.equal(once(['light',42],()=>null),real);
  admit(Array.from({length:85},(_,i)=>['map,'+i,{url:i}]));
  assert.equal(keys().length,80);
  assert.ok(known('map,84')&&!known('map,4'));
});

test('speculative work has one owner at a time, rejects stale replies and falls back after timeout',t=>{
  const timers=new Map(),workers=[],events=new Map(),built=[];
  let now=0,seq=0;
  function advance(ms){
    const end=now+ms;
    for(;;){
      const due=[...timers.entries()].filter(([,x])=>x.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];
      if(!due)break;
      timers.delete(due[0]);now=due[1].at;due[1].fn();
    }
    now=end;
  }
  const origin='http://localhost';
  const fake={
    setTimeout:(fn,ms)=>{timers.set(++seq,{fn,at:now+ms});return seq},
    clearTimeout:id=>timers.delete(id),
    performance:{now:()=>now},location:{origin},document:{baseURI:origin,hidden:false},
    addEventListener:(name,fn)=>events.set(name,fn),
    removeEventListener:(name,fn)=>{if(events.get(name)===fn)events.delete(name)},
    OffscreenCanvas:class {},
    Worker:class {
      constructor(){workers.push(this)}
      postMessage(msg){assert.equal(this.id,undefined);this.id=msg.id}
      terminate(){this.ended=true}
      reply(key){this.onmessage({data:{id:this.id,keys:[key],entries:[[key,{url:key}]]}})}
    }
  };
  for(const [name,value] of Object.entries(fake)){
    const descriptor=Object.getOwnPropertyDescriptor(globalThis,name);
    Object.defineProperty(globalThis,name,{configurable:true,value});
    t.after(()=>descriptor?Object.defineProperty(globalThis,name,descriptor):delete globalThis[name]);
  }
  config.warmWorker='/warm.js';
  t.after(()=>delete config.warmWorker);
  const queue=(owner,plan)=>{
    let active=true;
    queueWarm({owner,plan,begin(){},valid:()=>active,requests:()=>[['light',[1]]],
      build:()=>built.push(plan),advance:()=>{active=false}});
  };
  queue('A','first');queue('B','other');advance(499);assert.equal(workers.length,0);
  advance(1);assert.equal(workers.length,1);
  queue('A','resized');
  assert.ok(workers[0].ended);
  workers[0].reply('stale');assert.ok(!known('stale'));
  advance(50);assert.equal(workers.length,2);
  cancelWarm('A');assert.ok(!workers[1].ended);
  fake.document.hidden=true;events.get('visibilitychange')({type:'visibilitychange'});
  assert.ok(workers[1].ended);
  advance(20000);assert.equal(workers.length,2);
  fake.document.hidden=false;events.get('visibilitychange')({type:'visibilitychange'});
  advance(500);workers[2].reply('ready');advance(0);
  assert.deepEqual(built,['other']);assert.ok(known('ready'));
  assert.equal(events.size,0);
  let left=1;
  queueWarm({owner:'tabs',plan:'maps',begin(){},valid:()=>!!left,requests:()=>[['light',[2]]],
    advance:()=>left--});
  advance(500);
  const obsolete=workers.at(-1);
  events.get('keydown')({type:'keydown'});
  obsolete.reply('old-tabs');
  assert.ok(obsolete.ended&&!known('old-tabs'));
  advance(500);workers.at(-1).reply('new-tabs');
  assert.ok(known('new-tabs')&&workers.at(-1).ended);
  assert.equal(left,0);assert.equal(events.size,0);assert.equal(timers.size,0);
  for(let i=0;i<17;i++)queue(i,'task'+i);
  advance(500);advance(15000);
  assert.ok(workers.at(-1).ended);
  advance(500);
  assert.deepEqual(built.slice(1),Array.from({length:16},(_,i)=>'task'+(i+1)));
  assert.equal(events.size,0);assert.equal(timers.size,0);
});
