import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {build} from 'esbuild';
import {adapt} from '../scripts/donate/compat.mjs';

const buttonSrc=readFileSync(new URL('../src/button.js',import.meta.url),'utf8').replaceAll('\r\n','\n');
// Exercise the actual adapted class without DOM/graphics, substituting only its
// dependencies. Visual and compositor parity still require real-device QA.
const stub={
  './pane.js': `export class Pane {
    box(){return {w:10,h:8,r:4}}
    grind(lens){lens.settings=this.glass[1]; if(lens.fail)throw Error('fixture')}
  }`,
  './base.js': `export const pocket=globalThis.android;
    export const make=()=>null, radiusOf=()=>8;`,
  './spring.js': `export class Spring{}; export const animate=()=>{},stop=()=>{},calm=()=>false;`,
  '../scripts/donate/motion.js': `export const motion={};`
};
async function button(android,storefront=true) {
  const built=await build({stdin:{contents:adapt('button.js',buttonSrc,{},storefront),sourcefile:'button.js'},
    bundle:true,write:false,format:'iife',globalName:'result',
    plugins:[{name:'stub',setup(b){
      b.onResolve({filter:/.*/},args=>({path:args.path,namespace:'stub'}));
      b.onLoad({filter:/.*/,namespace:'stub'},args=>({contents:stub[args.path]}));
    }}]});
  return runInNewContext(built.outputFiles[0].text+'\nresult.Button',
    {android,getComputedStyle:pane=>pane.dimensions});
}

test('Donate Android live buttons use fractional dimensions and one displacement pass', async()=>{
  const C=await button(true), b=Object.create(C.prototype);
  b.way='live'; b.pane={dimensions:{width:'42.5px',height:'19.25px'}};
  b.el={}; b.o={radius:25};
  assert.deepEqual({...b.box()},{w:42.5,h:19.25,r:9.625});
  b.o.radius=null;
  assert.equal(b.box().r,8);
  b.pane.dimensions.width='0px';
  assert.deepEqual({...b.box()},{w:10,h:8,r:4});
  const settings={rainbow:1.5,blur:4};
  b.glass=[{},settings,2];
  const lens={};
  b.grind(lens);
  assert.equal(lens.settings.rainbow,0);
  assert.equal(lens.settings.blur,4);
  assert.equal(b.glass[1],settings);
  assert.throws(()=>b.grind({fail:true}),/fixture/);
  assert.equal(b.glass[1],settings);
});

test('Donate preserves original geometry and colour split outside Android live mode',async()=>{
  for (const [android,way,storefront] of [[false,'live',true],[true,'copy',true],[true,'live',false]]) {
    const C=await button(android,storefront), b=Object.create(C.prototype);
    b.way=way; b.pane={dimensions:{width:'42.5px',height:'19.25px'}};
    b.o={radius:25};b.glass=[{},{rainbow:1.5},2];
    assert.deepEqual({...b.box()},{w:10,h:8,r:4});
    const lens={};b.grind(lens);
    assert.equal(lens.settings.rainbow,1.5);
  }
});

test('Donate production adapter bundles all source anchors and compatibility APIs',async()=>{
  const {basename}=await import('node:path');
  const result=await build({entryPoints:['src/browser.js'],bundle:true,write:false,minify:true,
    format:'iife',globalName:'LiquidGlass',target:['chrome90','firefox103','safari15.4'],
    plugins:[{name:'nulla-donate',setup(b){
      b.onLoad({filter:/[\\/]src[\\/][^\\/]+\.js$/},({path})=>({
        contents:adapt(basename(path),readFileSync(path,'utf8').replaceAll('\r\n','\n'),{},true),
        loader:'js'
      }));
    }}]});
  const js=result.outputFiles[0].text;
  for(const token of ['.rim=','clear(){','data-glass-scroll','monoProfile','rainbow:0'])
    assert.ok(js.includes(token),'Missing '+token);
  assert.doesNotMatch(js,/location\.search|__changes|EventSource|prepareReturn|192\.168\./);
});
