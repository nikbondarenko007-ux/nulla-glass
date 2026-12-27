import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { adapt } from '../scripts/donate/compat.mjs';
import { copyPrint } from '../scripts/donate/copy-print.js';

test('compiled maps require an exact runtime match and preserve the normal fallback',()=>{
  const src=adapt('paint.js',readFileSync('src/paint.js','utf8').replaceAll('\r\n','\n'),{'light,92,48':{url:'fixed'}});
  const once=runInNewContext(src.slice(src.indexOf('const shelf ='),src.indexOf('/** The smallest box'))+
    src.slice(src.indexOf('export const fixedTabs')).split('\n')[0].replace('export const','const')+'\nonce',
    {pocket:true,location:{search:'?assets=1'},URLSearchParams});
  let calls=0;
  const make=()=>({url:'computed'+(++calls)});
  assert.equal(once(['light',92,48],make).url,'fixed');
  assert.equal(once(['light',92,48.001],make).url,'computed1');
  assert.equal(once(['light',92,48.001],make).url,'computed1');
  assert.equal(once(['turn',92,48],make).url,'computed2');
  assert.equal(calls,2);
});

test('copying colour passes leaves the active filter untouched and rejects mismatched optics',()=>{
  const store={appendChild(el){el.parentNode=this;}};
  const maps=[1,2,3,4].map(scale=>({scale,parts:[{url:'image'+scale}]}));
  const first={};
  assert.equal(copyPrint(first,'old',maps,true,'0.300',store),false);
  const images=maps.map(()=>({setAttribute(k,v){this[k]=v;}})),bends=maps.map(()=>({}));
  first.el={parentNode:store,id:'old',cloneNode:()=>({querySelectorAll:q=>q==='feImage'?images:bends})};
  first.bends=maps.map(({scale})=>[scale*1.23,{}]);
  const next={};
  assert.equal(copyPrint(next,'new',maps,true,'0.300',store),true);
  assert.equal(first.el.id,'old');
  assert.equal(next.el.id,'new');
  for(let i=0;i<maps.length;i++){
    assert.equal(next.pictures[i][2].href,maps[i].parts[0].url);
    assert.equal(next.bends[i][0],first.bends[i][0]);
    assert.notEqual(next.bends[i][1],first.bends[i][1]);
  }
  assert.equal(copyPrint({},'other',maps,false,'0.300',store),false);
  assert.equal(copyPrint({},'blur',maps,true,'0.500',store),false);
});
