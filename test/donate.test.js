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

test('Android centered playback matches Button.tick and survives small touch drift',async()=>{
  const result=await build({
    stdin:{contents:"export {Button} from './src/button.js'; export {Spring} from './src/spring.js'; export {motion} from './scripts/donate/motion.js'",resolveDir:process.cwd()},
    write:false,bundle:true,format:'iife',globalName:'api'
  });
  const jobs=[];
  const scope={navigator:{userAgent:'Android Chrome/131'},CSS:{supports:()=>true},
    document:{hidden:false},addEventListener(){},removeEventListener(){},
    clearTimeout(){},setTimeout(fn){jobs.push(fn)},requestAnimationFrame(){return 1}};
  runInNewContext(result.outputFiles[0].text,scope);
  const {Spring,Button,motion}=scope.api;
  const animate=(frames,options)=>({frames,options,currentTime:50,cancel(){this.cancelled=true}});
  const make=()=>({...motion,way:'live',press:new Spring(),x:new Spring(),y:new Spring(),
    el:{isConnected:true,offsetWidth:130,offsetHeight:44,dataset:{},animate},
    glow:{style:{},animate},pose(){},tick:Button.prototype.tick});
  const b=make(),ref=make(),touch={pointerType:'touch'};
  b.measureButton();
  while(jobs.length) jobs.shift()();
  b.press.to=ref.press.to=1;
  b.tick=()=>assert.fail('recomputed prepared press');
  b.runButton(touch,true);
  b.tick=ref.tick;
  const {face,light}=b.buttonMotion;
  for(let i=0;i<face.frames.length;i++){
    const more=ref.tick(i?1/60:0);
    const [x,y,sx,sy]=ref.push;
    assert.equal(face.frames[i].transform,`translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${sx.toFixed(4)},${sy.toFixed(4)})`);
    assert.equal(light.frames[i].opacity,ref.glow.style.opacity);
    assert.equal(more,i<face.frames.length-1);
  }
  assert.equal(face.options.duration,(face.frames.length-1)*1000/60);
  b.runButton(touch,false);
  assert.equal(b.buttonMotion.face,face);
  b.x.to=2;
  b.runButton(touch,false);
  assert.ok(face.cancelled && light.cancelled);
  assert.equal(b.x.to,2);
  assert.ok(b.press.x>0);
});
