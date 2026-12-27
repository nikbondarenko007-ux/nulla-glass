import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { basename } from 'node:path';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { adapt } from '../scripts/donate/compat.mjs';
import { tabOptics } from '../scripts/donate/tab-optics.js';
import { Edge } from '../src/edge.js';
import { spanOf } from '../src/paint.js';
import { placeTiles } from '../scripts/donate/tiles.js';
import { boxPath } from '../src/drop.js';

test('alternate optics are opt-in and scoped to the top-up tabs',()=>{
  const top={matches:selector=>selector==='#topup .nd-tabs'};
  for (const query of ['', '?ink=full', '?ink=other']) assert.equal(tabOptics(top,query),null);
  for (const mode of ['zoom','zoom-clear','zoom-flat','mono','prism']) {
    const query='?assets=1&ink='+mode;
    assert.equal(tabOptics({matches:()=>false},query),null);
    const optics=tabOptics(top,query);
    assert.equal(!!optics.zoomOnly,mode.startsWith('zoom'));
    assert.equal(!!optics.flatPane,['zoom-flat','mono','prism'].includes(mode));
    assert.equal(!!optics.single,mode==='mono');
    assert.equal(!!optics.clearLens,mode!=='zoom');
  }
});

test('translated clip paths preserve every command and fractional coordinate',()=>{
  const src=adapt('drop.js',readFileSync('src/drop.js','utf8').replaceAll('\r\n','\n'));
  const body=src.slice(src.indexOf('let lastOutline;'),src.indexOf('export function cut'));
  const path=runInNewContext(body.replace('export function','function')+'\nboxPath',{pocket:true});
  for(let i=0;i<160;i++){
    const shape={w:100+i/11,h:41+i/9,rx:14.005+i/40,ry:15.2+i/31};
    for(const shift of [0,60,-2.5,94.953125,259.046875]){
      const rect={...shape,x:15.115-shift,y:-6.222+shift};
      assert.equal(path(rect),boxPath(rect));
    }
  }
});

test('Android batch preserves every raw light and displacement pixel',async()=>{
  const result=await build({stdin:{contents:`
    export {boxBend,boxLight} from './src/paint.js';
    export {printMaps} from './scripts/donate/print-maps.js';`,resolveDir:process.cwd()},
    bundle:true,write:false,format:'iife',globalName:'api',plugins:[{name:'paint',setup(b){
      b.onLoad({filter:/[\\/]src[\\/]paint\.js$/},({path})=>({
        contents:adapt('paint.js',readFileSync(path,'utf8').replaceAll('\r\n','\n'))
      }));
    }}]});
  const document={createElement(){
    let bytes;
    const ctx={
      createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}},
      fillRect(){},
      getImageData(x,y,w,h){
        const img=this.createImageData(w,h);
        for(let j=0;j<img.data.length;j+=4) img.data.set([128,128,0,255],j);
        return img;
      },
      putImageData(img){bytes=Buffer.from(img.data)}
    };
    return {getContext:()=>ctx,toDataURL:()=>bytes};
  }};
  function load(android){
    const scope={document,navigator:{userAgent:android?'Android Chrome/131':'Chrome/131'},CSS:{supports:()=>true}};
    runInNewContext(result.outputFiles[0].text,scope);
    return scope.api;
  }
  const ref=load(false),phone=load(true);
  const offsets=[-.85,-.3,.3,.85].map(a=>a*1.4);
  const o={bezel:10.5,depth:4,gap:23.5,ior:1.5,profile:'round',most:13,near:true,
    scale:1,light:23,shine:.26,glow:.16,rim:1,shade:.27,back:.8,side:.2};
  for(const [w,h,r,dpr] of [[96,48,13.6,2.8125],[186,48,13.6,2.8125],[201,41,0,2],[86,43,21.5,3],[53,32,6,1.5]]){
    assert.deepEqual(phone.boxLight(w,h,r,o,dpr,true).url,ref.boxLight(w,h,r,o,dpr,true).url);
    const maps=phone.printMaps(w-.6,h-.6,r,o,offsets);
    const [mono]=phone.printMaps(w-.6,h-.6,r,o,[0]);
    const centre=ref.boxBend(w-.6,h-.6,r,o,1,2,true,0);
    assert.equal(mono.scale,centre.scale);
    assert.deepEqual(mono.parts[0].url,centre.parts[0].url);
    offsets.forEach((a,i)=>{
      const original=ref.boxBend(w-.6,h-.6,r,o,1,2,true,a);
      assert.equal(maps[i].scale,original.scale);
      assert.deepEqual(maps[i].parts[0].url,original.parts[0].url);
    });
  }
  assert.equal(phone.printMaps(500,80,16,o,offsets),null);
});

test('Android lens reattaches only the matching mask and closes the hole at rest',()=>{
  const src=adapt('lens.js',readFileSync('src/lens.js','utf8').replaceAll('\r\n','\n'));
  const body=src.slice(src.indexOf('  hole('),src.indexOf('  /** Fits the maps'));
  const document={createDocumentFragment:()=>({children:[]})};
  const node=(tag,attrs,parent)=>{
    const el={setAttribute(k,v){this[k]=v},remove(){this.connected=false}};
    parent.children.push(el);return el;
  };
  const scope={document,pocket:true,node,placeTiles,
    pictures:(map,name,frag)=>[[map,map.parts[0],node('feImage',{},frag)]]};
  const lens=runInNewContext('({'+body+'})',scope);
  Object.assign(lens,{pictures:[],pad:0,size(){},el:{append(...nodes){
    for(const n of nodes[0].children||nodes)n.connected=true;
  }}});
  const map={parts:[{x:0,y:0}],m:2,c:8}, box={x:1,y:3,w:100,h:30};
  const open=m=>lens.hole(m,100,30,box,.8);
  open(map);
  const first=lens.gap;
  lens.hole(null,0,0,null,0);
  assert.equal(lens.gap,null);
  assert.ok(first.nodes.every(n=>!n.connected));
  open(map);
  assert.equal(lens.gap,first);
  assert.ok(first.nodes.every(n=>n.connected));
  lens.hole(null,0,0,null,0);
  open({...map});
  assert.notEqual(lens.gap,first);
  assert.equal(lens.parked,null);
});

test('Android tiles retain original subpixel geometry across widths and colours',()=>{
  const list=[];
  let writes=0;
  for(const c of [13,13,15,15]) for(const x of [0,1,2,3]) for(const y of [0,1,2,3]){
    list.push([{c,m:2},{x,y},{setAttribute(key,v){this[key]=v;writes++}}]);
  }
  for(let i=0;i<60;i++){
    const w=110+10*Math.floor(i/8),h=48,x=-5.2+i*.163,y=4.1-i*.51,kx=.8+i*.01,ky=1.2-i*.004;
    placeTiles(list,w,h,x,y,kx,ky);
    for(const [m,p,el] of list){
      const [a,b]=spanOf(p.x,w,m.c,m.m),[u,v]=spanOf(p.y,h,m.c,m.m);
      assert.deepEqual([el.x,el.y,el.width,el.height],
        [x+a*kx,y+u*ky,b*kx,v*ky].map(n=>n.toFixed(3)));
    }
    const before=writes;
    placeTiles(list,w,h,x,y,kx,ky);
    assert.equal(writes,before);
  }
});

test('return rehearsal is opt-in, requires full cover and restores springs before paint',()=>{
  const src=readFileSync('scripts/donate/launch.js','utf8').replace('export function','function');
  const store={inert:true,style:{removeProperty(k){delete this[k]}}};
  const body={},cover={isConnected:true,parentElement:body,classList:{contains:()=>true},
    getBoundingClientRect:()=>({left:0,top:0,right:384,bottom:751})};
  let frame,changed,opacity='0.9';
  const scope={document:{body,getElementById:()=>cover},URLSearchParams,location:{search:''},
    innerWidth:384,innerHeight:751,requestAnimationFrame:f=>{frame=f},cancelAnimationFrame(){},
    MutationObserver:class {constructor(f){changed=f}observe(){}disconnect(){}},
    getComputedStyle:e=>e===cover?{opacity,visibility:'visible',backgroundColor:'rgb(17, 17, 17)'}:{visibility:'hidden'}};
  const prepare=runInNewContext(src+'\nprepareReturn',scope);
  const axis=x=>({x,to:x,v:0,jump(n){this.x=this.to=n}});
  const drop={placed:true,pane:{b:{}},w:axis(95),up:axis(0),m:{ex:axis(0),ey:axis(0)},draw(){}};
  const tabs={el:{matches:()=>true,closest:()=>store,isConnected:true},drop,way:'live',on:0,live(){},settle(){}};
  const before=JSON.stringify(drop);
  prepare(tabs);assert.equal(frame,undefined);
  scope.location.search='?warm=1';
  prepare(tabs);frame();assert.equal(store.style.visibility,undefined);
  opacity='1';
  prepare(tabs);frame();assert.equal(drop.up.x,.92);
  cover.isConnected=false;changed();
  assert.equal(store.style.visibility,undefined);
  assert.equal(JSON.stringify(drop),before);
});

test('Donate reuses edge buffers with identical SVG paths across width changes',async()=>{
  const src=readFileSync('src/edge.js','utf8').replaceAll('\r\n','\n');
  const result=await build({stdin:{contents:adapt('edge.js',src),resolveDir:process.cwd()+'/src'},
    bundle:true,write:false,format:'iife',globalName:'api'});
  const scope={};
  runInNewContext(result.outputFiles[0].text,scope);
  const line=()=>({getAttribute(){return this.d},setAttribute(k,v){this[k]=v}});
  const make=C=>Object.assign(Object.create(C.prototype),{fit(){},X:[],Y:[],N:[],M:[],
    hair:line(),thin:line(),at:.75,skin:{style:{}},strokes:[line()],hues:Array.from({length:4},line)});
  const ref=make(Edge), actual=make(scope.api.Edge), buffers=new Set();
  for(let i=0;i<60;i++){
    const f=(1-Math.cos(i*Math.PI/30))/2;
    const draw=e=>{
      e.draw({b:{w:340,h:41,r:20}},{x:3+94*f,y:-4,w:110+70*f,h:49,rx:24,ry:24},
        {W:126,H:48,R:24,z:1,pull:d=>d*.1},1,.92,i%8?1.1:0);
      return [e.skin.style.clipPath,...[e.hair,e.thin,...e.strokes,...e.hues].map(l=>l.d)];
    };
    assert.deepEqual(draw(actual),draw(ref));
    buffers.add(actual.points);
  }
  assert.ok(buffers.size<5);
  let calls=0,originalCalls=0;
  for(let i=0;i<240;i++){
    const x=(i%80)*5-40, y=Math.sin(i/12)*30-12;
    const shape={x,y,w:50+Math.abs(Math.sin(i/16))*150,h:32+i%31,rx:18,ry:15};
    const draw=e=>{
      const pull=d=>{
        if(e===ref) originalCalls++; else calls++;
        return d<0?0:Math.sin(d/8);
      };
      e.at=i%3*.75;
      e.draw({b:{w:340+i%2,h:41,r:i%2?20:12}},shape,
        {W:126,H:48,R:24,z:1,pull,zeroOutside:true},1+i%4/8,.92,i%8?1.1:0);
      return [e.skin.style.clipPath,...[e.hair,e.thin,...e.strokes,...e.hues].map(l=>l.d)];
    };
    assert.deepEqual(draw(actual),draw(ref));
  }
  assert.ok(calls<originalCalls);
});

test('local phone profile reports only after four completed tab switches',()=>{
  let down,now=0,panel;
  const frames=[];
  const element=()=>({style:{},children:[],append(...items){this.children.push(...items)}});
  const scope={
    addEventListener(type,fn){assert.equal(type,'pointerdown');down=fn},
    removeEventListener(){down=null},
    document:{createElement:element,body:{append(el){panel=el;el.showModal=()=>{el.open=true}}}},
    requestAnimationFrame:fn=>frames.push(fn),performance:{now:()=>now}
  };
  runInNewContext(readFileSync('scripts/donate/phone.js','utf8'),scope);
  for(let i=0;i<4;i++){
    let selected=false;
    const bar={isConnected:true,querySelector:()=>({textContent:'Stars'})};
    const item={textContent:'Steam',hasAttribute:()=>selected,closest:()=>bar};
    down({isPrimary:true,target:{closest:()=>item}});
    selected=true;
    for(let n=0;n<(i===1?89:90);n++){now+=i===1 && n===1?20:10;frames.shift()()}
    if(i<3) assert.equal(panel,undefined);
  }
  assert.ok(panel.open);
  assert.match(panel.children[2].textContent,/Stars → Steam +10 \/ 10 мс/);
  assert.match(panel.children[2].textContent,/0\/89$/);
  assert.match(panel.children[3].textContent,/1\/88$/);
  assert.equal(down,null);
  assert.equal(frames.length,0);
});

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
  const location={search:'?demo=1'};
  const rehearse=runInNewContext(body.replace('export function','function')+'\nrehearse',{
    location,URLSearchParams,
    pocket:true,calm:()=>false,document:{},make:()=>stage,requestAnimationFrame:f=>frames.push(f)
  });
  const drop={constructor:Double,o:{},way:'live',host:{isConnected:true,querySelectorAll:()=>[]},
    pane:{b:{r:16},constructor:class {destroy(){}}},w:{to:95},h:{to:32},m:{x:{to:50},y:{to:20}}};
  const before=JSON.stringify(drop);
  const ink={cloneNode:()=>({style:{}})};
  rehearse(drop,ink);
  assert.equal(frames.length,0);
  location.search='?demo=1&warm=1';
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
