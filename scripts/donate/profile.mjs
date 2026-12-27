import { createRequire } from 'node:module';
const pw = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const browser = await pw.chromium.launch({channel:'chrome'});
try {
  const mobile={viewport:{width:384,height:751},deviceScaleFactor:2.8125,isMobile:true,hasTouch:true,
    userAgent:'Mozilla/5.0 (Linux; Android 14; wv) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36'};
  const context = await browser.newContext(mobile);
  const p=await context.newPage();
  const c = await p.context().newCDPSession(p);
  const system=await browser.newBrowserCDPSession();
  console.log(browser.version(),(await system.send('SystemInfo.getInfo')).gpu.auxAttributes.glRenderer);
  const events = [];
  c.on('Tracing.dataCollected',({value})=>{for(const e of value) if(e.ph==='X' && e.dur>12000) events.push([e.name,Math.round(e.dur/1000)])});
  p.on('pageerror',e=>console.log(e.message));
  await p.addInitScript(()=>{
    window.stages=[];
    new MutationObserver(records=>{
      for(const r of records)for(const n of r.addedNodes)if(n.classList?.contains('lg-stage'))
        stages.push([performance.now()|0,n.style.width,n.style.height]);
    }).observe(document,{subtree:true,childList:true});
  });
  const shared=process.argv.includes('--shared');
  const home='http://' + (process.env.DONATE_HOST || '127.0.0.1') + ':4175/?demo=1' + (shared?'&renderer=shared':'');
  await p.goto(home+'#home');
  await p.waitForSelector('.nd-tabs.lg-tabs');
  await p.waitForTimeout(Number(process.argv[2] || 1500));
  const stages=await p.evaluate(()=>window.stages);
  if(stages.length)throw Error('Unexpected staging surfaces: '+JSON.stringify(stages));
  console.log('No staging surfaces');
  const graphs=await p.evaluate(()=>{
    const d=LiquidGlass.glass.get(document.querySelector('.nd-tabs.lg-tabs')).drop;
    const urls=[...d.shapes.values()].flatMap(s=>[s.lens?.url,s.print?.url]).filter(Boolean);
    return {sizes:d.shapes.size,filters:new Set(urls).size,shared:!!d.programs?.size};
  });
  if (graphs.shared!==shared) throw Error('Unexpected preview renderer: '+JSON.stringify(graphs));
  console.log('Tab renderer',graphs);
  const button=p.locator('button.lg-button:visible').first();
  if(process.argv.includes('--button')){
    console.log(await button.evaluate(el=>{
      const b=LiquidGlass.glass.get(el),r=el.getBoundingClientRect();
      const tick=b.tick;let samples=0;
      b.tick=function(dt){samples++;return tick.call(this,dt)};
      function send(type,x=0){
        el.dispatchEvent(new PointerEvent(type,{pointerType:'touch',pointerId:9,bubbles:true,
          clientX:r.x+r.width/2+x,clientY:r.y+r.height/2}));
      }
      send('pointerdown');
      const face=b.buttonMotion?.face, downSamples=samples;
      send('pointermove',1);
      const retained=!!face && face===b.buttonMotion?.face;
      send('pointercancel');b.tick=tick;
      return {downSamples,retained};
    }));
    await p.waitForTimeout(900);
  }
  await p.evaluate(()=>{
    window.stats = {frames:[], downs:[], paint:[], maps:0, gaps:[]};
    const proto = HTMLCanvasElement.prototype, save=proto.toDataURL;
    proto.toDataURL=function(...args){stats.maps++;return save.apply(this,args)};
    let last;
    function tick(t){
      if(last) {
        stats.frames.push(t-last);
        if(t-last>40){
          const bar=document.querySelector('.nd-tabs.lg-tabs');
          const drop=bar && LiquidGlass.glass.get(bar)?.drop;
          stats.gaps.push({frame:stats.frames.length,ms:Math.round(t-last),
            width:drop?.now?.W,lift:drop && +drop.up.x.toFixed(2)});
        }
      }
      last=t;requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    addEventListener('pointerdown',()=>{
      const a=performance.now();
      queueMicrotask(()=>requestAnimationFrame(()=>stats.paint.push(performance.now()-a)));
      addEventListener('pointerdown',()=>stats.downs.push(performance.now()-a),{once:true});
    },true);
  });
  await c.send('Tracing.start',{categories:'gpu,cc,devtools.timeline,disabled-by-default-gpu.service'});
  for(const i of [1,0,1,0]){
    const el = p.locator('.nd-tabs.lg-tabs [data-lg-item]').nth(i);
    await p.evaluate(()=>{stats.frames=[]; stats.maps=0; stats.gaps=[]});
    if(process.argv.includes('--glass-only'))
      await el.evaluate((item,i)=>LiquidGlass.glass.get(item.closest('.lg-tabs')).go(i),i);
    else await el.tap({timeout:4000});
    await p.waitForTimeout(760);
    if(process.argv.includes('--gaps')) console.log('after long frames',await p.evaluate(()=>stats.gaps));
    console.log(await p.evaluate(()=>{
      const f=stats.frames.sort((a,b)=>a-b);
      return [document.querySelector('.nd-tabs [data-lg-on]')?.innerText,stats.maps,stats.downs.at(-1),stats.paint.at(-1),f.length,f[Math.floor(.95*f.length)],f.at(-1)].map(n=>typeof n==='number'?+n.toFixed(1):n);
    }));
  }
  const done = new Promise(resolve=>c.once('Tracing.tracingComplete',resolve));
  await c.send('Tracing.end');await done;
  console.log('idle animations',await p.evaluate(()=>document.getAnimations().filter(a=>
    a.effect?.target?.closest?.('.lg-button,.lg-tabs') && a.playState==='running').length));
  console.log(Object.fromEntries(events.sort((a,b)=>a[1]-b[1]).filter(([k])=>/RasterDecoder|EventDispatch|Layout|Paint|FunctionCall|AnimationFrame|Compile/.test(k))));
  if (process.argv.includes('--auto')) {
    // An incognito tab alone can reuse the first run's GPU process.
    const fresh=await pw.chromium.launch({channel:'chrome'});
    try {
      const page=await fresh.newPage(mobile);
      await page.goto(home+'&frames=1&auto=1#home');
      const report=page.locator('dialog[open]').filter({hasText:'Nulla Glass · автотест'});
      await report.waitFor({timeout:25000});
      const rows=await report.locator('div').allInnerTexts();
      if(rows.length!==4 || !rows.every((s,i)=>s.startsWith(i%2?'Stars → Steam':'Steam → Stars')))
        throw Error('Unexpected phone replay: '+JSON.stringify(rows));
      console.log('Independent replay',rows);
      await report.getByRole('button',{name:'Закрыть'}).click();
      await report.waitFor({state:'detached'});
    } finally { await fresh.close(); }
  }
  if(process.argv.includes('--shape-cost')){
    // Use a separate page for the synthetic cold shapes. Never mix them
    // with the measured touch runs or the normal page's shape cache.
    const sample=await p.context().newPage();
    await sample.goto(home+'#home');
    await sample.waitForSelector('.nd-tabs.lg-tabs');
    await sample.waitForTimeout(1500);
    const session=await sample.context().newCDPSession(sample);
    await session.send('Emulation.setCPUThrottlingRate',{rate:4});
    console.log('CPU 4x, nine widths per sample (ms)',await sample.evaluate(()=>{
      const d=LiquidGlass.glass.get(document.querySelector('.nd-tabs.lg-tabs')).drop;
      return [0,1,2,3].map(pass=>{
        const start=performance.now();
        d.forget();
        for(let w=96;w<=176;w+=10)d.shape(w,50+pass*2,13.654+pass*.01);
        return Math.round(performance.now()-start);
      });
    }));
    await sample.close();
    await p.bringToFront();
  }
} finally {await browser.close()}
