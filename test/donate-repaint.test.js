import test from 'node:test';
import assert from 'node:assert/strict';
import { boundMask, copyLens } from '../scripts/donate/repaint.js';
import { placeTiles } from '../scripts/donate/tiles.js';

test('Android aperture contains every padded sample without repeated writes',()=>{
  let writes=0;
  const open={setAttribute(k,v){this[k]=v;writes++}}, gap={open,map:{m:4}};
  for(let i=0;i<180;i++){
    const rect={x:-25+i*1.24,y:8*Math.cos(i/20)-5,w:90+i/2,h:25+i/4};
    const kx=rect.w/112,ky=rect.h/48;
    boundMask(gap,rect,0,kx,ky);
    assert.ok(open.x<=rect.x-kx*4-2 && open.y<=rect.y-ky*4-2);
    assert.ok(open.x+open.width>=rect.x+rect.w+kx*4+2);
    assert.ok(open.y+open.height>=rect.y+rect.h+ky*4+2);
    const before=writes;
    boundMask(gap,rect,0,kx,ky);
    assert.equal(writes,before);
  }
});

test('direct lengths preserve tile rounding and initialise non-numeric SVG units',()=>{
  const props=['x','y','width','height'];
  const node=direct=>({
    ...Object.fromEntries(props.map(k=>[k,{baseVal:{unitType:direct?1:2}}])),
    setAttribute(k,v){this[k].baseVal.value=Number(v)}
  });
  const old=node(false),live=node(true);
  live.width.baseVal.unitType=2;
  const list=el=>[[{m:4,c:9},{x:3,y:2},el]];
  const a=list(old),b=list(live);
  for(let n=0;n<100;n++){
    const args=[112,48,-33+n/4,0.005+n/7,.9+n/125,1.2-n/350];
    placeTiles(a,...args);
    placeTiles(b,...args,true);
    for(const k of props)assert.equal(live[k].baseVal.value,old[k].baseVal.value);
  }
});

test('a new width owns its SVG filter and never writes to the visible source',()=>{
  const map={},turn={parts:[{url:'next'}]},old={parts:[{url:'old'}]};
  const children=Array.from({length:6},()=>({setAttribute(k,v){this[k]=v}}));
  const source={map,turned:old,el:{children,cloneNode(){return {children:children.map(x=>({...x}))}}},
    pictures:[[map,{},children[0]],[old,old.parts[0],children[1]]],
    bends:[children[2]],taps:[[-1,children[3]]],last:children.slice(4)};
  const next={el:{replaceChildren(...nodes){this.children=nodes}},
    melt(v){this.last.forEach(el=>el.blur=v)},strength(v){this.bends[0].strength=v},
    part(v){this.taps[0][1].part=v},stretch(w,h){this.size=[w,h]}};
  assert.equal(copyLens(source,next,{},turn,4,180,48,.4),false);
  assert.equal(copyLens(source,next,map,turn,4,180,48,.4),true);
  assert.deepEqual(next.size,[180,48]);
  assert.equal(next.pictures[1][2].href,'next');
  assert.equal(next.el.children[1].href,'next');
  assert.equal(next.el.children[2].strength,1);
  assert.equal(next.el.children[3].part,0);
  assert.equal(next.el.children[4].blur,.4);
  assert.ok(children.every((el,i)=>el!==next.el.children[i] && Object.keys(el).length===1));
});
