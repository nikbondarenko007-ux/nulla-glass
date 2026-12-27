// Local browser artifact only. No writes to Donate, no package or release.
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { adapt } from './compat.mjs';
import { tabAssets } from './tab-assets.mjs';

const read = path => readFileSync(path,'utf8').replaceAll('\r\n','\n');
const store = resolve(process.argv[2]);
const notice = read(resolve(store,'assets/vendor/liquid-glass/NOTICE'));
if (!notice.includes('Nulla nd2')) throw Error('Expected the nd2 vendor notices');
const changes = `Nulla Glass · Nulla Donate nd3 (modified dist/liquid-glass.min.js)
* Android live top-up tabs use Mono 23 with the static pane, single-pass
  label refraction, aligned fractional positions and shared label filter.
* Use locally generated light and displacement maps for matching sizes.
* Remove the Android staging gestures. Preserve the original spring model.
* Includes local changes to rendering, masks, gesture handling and cleanup
  in the Nulla Glass fork of Liquid Glass 1.4.1.`;
const buttonNote = '* Android live glass buttons share the Mono 23 profile. Use fractional pane\n  dimensions and one displacement pass, keeping the original label and spring.';
const nd3Notice = notice.includes('Nulla Donate nd3') ? notice : notice.trimEnd()+'\n\n'+changes+'\n';
const updated = nd3Notice.includes('Android live glass buttons share the Mono 23 profile')
  ? nd3Notice : nd3Notice.trimEnd()+'\n\n'+buttonNote+'\n';
const assets = await tabAssets(true);
const banner = '/*! Nulla Glass. Modified from Liquid Glass 1.4.1 for Nulla Donate.\n'+
  [read('LICENSE'),read('NOTICE'),read('licenses/Apache-2.0.txt'),updated].join('\n')+'\n*/';
const result=await build({
  entryPoints:['src/browser.js'],bundle:true,write:false,minify:true,legalComments:'inline',
  format:'iife',globalName:'LiquidGlass',target:['chrome90','firefox103','safari15.4'],
  banner:{js:banner},
  plugins:[{name:'nulla-donate',setup(b) {
    b.onLoad({filter:/[\\/]src[\\/][^\\/]+\.js$/},({path})=>({
      contents:adapt(basename(path),read(path),assets,true),loader:'js'
    }));
  }}]
});
const js=result.outputFiles[0].text;
if (!js.startsWith(banner) || /location\.search|__changes|EventSource|prepareReturn|192\.168\./.test(js))
  throw Error('Check notices or preview code in the local bundle');
mkdirSync('_lab',{recursive:true});
writeFileSync('_lab/nd3.min.js',js);
writeFileSync('_lab/nd3.NOTICE',updated);
console.log('Nulla Donate nd3', Buffer.byteLength(js),'bytes,',Object.keys(assets).length,'maps');
