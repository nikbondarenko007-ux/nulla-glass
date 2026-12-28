import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {motionPresets} from '../src/motion-presets.js';
import {surfacePresets,preset,parsePreset} from '../src/presets.js';

test('Motion and additional optical recipes survive JSON v1 with their own parameter sets',()=>{
  const types=readFileSync('src/types.d.ts','utf8');
  const all={...surfacePresets,...motionPresets};
  assert.equal(Object.keys(all).length,64);
  for(const [name,defaults] of Object.entries(all)){
    const recipe=preset(name);
    assert.ok(Object.isFrozen(defaults));
    assert.deepEqual(recipe.values,defaults);
    assert.notEqual(recipe.values,defaults);
    assert.deepEqual(parsePreset(JSON.stringify(recipe)),recipe);
    assert.throws(()=>preset(name,{extra:true}),TypeError);
    if(name in motionPresets){
      assert.ok(types.includes(name+": Record<'"+Object.keys(defaults).join("'|'")+"',number>"),name);
      for(const key in defaults)for(const v of [null,Infinity,NaN,-9999,'1'])assert.throws(()=>preset(name,{[key]:v}),RangeError);
    }
  }
});
test('Mono 23 timing contracts are independent across states',()=>{
  const m=motionPresets;
  assert.deepEqual(m.reply,{openMs:170,closeMs:180,childMs:40,radius:20});
  assert.deepEqual(m.tabContent,{duration:300,x:16,delay:24,exitMs:112,exitX:10});
  assert.deepEqual(m.favorite,{beatMs:1250,outlineMs:150,splitMs:410});
  assert.deepEqual(m.list,{duration:340,y:6,staggerMs:20,maxDelay:60,moveMs:260,maxShift:80,exitMs:160});
  assert.equal(m.page.duration,360);assert.equal(m.page.sectionMs,290);
  assert.equal(m.surfacePress.stiffness,780);assert.equal(m.offerPress.zoomRate,.8);
  assert.equal(m.launch.duration,320);assert.equal(m.menuList.closeMs,0);
  assert.equal(m.reviewMenu.closeMs,100);
  assert.equal(preset('reply',{openMs:333}).values.closeMs,180);
  assert.equal(preset('reply').values.openMs,170);
});
test('Portable effects carry no storefront selectors, requests or persistent storage',()=>{
  for(const file of ['effects','transitions','gestures','surfaces','chat','motion-presets']){
    const source=readFileSync('src/'+file+'.js','utf8');
    assert.doesNotMatch(source,/\.nd-|data-nd-|\.buyer-|\.store\b|#topup|localStorage|sessionStorage|fetch\(|XMLHttpRequest/);
  }
});
