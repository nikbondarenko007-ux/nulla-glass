// Nulla Glass preview. Build static optical assets locally from the same
// formulas as the runtime. Nothing is read from a phone or storefront.
import { createRequire } from 'node:module';
import { build } from 'esbuild';
import { basename } from 'node:path';
import { readFileSync } from 'node:fs';
import { adapt } from './compat.mjs';

export async function tabAssets(monoOnly=false) {
  const pw = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || 'playwright-core');
  const compiled=await build({
    stdin:{resolveDir:process.cwd(),contents:`
      import { boxLight, boxTurn, shelf } from './src/paint.js';
      import { Print } from './src/print.js';
      export function generate(monoOnly) {
        // Donate's 384 CSS px layout with 48px lifted lens. Every dimension
        // and optical parameter must match the normal cache key exactly.
        const H=48, R=13.699460122760597;
        const light={light:0,shine:.26,glow:0,rim:1,shade:.27,back:1,side:0,scale:1};
        for(const W of [92,112,180,96,106,116,126,136,146,156,166,176,186]) {
          if (!monoOnly) {
            boxTurn(W,H,R,{bezel:14},2,4,true);
            boxLight(W,H,R,light,2.8125,true);
            new Print({W,H,R},1,true,false).destroy();
            new Print({W,H,R},1,true,false,null,true).destroy();
          }
          // Mono 23 uses the real button height (43px bar, 3px padding,
          // two physical border pixels on either side) for its lifted rim.
          const alignedR=8+Math.fround(43-6-4/2.8125)*.16;
          boxLight(W,H,alignedR,light,2.8125,true);
          new Print({W,H,R:alignedR},1,true,false,null,true).destroy();
        }
        return Object.fromEntries([...shelf].filter(([key])=>/^(light|turn|printMaps),/.test(key)));
      }`},bundle:true,write:false,format:'iife',globalName:'assets',
    plugins:[{name:'optics',setup(b){
      b.onLoad({filter:/[\\/]src[\\/][^\\/]+\.js$/},({path})=>{
        const name=basename(path);
        const js=adapt(name,readFileSync(path,'utf8').replaceAll('\r\n','\n'));
        return {contents:js+(name==='paint.js'?'\nexport { shelf };':'')};
      });
    }}]
  });
  const browser=await pw.chromium.launch({channel:'chrome'});
  try {
    const page=await browser.newPage({userAgent:'Mozilla/5.0 (Linux; Android 16) Chrome/159.0 Mobile',deviceScaleFactor:2.8125});
    await page.addScriptTag({content:compiled.outputFiles[0].text});
    const result=await page.evaluate(only=>assets.generate(only),monoOnly);
    if(Object.keys(result).length!==(monoOnly?26:78)) throw Error('Unexpected tab optics output');
    return result;
  } finally { await browser.close(); }
}
