import test from 'node:test';
import assert from 'node:assert/strict';
import {printMaps} from '../src/print-maps.js';
import {printGlass} from '../src/print.js';

test('centred Mono ray matches every RGBA byte of the general rasterizer', t => {
  // Compare before PNG encoding, including the neutral interior and the bleed.
  const original=Object.getOwnPropertyDescriptor(globalThis,'document');
  t.after(()=>original ? Object.defineProperty(globalThis,'document',original) : delete globalThis.document);
  globalThis.document={
    createElement(name){
      assert.equal(name,'canvas');
      let pixels;
      return {
        getContext:()=>({
          createImageData:(w,h)=>({data:new Uint8ClampedArray(4*w*h)}),
          putImageData:({data})=>{pixels=data.slice()}
        }),
        toDataURL:()=>pixels
      };
    }
  };
  for(const [h,r,widths] of [
    [47.4,13.392444458007812,[117.4,129.4,135.4,137.4,145.4]],
    [57.4,18.573041939963124,[81.4,89.4,99.4,109.4,119.4,123.4,129.4]],
    [33.65,4.125,[44.25,83.125,155.75]]
  ]) for(const w of widths){
    const o=printGlass(1,Math.min(w,h)/2);
    const mono=printMaps(w,h,r,o,[0]);
    const batch=printMaps(w,h,r,o,[0,1.4]);
    assert.ok(mono && batch);
    assert.deepEqual(mono[0],batch[0],w+'x'+h);
  }
});
