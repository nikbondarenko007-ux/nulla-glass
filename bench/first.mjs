import { createRequire } from 'node:module';
import { serve } from './server.mjs';
const pw = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const [engine = 'webkit',version='fork', ...cases] = process.argv.slice(2);
const wk = engine === 'webkit';
const browser = await (wk ? pw.webkit : pw.chromium).launch(wk ? {} : {channel:'chrome'});
const server = await serve();
try {
  for (const only of cases.length ? cases : ['all','button','loupe','water','menu','slider','text']) {
    const page = await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,
      ...(!wk && {userAgent:'Mozilla/5.0 (Linux; Android 14; wv) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36'})});
    page.on('pageerror',e=>console.log(e.message));
    const events = [], session = !wk && await page.context().newCDPSession(page);
    await page.goto('http://127.0.0.1:'+server.address().port+'/?v='+version+"&only="+encodeURIComponent(only));
    await page.waitForFunction(()=>window.lab,null,{timeout:8000});
    await page.waitForTimeout(3000);
    if (session) {
      session.on('Tracing.dataCollected', ({value}) => {
        for (const e of value) if (e.ph === 'X' && e.dur >= 16000) events.push([e.dur,e.name]);
      });
      await session.send('Tracing.start', {categories:'gpu,cc,devtools.timeline,disabled-by-default-gpu.service'});
    }
    console.log(only,await page.evaluate(async only=>{
      const result = [document.querySelectorAll('.lg-bed').length,document.querySelectorAll('filter').length,document.querySelectorAll('.lg-stage').length];
      const el = document.getElementById(only) || document.querySelector('[data-glass='+(only==='all'?'button':only.split('+')[0])+']');
      const target = el.querySelector('button,input') || el;
      const next = ()=>new Promise(r=>requestAnimationFrame(()=>r(performance.now())));
      for(let j=0;j<2;j++){
        let t=await next(),start=t,delays=[];
        const send=type=>target.dispatchEvent(new PointerEvent('pointer'+type,{bubbles:true,pointerId:1,pointerType:'touch',clientX:el.getBoundingClientRect().left+20,clientY:el.getBoundingClientRect().top+10,buttons:type==='down'?1:0}));
        send('down');const sync=performance.now()-start;
        let up=false;
        do {const n=await next();delays.push(Math.round(n-t));t=n;if(!up&&t-start>120){send('up');up=true}}while(t-start<900);
        result.push([Math.round(sync),delays.length,delays.slice(0,5).join(','),Math.max(...delays)]);
        await new Promise(r=>setTimeout(r,600));
      }
      return JSON.stringify(result);
    },only));
    if (session) {
      const done = new Promise(resolve => session.once('Tracing.tracingComplete',resolve));
      await session.send('Tracing.end'); await done;
      console.log('longest events (ms)',Object.fromEntries(events.sort((a,b)=>a[0]-b[0]).map(([t,n])=>[n,Math.round(t/1000)])));
    }
    await page.close();
  }
} finally {await browser.close();server.close()}
