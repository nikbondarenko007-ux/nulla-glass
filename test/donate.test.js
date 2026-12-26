import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { basename } from 'node:path';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { adapt } from '../scripts/donate/compat.mjs';

test('Donate development build keeps its API without changing the packaged library',async()=>{
  const result = await build({
    entryPoints:['src/browser.js'],write:false,bundle:true,format:'iife',globalName:'LiquidGlass',
    plugins:[{name:'donate',setup(b){
      b.onLoad({filter:/[\\/]src[\\/][^\\/]+\.js$/},({path})=>({
        contents:adapt(basename(path),readFileSync(path,'utf8').replaceAll('\r\n','\n'))
      }));
    }}]
  });
  const scope = {document:{readyState:'loading',addEventListener(){}}};
  runInNewContext(result.outputFiles[0].text,scope);
  assert.equal(typeof scope.LiquidGlass.glass.rim,'function');
  assert.equal(typeof scope.LiquidGlass.glass.get,'function');
  assert.throws(()=>adapt('tabs.js',''),/review Donate integration/);
});
