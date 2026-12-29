import test from 'node:test';
import assert from 'node:assert/strict';
import {presets,preset,parsePreset,ranges} from '../src/presets.js';
import {readFileSync} from 'node:fs';
import {Spring} from '../src/spring.js';
import {Water} from '../src/water.js';
import {Button} from '../src/button.js';
import {createHash} from 'node:crypto';
import maps from '../src/mono-maps.js';

test('all 13 recipes are immutable, portable, bounded, and detached',()=>{
  assert.equal(Object.keys(presets).length,13);
  for(const [name,defaults] of Object.entries(presets)){
    const recipe=preset(name);
    assert.deepEqual(parsePreset(JSON.stringify(recipe)),recipe);
    assert.ok(Object.isFrozen(defaults));
    assert.notEqual(recipe.values,defaults);
    for(const [key,value] of Object.entries(defaults)){
      if(typeof value!=='number') continue;
      const [lo,hi]=ranges[key];
      for(const n of [lo,hi])assert.equal(preset(name,{[key]:n}).values[key],n);
      for(const n of [lo-1,hi+1,Infinity,NaN,null,'1'])assert.throws(()=>preset(name,{[key]:n}),RangeError);
    }
  }
});
test('reject untrusted keys, CSS, unsupported versions and incompatible settings',()=>{
  for(const bad of ['{}','null','{"version":2,"name":"slider","values":{}}',
    '{"version":1,"name":"slider","values":{"__proto__":{"x":1}}}',
    '{"version":1,"name":"slider","values":{},"extra":true}'])assert.throws(()=>parsePreset(bad));
  for(const name of ['constructor','toString','__proto__','unknown'])assert.throws(()=>preset(name));
  assert.throws(()=>preset('button',{tint:'url(https://invalid)'}));
  assert.throws(()=>preset('sheet',{interrupt:'stop'}));
  assert.throws(()=>preset('input',{depth:2}));
});
test('button spring and gain are local, including release',()=>{
  function run(motion){
    const b={motion,el:{offsetWidth:200,offsetHeight:43},press:new Spring(),x:new Spring(),y:new Spring(),glow:{style:{}},pose(){}};
    b.press.to=1;
    const values=[];
    for(let i=0;i<90;i++){
      if(i===12)b.press.to=0;
      Button.prototype.tick.call(b,1/60);
      values.push(b.push?.[2]??1);
    }
    return values;
  }
  const base=run();
  assert.deepEqual(run(presets.button),base);
  assert.notEqual(run({gain:1.4})[5],base[5]);
  assert.notEqual(run({releaseDamping:1})[26],base[26]);
});
test('per-control damping preserves the original water path by default',()=>{
  const trajectory=damping=>{
    const m=new Water();m.jump(1,2);m.aim(121,3);
    return Array.from({length:80},()=>{m.step(1/60,16.6,1,1,damping);return m.x.x});
  };
  assert.deepEqual(trajectory(presets.tabs.damping),trajectory());
  assert.notDeepEqual(trajectory(.7),trajectory());
});
test('offline map set is pinned, and the distribution contains no store selectors',()=>{
  assert.equal(Object.keys(maps).length,28);
  const r=8+Math.fround(43-6-4/2.8125)*.16;
  assert.ok(maps[['light',138,48,r,2.8125,true,0,.26,0,1,.27,1,0,1]]);
  assert.ok(maps[['printMaps',137.4,47.4,r-.3,10.5,4,23.5,1.5,'round',13,0]]);
  const bytes=readFileSync('src/mono-maps.js');
  assert.equal(createHash('sha256').update(bytes).digest('hex'),'c87d7f6c0b9a2d922a5170e4fdca146f32cc4417cc7d934ce1e223cfbe81d3a2');
  for(const file of ['dist/liquid-glass.mjs','dist/liquid-glass.min.js'])
    assert.doesNotMatch(readFileSync(file,'utf8'),/#topup|\.nd-tabs|location\.search|prepareReturn/);
});
