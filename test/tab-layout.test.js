import test from 'node:test';
import assert from 'node:assert/strict';
import { tabLayout } from '../scripts/donate/tab-layout.js';

test('Mono labels share the fractional padding box through a held scale',t=>{
  const dpr=2.8125, edge=2/dpr, w=342.5777893066406, h=43;
  const style={boxSizing:'border-box',width:'342.578px',height:'43px',
    borderLeftWidth:'0.711111px',borderTopWidth:'0.711111px'};
  globalThis.getComputedStyle=()=>style;
  t.after(()=>{delete globalThis.getComputedStyle;});
  for (const k of [1,0.9994,1.026]) {
    const host={getBoundingClientRect:()=>({left:20.71,top:78.71,width:w*k,height:h*k})};
    const layout=tabLayout(host);
    for(const x of [3,98.34,w-2*edge-3-75.34444]) {
      const item=layout.item({getBoundingClientRect:()=>({
        left:20.71+(edge+x)*k,top:78.71+(edge+3)*k,width:75.34444*k,height:(h-2*edge-6)*k
      })});
      assert.ok(Math.abs(item.x-x)<.00001);
      assert.ok(Math.abs(item.y-3)<.00001);
      assert.ok(Math.abs(h-2*edge-item.y-item.h-3)<.00001);
      assert.ok(Math.abs(item.w-75.34444)<.00001);
    }
  }
});
