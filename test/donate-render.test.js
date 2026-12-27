import test from 'node:test';
import assert from 'node:assert/strict';
import { LiveLens, sharePrint, updateHole } from '../scripts/donate/render.js';
import { placeTiles } from '../scripts/donate/tiles.js';

const image = url => ({url,x:1,y:1});
const map = (url,c=4) => ({parts:[image(url)],scale:3,c,m:2,shaped:true});
const element = () => ({
  removed:0, remove(){ this.removed++; },
  setAttribute(k,v){ this[k]=v; }
});
const row = m => [m,m.parts[0],Object.assign(element(),{href:m.parts[0].url})];

test('live lens keeps a stable program through size changes and releases it on last eviction',()=>{
  let made=0;
  class Lens {
    constructor(){this.el=element();this.url='url(#'+(++made)+')';}
    set(m,w,h,o){
      this.map=m;this.pad=o.pad;this.turned=o.turn;
      this.pictures=[row(m),row(o.turn)];this.size(w+2*o.pad,h+2*o.pad);
    }
    size(w,h){this.w=w;this.h=h;}
    lay(w,h){this.layout=[w,h];}
    strength(k){this.k=k;}
    part(px){this.px=px;}
  }
  const owner={};
  function create(width,melt=.4){
    const lens=new LiveLens(owner,Lens);
    lens.set(map('shape'+width),width,48,{turn:map('turn'+width),pad:6,melt});
    return lens;
  }
  const a=create(110);a.select();
  const p=a.slot.program;
  const b=create(180),c=create(180,.5);
  assert.equal(a.url,b.url);
  assert.notEqual(a.url,c.url);
  assert.equal(p.map,a.map);
  for(const lens of [b,a,b]){
    lens.select();lens.strength(.63);lens.part(2);
    assert.deepEqual(p.pictures.map(r=>r[2].href),['shape'+lens.w,'turn'+lens.w]);
    assert.deepEqual([p.w,p.h,p.k,p.px],[lens.w+12,60,.63,2]);
    assert.deepEqual(p.layout,[lens.w,48]);
  }
  a.destroy();a.destroy();
  assert.equal(p.el.removed,0);
  b.destroy();c.destroy();
  assert.equal(p.el.removed,1);
  assert.equal(owner.programs.size,0);
});

test('changing a tiled mask invalidates equal-size layouts without mixing flat and non-flat maps',()=>{
  const a=map('a'),b=map('b',7),gap={map:a,list:[row(a)]};
  const draw=()=>placeTiles(gap.list,100,50,1,1,1,1);
  draw();
  assert.equal(gap.list[0][2].width,'6.000');
  updateHole(gap,b);draw();
  assert.equal(gap.list[0][2].width,'9.000');
  assert.equal(gap.list[0][2].href,'b');
  updateHole(gap,{...a,flat:true});
  assert.equal(gap.map,b);
});

test('print switches all four readings together and isolates themes and controls',()=>{
  const owner={};
  function create(prefix,night=true,host=owner) {
    const maps=[0,1,2,3].map(i=>map(prefix+i));
    const p={url:prefix,pictures:maps.map(row),el:element(),bends:[]};
    sharePrint(host,p,maps,night,'0.300');
    return p;
  }
  const a=create('a');a.select();
  const b=create('b'),c=create('c',false),other=create('other',true,{});
  assert.equal(a.el,b.el);
  assert.notEqual(a.el,c.el);
  assert.notEqual(a.el,other.el);
  const urls=()=>b.pictures.map(r=>r[2].href).join();
  assert.equal(urls(),'a0,a1,a2,a3');
  b.select();assert.equal(urls(),'b0,b1,b2,b3');
  a.select();assert.equal(urls(),'a0,a1,a2,a3');
  a.destroy();b.select();assert.equal(urls(),'b0,b1,b2,b3');
  b.destroy();c.destroy();other.destroy();
  assert.equal(owner.programs.size,0);
});
