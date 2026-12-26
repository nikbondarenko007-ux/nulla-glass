import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { basename } from 'node:path';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { adapt } from '../scripts/donate/compat.mjs';

test('Android tab warmup stretches only the double and removes it after two frames',()=>{
  const src=adapt('drop.js',readFileSync('src/drop.js','utf8').replaceAll('\r\n','\n'));
  const body=src.slice(src.indexOf('const flown ='),src.indexOf('class Room'));
  const frames=[], poses=[];
  const axis=()=>({jump(x){this.x=x}});
  class Double {
    m={x:axis(),ex:axis(),ey:axis()};
    up=axis();w=axis();
    lie(){} print(){} aim(){}
    draw(){poses.push([this.m.ex.x,this.m.ey.x]);}
    destroy(){this.dead=true;}
  }
  const stage={style:{},setAttribute(){},remove(){this.removed=true}};
  const rehearse=runInNewContext(body.replace('export function','function')+'\nrehearse',{
    pocket:true,calm:()=>false,document:{},make:()=>stage,requestAnimationFrame:f=>frames.push(f)
  });
  const drop={constructor:Double,o:{},way:'live',host:{isConnected:true,querySelectorAll:()=>[]},
    pane:{b:{r:16},constructor:class {destroy(){}}},w:{to:95},h:{to:32},m:{x:{to:50},y:{to:20}}};
  const before=JSON.stringify(drop);
  const ink={cloneNode:()=>({style:{}})};
  rehearse(drop,ink);rehearse(drop,ink);
  assert.equal(frames.length,1);
  frames.shift()();frames.shift()();frames.shift()();
  assert.equal(frames.length,0);
  assert.equal(stage.removed,true);
  assert.deepEqual(poses.map(p=>p.map(Math.sign)),[[1,-1],[-1,1]]);
  assert.equal(JSON.stringify(drop),before);
});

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
