// Local comparison only. No storefront server, customer data, or external requests.
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {join} from 'node:path';

const pw=createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE||'playwright-core');
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const ref=process.env.DONATE_DIST||'_lab/ref385/assets/vendor/liquid-glass/dist';
const check=process.argv.includes('--reference');
const main='liquid-glass.min.js',warm='liquid-glass-warm.js';
if(check){
  for(const [file,digest] of [[main,'df1d6c8339e2ccf7138de1b0d936359291a4021205b1afb97483edd7e49a6d60'],
                             [warm,'b9a2901ce2055493ac32e5e096a5f23c960f1e50562186b659cf1cc8eb48b604']]){
    assert.ok(existsSync(join(ref,file)),'Set DONATE_DIST to the raw 385ae30 vendor dist');
    assert.equal(hash(readFileSync(join(ref,file))),digest,file);
  }
}
const files=new Map([['/build/'+main,'dist/liquid-glass.donate.min.js'],['/build/'+warm,'dist/'+warm],
  ['/source/'+warm,'dist/'+warm],['/generic/'+main,'dist/'+main]]);
if(check)for(const f of [main,warm])files.set('/reference/'+f,join(ref,f));
const server=createServer((req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname;
  if(path==='/'){
    res.setHeader('Content-Type','text/html;charset=utf-8');
    return res.end('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+css+'</style><body>');
  }
  const file=files.get(path)||(/^\/src\/[a-z-]+\.js$/.test(path)&&path.slice(1));
  if(!file||!existsSync(file)){res.writeHead(404);return res.end()}
  res.setHeader('Content-Type','text/javascript');
  res.end(readFileSync(file));
});
const css=`
*{box-sizing:border-box}body{margin:0;background:#101010;color:white;font:14px Arial}
button{font:inherit;border:none;color:inherit;padding:0;background:none}
.nd-home{display:flex;gap:8px;flex-wrap:wrap}
.nd-poster{position:relative;isolation:isolate;display:flex;align-items:end;width:153px;height:153px;overflow:hidden;border-radius:20px;padding:6px}
.nd-poster-cover{position:absolute;inset:0;z-index:-1;width:100%;height:100%;object-fit:cover}
.nd-poster-caption{display:flex;width:100%;padding:8px 12px;line-height:20px;border-radius:14px;background:#0006;--glass-blur:8;--glass-tint:#0006;--glass-bezel:7}
.offer-tabs,.category-strip{width:350px;overflow-x:auto;scrollbar-width:none;padding:12px 8px}
.nd-tab-track,.nd-tabs{display:flex;gap:5px;width:max-content;--glass-pill:#4482c1;--glass-accent:#f1faff;--glass-tint:transparent;--glass-blur:0;--glass-shine:0;--glass-shade:0}
.nd-tab-track button,.nd-tabs button{flex:none;width:95px;height:35px;border-radius:8px}
.nd-tab-track button:nth-child(2){width:113px}
.nd-tabs{background:#181818;padding:3px;border-radius:12px;--glass-pill:#272727}
.nd-card-save{width:35px;height:35px;border-radius:10px;--glass-tint:#181818;background:#181818}
.nd-glass-menu{width:44px;height:44px;position:relative;border-radius:12px;--glass-blur:8}
.nd-glass-menu>button{width:44px;height:44px}.lg-list{position:absolute;top:45px;width:145px}
`;
const android='Mozilla/5.0 (Linux; Android 16; SM-A536B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0 Mobile Safari/537.36';
const engines=process.argv.slice(2).filter(x=>!x.startsWith('--'));
const versions=check?['reference','source','build']:['source','build'];
async function pageFor(browser,mode,version,monoReference=false){
  const mobile=mode!=='desktop';
  const context=await browser.newContext(mode==='webkit'?{...pw.devices['iPhone 13']}:
    mobile?{viewport:{width:384,height:800},isMobile:true,hasTouch:true,deviceScaleFactor:2.8125,userAgent:android}:
      {viewport:{width:1200,height:800},...(monoReference?{userAgent:android}:{})});
  const p=await context.newPage();
  const errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,240))});
  p.setDefaultTimeout(14000);
  const url='http://127.0.0.1:'+server.address().port;
  await p.goto(url);
  await p.evaluate(()=>{
    window.log={requests:[],results:[],end:0};
    if(window.Worker)window.Worker=class extends Worker{
      constructor(url){super(url);this.addEventListener('message',e=>log.results.push(e.data))}
      postMessage(msg){log.requests.push(msg);super.postMessage(msg)}
      terminate(){log.end++;super.terminate()}
    };
  });
  if(version==='source')await p.evaluate(async()=>{
    window.LiquidGlass=await import('/src/donate.js');
    LiquidGlass.config.warmWorker='/source/liquid-glass-warm.js';
  });
  else await p.addScriptTag({url:url+'/'+version+'/'+main+'?v=385'});
  if(mode==='copy')await p.evaluate(()=>LiquidGlass.config.engine='copy');
  return {p,close:async()=>{await context.close();assert.deepEqual(errors,[])}};
}

async function posters(p,mode){
  await p.evaluate(async()=>{
    window.sheets=new Set();
    window.dimensions=new WeakMap();
    const proto=WebGL2RenderingContext.prototype;
    const image=proto.texImage2D;
    proto.texImage2D=function(...args){
      if(args[0]===this.TEXTURE_2D&&args[1]===0){
        const texture=this.getParameter(this.TEXTURE_BINDING_2D);
        if(texture)dimensions.set(texture,args.length>=9?[args[3],args[4]]:[args[5].width,args[5].height]);
      }
      return image.apply(this,args);
    };
    const rail=document.createElement('div');
    rail.className='nd-home';
    document.body.append(rail);
    const c=document.createElement('canvas');c.width=240;c.height=210;
    const ctx=c.getContext('2d');
    window.cards=[];
    for(let i=0;i<3;i++){
      const card=document.createElement('button');card.className='nd-poster';
      card.innerHTML='<img class="nd-poster-cover"><span class="nd-poster-caption">Poster '+i+'</span>';
      const img=card.firstElementChild;
      for(let x=0;x<c.width;x++){
        ctx.fillStyle='rgb('+[(x*7)%255,(i+1)*60,255-x]+')';
        ctx.fillRect(x,0,1,c.height);
      }
      img.src=c.toDataURL();await img.decode();
      rail.append(card);cards.push(card);
    }
    window.mountCards=()=>cards.map(card=>LiquidGlass.glass(card.lastElementChild,{source:card.firstElementChild}));
    window.owners=mountCards();
    window.ready=()=>owners.every(o=>o.bed?.sheet?.ready&&o.bed.have&&o.bed.was&&o.bed.in===1);
  });
  const ready=()=>p.waitForFunction(()=>window.ready());
  await ready();
  const pixels=()=>p.evaluate(()=>owners.map(o=>{
    const b=o.bed,s=b.sheet,g=s.gl;
    sheets.add(s);
    b.was='';b.look();
    const w=g.drawingBufferWidth,h=g.drawingBufferHeight,bytes=new Uint8Array(w*h*4);
    g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,bytes);
    if(!bytes.some(Boolean))throw Error('Empty poster');
    let str='';
    for(let i=0;i<bytes.length;i+=8192)str+=String.fromCharCode(...bytes.subarray(i,i+8192));
    return [w,h,btoa(str)];
  }));
  const raster=async()=> (await pixels()).map(([w,h,s])=>[w,h,hash(Buffer.from(s,'base64'))]);
  const first=await raster();
  const screen=async()=>{await p.waitForTimeout(520);return hash(await p.locator('.nd-home').screenshot())};
  const visible=[await screen()];
  const leave=async()=>{
    await p.evaluate(()=>{for(const card of cards)LiquidGlass.glass.remove(card.lastElementChild)});
    await p.waitForFunction(()=>[...sheets].every(s=>!s.el.bed&&!s.el.isConnected));
  };
  const enter=async()=>{
    await p.evaluate(()=>{window.owners=mountCards()});
    await ready();
  };
  if(mode!=='android'){
    await leave();await enter();
    assert.deepEqual(await raster(),first);
    return {first,visible};
  }
  const clear=()=>p.evaluate(()=>[...sheets].some(s=>{
    const {gl,canvas,tex}=s;
    return !s.el.bed&&!s.el.isConnected&&!gl.isContextLost()&&!tex.L?.holds&&
      [canvas.width,canvas.height,gl.drawingBufferWidth,gl.drawingBufferHeight,...dimensions.get(tex.A.id),...dimensions.get(tex.N.id)].every(n=>n===1);
  }));
  for(let i=0;i<5;i++){
    await leave();
    assert.equal(await clear(),true,'cleared third WebGL context');
    await enter();
    assert.deepEqual(await raster(),first,'round trip '+i);
    assert.equal(await p.evaluate(()=>sheets.size),3);
  }
  visible.push(await screen());
  await p.evaluate(()=>{
    const s=owners[0].bed.sheet;
    window.lose=s.gl.getExtension('WEBGL_lose_context');
    s.canvas.addEventListener('webglcontextlost',()=>window.lost=true,{once:true});
    s.canvas.addEventListener('webglcontextrestored',()=>window.restored=true,{once:true});
    lose.loseContext();
  });
  await p.waitForFunction(()=>window.lost);
  await p.evaluate(()=>lose.restoreContext());
  await p.waitForFunction(()=>window.restored&&window.ready());
  assert.deepEqual(await raster(),first,'restored pixels');
  visible.push(await screen());assert.equal(new Set(visible).size,1,'visible rail: return and restore');
  for(const event of ['pagehide','hidden']){
    await leave();
    await p.evaluate(type=>{
      if(type==='pagehide')dispatchEvent(new PageTransitionEvent('pagehide'));
      else {
        Object.defineProperty(document,'hidden',{value:true,configurable:true});
        document.dispatchEvent(new Event('visibilitychange'));
      }
    },event);
    await p.waitForFunction(()=>[...sheets].filter(s=>s.gl.isContextLost()).length===1);
    if(event==='pagehide'){
      await p.evaluate(()=>{sheets.clear();dispatchEvent(new PageTransitionEvent('pageshow'))});
      await enter();assert.deepEqual(await raster(),first);
    }
  }
  return {first,visible};
}

await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
try{
  for(const mode of engines.length?engines:['android','desktop','webkit','copy']){
    const browser=mode==='webkit'?await pw.webkit.launch():await pw.chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--disable-gpu-rasterization','--disable-gpu-compositing']});
    try{
      const cases={tabs,effects,warmer};
      if(mode==='desktop'||mode==='android')cases.burger=burger;
      if(mode==='android'||mode==='webkit')cases.posters=posters;
      if(mode==='android'){
        cases.firstLayout=firstLayout;
        cases.limits=limits;
        if(check)cases.manager=manager;
      }
      for(const [name,test] of Object.entries(cases)){
        if(process.env.ONLY&&!process.env.ONLY.split(',').includes(name))continue;
        let expected;
        for(const version of versions){
          if(test===firstLayout&&version==='reference')continue;
          // Desktop tabs now target the mobile Mono rendering at desktop dimensions.
          const run=await pageFor(browser,mode,version,test===tabs && mode==='desktop' && version==='reference');
          try{
            const result=await test(run.p,mode,version);
            expected??=result;
            assert.deepEqual(result,expected,mode+' '+name+' '+version);
            console.log(mode,browser.version(),name,version,hash(JSON.stringify(result)).slice(0,12),'PASS');
          }finally{await run.close()}
        }
      }
    }finally{await browser.close()}
  }
}finally{server.close()}

// Android Mono must be ready after the first measured layout, even if the
// ordinary 160 ms fallback has not fired. Do not simulate a preparatory tap.
async function firstLayout(p){
  const result=await p.evaluate(async()=>{
    await document.fonts.ready;
    const {glass,applyPreset}=LiquidGlass;
    const timer=window.setTimeout;
    window.setTimeout=(fn,ms,...args)=>timer(fn,ms===160?60000:ms,...args);
    const make=name=>{
      const box=document.createElement('div');
      box.innerHTML='<div><button aria-selected="true">One</button><button>Two</button></div>';
      if(name==='strip')box.dataset.glassScroll='';
      document.body.append(box);
      return applyPreset(box.firstChild,name);
    };
    const controls=[make('tabs'),make('strip')];
    const removed=make('tabs');
    removed.destroy();
    for(let i=0;i<4;i++)await new Promise(requestAnimationFrame);
    window.setTimeout=timer;
    return [removed.controller.dead&&!removed.controller.ink,...controls.map(handle=>{
      const c=handle.controller,ink=c.ink;
      const ready=!!ink&&!c.stale&&!!c.drop.now?.print&&!c.p&&!c.drop.up.x;
      const send=type=>c.items[0].el.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerType:'mouse',pointerId:1}));
      send('pointerdown');
      const used=c.p?.on&&c.ink===ink;
      send('pointercancel');
      handle.destroy();
      return ready&&used&&!c.p;
    })];
  });
  assert.deepEqual(result,[true,true,true]);
  return result;
}

async function tabs(p,mode,version){
  const initial=await p.evaluate(()=>{
    const {glass}=LiquidGlass;
    window.makeTabs=(role,cls)=>{
      const box=document.createElement('div');
      if(role==='topup')box.id=role;
      else {box.className=role;box.dataset.glassScroll=''}
      box.innerHTML='<div class="'+cls+'" role="tablist">'+['One','Two','Three','Four','Five'].map((name,i)=>
        '<button role="tab" aria-selected="'+!i+'">'+name+'</button>').join('')+'</div>';
      document.body.append(box);
      return glass(box.firstElementChild,{type:'tabs'});
    };
    window.t=makeTabs('offer-tabs','nd-tab-track');
    window.topTabs=makeTabs('topup','nd-tabs');
    window.send=(ctrl,type,x=37,y=28,id=12)=>{
      const el=ctrl.items[0].el,box=el.getBoundingClientRect();
      return el.dispatchEvent(new PointerEvent(type,{pointerType:'touch',pointerId:id,bubbles:true,cancelable:true,
        clientX:box.left+x,clientY:box.top+y}));
    };
    // No timer, worker or prior activation before the first touch.
    send(t,'pointerdown');
    const cold=[!!t.p?.on,t.drop.up.to,t.give.up.to];
    send(t,'pointercancel');
    return {cold,optics:t.drop.optics,home:topTabs.drop.optics,way:t.way};
  });
  assert.deepEqual(initial.cold,[true,1,1]);
  if(mode==='android'||mode==='desktop'){
    assert.deepEqual(initial.optics,{single:true,clearLens:true,flatPane:true});
    assert.equal(initial.home.flow,23);
  }else assert.ok(!initial.optics&&!initial.home);
  await p.waitForFunction(()=>!t.p&&t.el.dataset.lgLive===undefined&&!!t.drop.now?.print);
  const snap=async()=>{
    await p.waitForTimeout(650);
    // Desktop rehearses a lens in a translucent staging layer after 500 ms idle.
    await p.waitForFunction(()=>!document.querySelector('.lg-stage'));
    const data=await p.screenshot({clip:{x:0,y:0,width:345,height:103}});
    return hash(data);
  };
  const rest=await snap();
  const gesture=await p.evaluate(()=>{
    const ordinary=makeTabs('category-strip','nd-tab-track');
    send(ordinary,'pointerdown',30,16,13);
    const deferred=!!ordinary.p.timer&&!ordinary.p.on;
    send(t,'pointerdown');
    t.drop.tick(.016);t.give.tick(.016);
    send(t,'pointercancel');
    const independent=!!ordinary.p;
    send(ordinary,'pointercancel',30,16,13);
    LiquidGlass.glass.remove(ordinary.el);
    ordinary.el.parentElement.remove();
    const clean=()=>!t.drop.busy&&!t.drop.up.x&&!t.drop.up.to&&!t.give.up.x&&!t.give.hand&&
      t.items.every(it=>!it.el.style.clipPath);
    const cancel=clean();
    send(t,'pointerdown');send(t,'pointermove',50);send(t,'pointerup',50);
    const pan=!t.p&&clean()&&t.on===0;
    t.items[0].el.setAttribute('aria-disabled','true');
    send(t,'pointerdown');const blocked=!t.p;
    t.items[0].el.removeAttribute('aria-disabled');
    for(let i=0;i<6;i++){send(t,'pointerdown');send(t,'pointercancel')}
    return [deferred,independent,cancel,pan,blocked,clean()];
  });
  assert.deepEqual(gesture,Array(6).fill(true));
  await p.waitForFunction(()=>t.el.dataset.lgLive===undefined);
  await p.evaluate(()=>send(t,'pointerdown'));
  await p.waitForFunction(()=>t.drop.up.x>.999&&t.drop.busy===false);
  const held=await snap();
  const info=await p.evaluate(()=>{
    const d=t.drop;
    const sample={bends:d.now.print.bends.length,lens:!!d.now.lens,veil:d.veil.style.display,
      ink:getComputedStyle(d.rest).backgroundColor,scale:getComputedStyle(t.el).scale};
    send(t,'pointerup');t.items[0].el.click();
    return sample;
  });
  if(mode==='android'||mode==='desktop'){
    assert.equal(info.bends,1);assert.equal(info.lens,false);assert.equal(info.veil,'none');
    assert.equal(info.ink,'rgb(68, 130, 193)');
  }
  await p.waitForFunction(()=>!t.drop.busy&&t.drop.up.x===0&&!t.give.up.x);
  const trace=await p.evaluate(()=>[t,topTabs].map(ctrl=>{
    const d=ctrl.drop,to=ctrl.items[1],path=[];
    ctrl.landing=0;d.aim(to,ctrl.roundness(to));d.lift(true);
    for(let i=0;i<144;i++){
      if(i===72)d.lift(false);
      d.tick(1/120);
      path.push([d.m.x.x,d.m.x.v,d.m.y.x,d.m.y.v,d.m.ex.x,d.m.ey.x,d.w.x,d.w.v,d.h.x,d.h.v,d.up.x,d.up.v,d.rush,d.gleam,d.el.style.transform]);
    }
    return path;
  }));
  // The old Chromium copy fallback used four rays. Compare the remaining
  // appearance and motion unchanged and require one ray in both new builds.
  assert.equal(info.bends,version==='reference'&&mode==='copy'?4:1);
  delete info.bends;
  return {initial,rest,held,info,path:hash(JSON.stringify(trace))};
}

async function burger(p,mode,version){
  const result=await p.evaluate(async()=>{
    const el=document.createElement('div');
    el.className='nd-glass-menu';
    el.innerHTML='<button>Open</button><div style="width:232px;height:188px;border-radius:18px"><button>One</button></div>';
    document.body.append(el);
    const idle=new Map();
    let id=0;
    window.requestIdleCallback=fn=>{idle.set(++id,fn);return id};
    window.cancelIdleCallback=i=>idle.delete(i);
    const m=LiquidGlass.glass(el,{type:'menu'});
    const flush=()=>{for(const [i,fn] of idle){idle.delete(i);fn({timeRemaining:()=>50})}};
    flush();
    let encodes=0;
    const encode=HTMLCanvasElement.prototype.toDataURL;
    HTMLCanvasElement.prototype.toDataURL=function(){encodes++;return encode.call(this)};
    const frames=[];
    const frame=()=>frames.push([m.p.x,m.p.v,m.drawn,m.key.style.cssText,m.list.style.cssText,m.lens.el.outerHTML]);
    m.open();frame();
    for(let i=0;i<3;i++){m.tick(1/60);frame()}
    const first=encodes;
    for(let i=0;i<84;i++){
      if(i===16||i===32)m.close();
      if(i===19)m.open();
      m.tick(1/60);frame();
    }
    m.list.style.width='187px';m.open();m.tick(1/120);frame();
    LiquidGlass.glass.remove(el);
    return {frames,first};
  });
  if(version!=='reference')assert.equal(result.first,0);
  return hash(JSON.stringify(result.frames));
}

async function effects(p){
  return p.evaluate(async()=>{
    const {glass}=LiquidGlass;
    const root=document.createElement('div');
    root.innerHTML='<button class="nd-card-save" data-glass="button" data-nd-skin>+</button><div class="nd-glass-menu"><button>☰</button><div><button>Entry</button></div></div>';
    document.body.append(root);
    const card=root.firstElementChild;
    await new Promise(r=>setTimeout(r,25));
    if(glass.get(card))throw Error('managed button auto-mounted');
    const b=glass(card);
    b.down({button:0,pointerId:22,clientX:18,clientY:18,pointerType:'touch'});
    const snap=[b.layoutW,b.layoutH,b.full,b.tint.style.background];
    b.lift({pointerId:22});glass.remove(card);
    const menu=glass(root.lastElementChild,{type:'menu'});
    let probes=0;
    const hit=document.elementsFromPoint.bind(document);
    document.elementsFromPoint=(...a)=>{probes++;return hit(...a)};
    menu.open();
    if(probes!==0||menu.o.blur!==8)throw Error('redundant burger probes');
    menu.el.classList.remove('nd-glass-menu');menu.peep();
    if(!probes)throw Error('unsafe global peep suppression');
    menu.close();glass.remove(menu.el);
    return snap;
  });
}

async function warmer(p,mode,version){
  await p.evaluate(()=>{
    window.track=(offer=true,kind='drop')=>{
      const box=document.createElement('div');
      box.className=offer?'offer-tabs':'category-strip';
      box.dataset.glassScroll='';
      box.innerHTML='<div class="nd-tab-track">'+['A','B','C','D','E'].map((name,i)=>
        '<button aria-selected="'+!i+'">'+name+'</button>').join('')+'</div>';
      document.body.append(box);
      return LiquidGlass.glass(box.firstElementChild,{type:'tabs',drop:{kind}});
    };
    window.ctrl=track();
  });
  if(mode!=='android'&&mode!=='copy'){
    await p.waitForTimeout(950);
    assert.equal(await p.evaluate(()=>log.requests.length),0);
    return true;
  }
  const rasters=[];
  for(const kind of ['offer','category','loupe']){
    if(kind!=='offer')await p.evaluate(kind=>{
      LiquidGlass.glass.remove(ctrl.el);ctrl.el.parentElement.remove();
      log.requests=[];log.results=[];log.end=0;
      window.ctrl=track(false,kind==='loupe'?'loupe':'drop');
    },kind);
    await p.waitForFunction(()=>ctrl.drop.pendingShapes?.length===0);
    const data=await p.evaluate(fixedCount=>{
      const methods=log.requests.flatMap(r=>r.requests.map(([name])=>name));
      const maps=log.results.flatMap(r=>r.entries||[]).sort(([a],[b])=>a.localeCompare(b));
      const errors=log.results.filter(r=>r.error).map(r=>r.error);
      return {methods:[...new Set(methods)].sort(),maps,errors,ended:log.end,shapes:ctrl.drop.shapes.size,
        fixed:log.requests.every(r=>r.cached.length<=80+fixedCount),active:!!ctrl.drop.now};
    },version==='reference'?26:28);
    assert.deepEqual(data.errors,[]);
    assert.ok(data.shapes>1&&data.ended&&data.fixed&&data.active);
    if(kind==='offer'&&mode==='android')assert.deepEqual(data.methods,['light','printMono']);
    else assert.ok(!data.methods.includes('printMono'));
    if(kind==='category'){
      assert.ok(data.methods.includes('bend'));
      // Only the legacy Android rail requested extra chromatic turn maps.
      const legacy=mode==='android'&&version==='reference';
      assert.equal(data.methods.includes('turn'),legacy);
      if(legacy){
        data.methods=data.methods.filter(name=>name!=='turn');
        data.maps=data.maps.filter(([key])=>!key.startsWith('turn,'));
      }
    }
    if(kind==='loupe'&&mode==='android')assert.ok(data.methods.includes('loupe'));
    rasters.push([kind,data.methods,data.maps.length,hash(JSON.stringify(data.maps))]);
  }
  // Hang the reply. A real press must take the synchronous path immediately.
  await p.evaluate(()=>{
    LiquidGlass.glass.remove(ctrl.el);ctrl.el.parentElement.remove();
    window.endCount=0;window.postCount=0;
    window.Worker=class{postMessage(){window.postCount++}terminate(){window.endCount++}};
    window.ctrl=track();
    ctrl.items[0].el.style.width='133px';
  });
  await p.waitForFunction(()=>postCount>0);
  const result=await p.evaluate(()=>{
    const item=ctrl.items[0].el;
    item.dispatchEvent(new PointerEvent('pointerdown',{pointerId:9,pointerType:'touch',bubbles:true,clientX:18,clientY:23}));
    const now=!!ctrl.p?.on&&ctrl.drop.up.to===1;
    item.dispatchEvent(new PointerEvent('pointercancel',{pointerId:9,pointerType:'touch',bubbles:true}));
    LiquidGlass.glass.remove(ctrl.el);
    return [now,endCount,ctrl.dead,ctrl.drop.pendingShapes];
  });
  assert.deepEqual(result,[true,1,true,null]);
  await p.evaluate(()=>{
    window.Worker=undefined;
    window.ctrl=track();
  });
  await p.waitForFunction(()=>!ctrl.drop.pendingShapes?.length);
  assert.ok(await p.evaluate(()=>ctrl.drop.shapes.size>1));
  console.log(mode,version,'worker entries',rasters.map(([kind,,count])=>kind+'='+count).join(' '));
  return rasters;
}

async function limits(p){
  await p.evaluate(async()=>{
    const rail=document.createElement('div');rail.className='nd-home';document.body.append(rail);
    const c=document.createElement('canvas');c.width=c.height=120;
    c.getContext('2d').fillRect(0,0,120,120);
    const url=c.toDataURL();
    const key=document.createElement('div');
    key.className='nd-tools';
    key.innerHTML='<div class="nd-glass-menu lg-menu"><button class="lg-key"></button></div>';
    rail.append(key);window.trigger=key.querySelector('button');
    window.mount=async n=>{
      window.panels=[];
      for(let i=0;i<n;i++){
        const card=document.createElement('button');
        card.className='nd-poster';
        card.innerHTML='<img class="nd-poster-cover"><span class="nd-poster-caption">Text</span>';
        rail.append(card);card.firstChild.src=url;await card.firstChild.decode();
        panels.push(LiquidGlass.glass(card.lastChild,{source:card.firstChild}));
      }
    };
    await mount(4);
    window.rail=rail;
  });
  await p.waitForFunction(()=>panels.every(o=>o.bed?.was&&o.bed.in===1));
  const wake=await p.evaluate(async()=>{
    // Count scheduling synchronously between animation frames, clear of CSS motion.
    const tick=()=>new Promise(r=>requestAnimationFrame(r));
    await tick();await tick();
    const original=window.requestAnimationFrame;
    const attempt=propertyName=>{
      let asked=0;
      window.requestAnimationFrame=fn=>{asked++;return original.call(window,fn)};
      try{trigger.dispatchEvent(new TransitionEvent('transitionrun',{propertyName,bubbles:true}))}
      finally{window.requestAnimationFrame=original}
      return asked;
    };
    return [attempt('opacity'),attempt('filter'),attempt('transform')];
  });
  assert.deepEqual(wake,[0,0,1]);
  const cap=await p.evaluate(async()=>{
    const original=panels.slice(),first=original.map(o=>o.bed.sheet);
    const fifth=original[0].el.parentNode.cloneNode(true);
    fifth.innerHTML='<img class="nd-poster-cover"><span class="nd-poster-caption">Five</span>';
    rail.append(fifth);fifth.firstChild.src=original[0].bed.source.src;
    await fifth.firstChild.decode();
    const extra=LiquidGlass.glass(fifth.lastChild,{source:fifth.firstChild});
    await new Promise(r=>setTimeout(r,350));
    const count=[...original,extra].filter(o=>o.bed?.sheet).length;
    LiquidGlass.glass.remove(extra.el);
    fifth.remove();
    // Outside the opt-in scope the two-slot default must be preserved.
    rail.className='';
    original.forEach(o=>LiquidGlass.glass.remove(o.el));
    await new Promise(r=>setTimeout(r,180));
    return [count,new Set(first).size,first.filter(s=>s.gl.isContextLost()).length];
  });
  assert.deepEqual(cap,[4,4,2]);
  return {cap,wake};
}

async function manager(p){
  // Exercise the actual independent card owner in an isolated DOM, with no store backend.
  const adapter=readFileSync(join(ref,'../../../redesign/glass.js'));
  assert.equal(hash(adapter),'9c64a7d93b45605cc82bcf2c480176d2f54a108af6682c52e492c61236ec7d28');
  await p.addScriptTag({content:adapter.toString()});
  await p.evaluate(()=>{
    document.documentElement.dataset.ndRoute='offers';
    document.body.innerHTML='<main class="store" data-nd-route="offers">'+
      '<div class="nd-offer-card"><div class="nd-card-actions"><button class="nd-card-save">+</button></div></div>'.repeat(4)+'</main>';
    window.controls=Array.from(document.querySelectorAll('.nd-card-save'));
  });
  await p.waitForFunction(()=>controls.every(el=>el.hasAttribute('data-nd-skin')&&el.querySelector('.lg-pane')));
  const before=await p.evaluate(()=>controls.map(el=>!!LiquidGlass.glass.get(el)));
  assert.deepEqual(before,[true,false,false,false]);
  await p.locator('.nd-card-save').nth(2).tap();
  const after=await p.evaluate(()=>{
    const state=controls.map(el=>[!!LiquidGlass.glass.get(el),el.querySelectorAll('.lg-pane').length]);
    controls[2].remove();
    return state;
  });
  assert.deepEqual(after,[[true,1],[false,1],[true,1],[false,1]]);
  await p.waitForFunction(()=>LiquidGlass.glass.get(controls[2])===null);
  return {before,after};
}
