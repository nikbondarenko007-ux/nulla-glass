import test from 'node:test';
import assert from 'node:assert/strict';
import {Bed} from '../src/bed.js';
import {config} from '../src/base.js';

test('single poster reuses only a co-moving caption with unchanged live style and pose', t => {
  const selectors = config.selectors, original = globalThis.getComputedStyle;
  t.after(() => {
    if (selectors) config.selectors = selectors; else delete config.selectors;
    if (original) globalThis.getComputedStyle = original; else delete globalThis.getComputedStyle;
  });
  config.selectors = {poster:'img',caption:'span'};
  const parentElement = {}, source = {parentElement,matches:s=>s==='img'};
  const el = {parentElement,matches:s=>s==='span'}, style = {opacity:'1',visibility:'visible'};
  let reads = 0;
  globalThis.getComputedStyle = () => { reads++; return style; };
  const rect = {left:12,top:84,width:100,height:34};
  const pane = {el,path:[el],b:{r:8,w:100,h:34},o:{bezel:7,zoom:1},now:{k:1,blur:8},
    pane:{offsetWidth:100,offsetHeight:34,getBoundingClientRect:()=>rect}};
  const bed = new Bed(source);
  bed.panes.add(pane);
  const s = {left:6,top:10};
  const list = bed.places(s);
  rect.top -= 550; s.top -= 550;
  assert.equal(bed.places(s),list);
  assert.equal(reads,1);
  style.opacity = '0.5';
  assert.equal(bed.places(s)[0].seen,0.5);
  style.visibility = 'hidden';
  assert.equal(bed.places(s)[0].seen,0);
  rect.left += 0.125;
  assert.equal(bed.places(s)[0].x,list[0].x+0.125);
  rect.width = 125;
  assert.equal(bed.places(s)[0].sx,1.25);
  pane.now = {k:0.9,blur:6};
  assert.equal(bed.places(s)[0].blur,7.5);
  bed.going.set(pane,{});
  bed.places(s);
  assert.equal(bed.poster,null);
});
