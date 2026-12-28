// Local browser checks. Use the same installed driver as bench/compare.mjs.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {serve} from './server.mjs';
import {presets} from '../src/presets.js';
const pw=createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE||'playwright-core');
const server=await serve();
const url='http://127.0.0.1:'+server.address().port+'/lab';
try {
 for(const mode of process.argv.length>2?process.argv.slice(2):['chrome','android-ua','webkit']){
 const chrome=mode!=='webkit',mobile=mode!=='chrome';
 const browser=await (chrome?pw.chromium.launch({channel:'chrome'}):pw.webkit.launch());
 try{
 const p=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1440,height:920},
    isMobile:mobile,hasTouch:mobile,deviceScaleFactor:mobile?2:1,
    ...(mode==='android-ua'?{userAgent:'Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 Chrome/159.0 Mobile Safari/537.36'}:{})});
 const errors=[];
 p.setDefaultTimeout(5000);
 p.on('pageerror',e=>{errors.push(e.message);if(errors.length<4)console.log(mode,e.stack.slice(0,350))});
 p.on('request',r=>{if(!r.url().startsWith(url.slice(0,-4))&&!r.url().startsWith('data:'))errors.push(r.url().slice(0,80))});
 await p.goto(url+'#strip');await p.waitForSelector('#demo .strip.lg-tabs');
 const action=k=>p.locator('[data-action="'+k+'"]').evaluate(e=>e.click());
 const select=k=>p.locator('[data-name="'+k+'"]').evaluate(e=>e.click());
 // Load the strip first. It must work even when no pane installed the styles.
 const lens=(compareInPlace=false)=>p.evaluate(async sameParent=>{
   const {glass,applyPreset}=await import('/fork.mjs');
   const el=document.querySelector('#demo .lg-tabs');
   // Android may use copy over a static canvas, but live inside a scroll viewport.
   // Compare both in the same viewport to include the actual Mono 23 renderer.
   if(sameParent)applyPreset(el,'tabs');
   const tabs=glass.get(el);
   const {speed,damping,stretch,grow,liftSpeed,interrupt,holdDelay,zoom,mono23}=tabs.drop.o;
   return {speed,damping,stretch,grow,liftSpeed,interrupt,holdDelay,zoom,mono23,way:tabs.way,
     flow:tabs.drop.optics?.flow,glass:tabs.drop.glass,give:!!tabs.give,radius:tabs.roundness(tabs.items[0])};
 },compareInPlace);
 const stripLens=await lens();
 const viewport=p.locator('#demo [data-glass-scroll]');
 const edgeStyle=()=>viewport.evaluate(el=>{
   const css=getComputedStyle(el);
   return [css.scrollbarWidth,css.maskImage,css.overflowX];
 });
 const [scrollbar,mask,overflow]=await edgeStyle();
 assert.equal(scrollbar,'none');
 assert.match(mask,/linear-gradient\(90deg,.*23px.*23px/);
 assert.equal(overflow,'auto');
 assert.equal(await p.locator('.strip .lg-pill').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(68, 130, 193)');
 await action('hold');
 await p.waitForFunction(async()=>{
   const {glass}=await import('/fork.mjs');
   return glass.get(document.querySelector('.strip')).drop.up.x>.5;
 });
 const track=await p.locator('.strip').evaluate(el=>{
   const css=getComputedStyle(el);
   return [css.backgroundColor,css.boxShadow,css.borderTopWidth,!!el.querySelector(':scope > .lg-pane,:scope > .lg-veil')];
 });
 assert.deepEqual(track,['rgba(0, 0, 0, 0)','none','0px',false]);
 await action('release');
 assert.deepEqual(stripLens,await lens(true));
 assert.deepEqual(await edgeStyle(),['auto','none','auto']);
 await select('tabs');
 const {way,flow,...stripSettings}=stripLens;
 const {way:tabWay,flow:tabFlow,...tabSettings}=await lens();
 assert.deepEqual(stripSettings,tabSettings);
 await action('hold');
 await p.waitForFunction(async()=>{
   const {glass}=await import('/fork.mjs');
   return glass.get(document.querySelector('#demo .tabs')).drop.up.x>.5;
 });
 assert.ok(await p.locator('#demo .tabs').evaluate(async el=>{
   const {glass}=await import('/fork.mjs');
   const {bar,drop}=glass.get(el);
   return [bar.tint,...drop.washes].every(node=>getComputedStyle(node,'::after').opacity==='0');
 }), 'Holding a tab must not brighten the shared pane');
 await action('release');
 for(const name of Object.keys(presets)){
  await select(name);
  assert.equal(await p.locator('#demo [data-lg-preset]').count(),1,name);
  assert.equal(await p.locator('#options [name]').count(),Object.keys(presets[name]).length,name);
  const open=await p.locator('[data-action=open]').count();
  await action(open?'open':'hold');await p.waitForTimeout(70);
  await action('cancel');await action('rapid');await p.waitForTimeout(330);
  if(open){
   if(name==='burger')assert.equal(await p.locator('.lg-key').getAttribute('aria-expanded'),'true');
   else assert.equal(await p.locator('#demo .'+name).isVisible(),true);
   await action('close');await p.waitForTimeout(340);
   if(name==='burger')assert.equal(await p.locator('.lg-key').getAttribute('aria-expanded'),'false');
   else assert.equal(await p.locator('#demo .'+name).isHidden(),true);
  }
  else {await action('hold');await action('release')}
  await action('rest');
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,name+' width');
 }
 await select('tabs');
 await action('clear');
 assert.equal(await p.locator('#demo [data-lg-on]').count(),0);
 await action('rest');
 const tab=p.locator('#demo [role=tab]').first();
 await tab.focus();await p.keyboard.press('ArrowRight');await p.waitForTimeout(120);
 assert.equal(await p.locator('#demo [aria-selected=true]').first().innerText(),'Stars');
 await p.locator('[name=depth]').fill('11');
 await p.waitForFunction(()=>document.querySelector('code').textContent.includes('11'));
 const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#save')]);
 const stream=await dl.createReadStream();
 let saved='';for await(const chunk of stream)saved+=chunk.toString();
 assert.equal(JSON.parse(saved).values.depth,11);
 await dl.delete();
 await p.click('#keep');await p.click('#ref');assert.equal(await p.locator('[name=depth]').inputValue(),'7');
 await p.click('#draft');assert.equal(await p.locator('[name=depth]').inputValue(),'11');
 await p.reload();await p.waitForSelector('#demo .lg-tabs');assert.equal(await p.locator('[name=depth]').inputValue(),'11');
 await p.click('#reset');
 await p.setInputFiles('#file',{name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{"version":1,"name":"button","values":{"depth":-50}}')});
 await p.waitForFunction(()=>document.querySelector('output').textContent.includes('Ошибка'));
 await p.setInputFiles('#file',{name:'ok.json',mimeType:'application/json',buffer:Buffer.from('{"version":1,"name":"button","values":{"depth":9}}')});
 await p.waitForSelector('.lg-button');assert.equal(await p.locator('[name=depth]').inputValue(),'9');
 const button=p.locator('#demo .lg-button');
 if(mobile)await button.tap();else await button.click();
 await button.focus();await p.keyboard.down('Space');await p.waitForTimeout(120);await p.keyboard.up('Space');
 await select('strip');
 assert.equal(await p.locator('.strip').evaluate(el=>el.style.getPropertyValue('--lg-rim-image').includes('data:image')),true);
 const result=await p.evaluate(async()=>{
  const {glass,applyPreset}=await import('/fork.mjs');
  const strip=document.querySelector('.strip'),ctrl=glass.get(strip);
  const down=(el,type)=>el.dispatchEvent(new PointerEvent(type,{pointerType:'touch',pointerId:9,bubbles:true}));
  down(strip,'pointerdown');const delayed=!!ctrl.p?.timer&&!ctrl.p.on;
  down(strip,'pointercancel');const cancelled=!ctrl.p;
  const ancestor=document.createElement('div'),el=document.createElement('button');
  ancestor.append(el);document.body.append(ancestor);
  const first=applyPreset(el,'button');const h=applyPreset(el,'primary');
  down(el,'pointerdown');ancestor.remove();
  await new Promise(r=>setTimeout(r,150));
  return [delayed,cancelled,first.controller.dead,h.controller.dead,glass.get(el)===null,getComputedStyle(strip).touchAction];
 });
 assert.deepEqual(result.slice(0,5),[true,true,true,true,true]);
 assert.match(result[5],/pan-x|auto/);
 await viewport.scrollIntoViewIfNeeded();
 const rail=await viewport.boundingBox();
 const offset=()=>viewport.evaluate(e=>e.scrollLeft);
 const setOffset=x=>viewport.evaluate((e,x)=>e.scrollLeft=x,x);
 const waitOffset=x=>p.waitForFunction(target=>Math.abs(document.querySelector('[data-glass-scroll]').scrollLeft-target)<.5,x,{timeout:12000});
 const hit=async x=>{
   const point=[rail.x+x,rail.y+rail.height/2];
   if(mobile)await p.touchscreen.tap(...point);else await p.mouse.click(...point);
 };
 // Leave 46 px of the fifth tab exposed. Click it without browser auto-scroll.
 const fifth=await viewport.locator('[role=tab]').nth(4).boundingBox();
 const right=fifth.x+fifth.width-rail.x-rail.width+await offset();
 const goal=Math.round(right+23);
 await setOffset(right-46);
 const before=await offset();
 await hit(rail.width-28);
 await p.waitForFunction(x=>document.querySelector('[data-glass-scroll]').scrollLeft>x,before);
 assert.ok(await offset()<goal,'smooth intermediate frame');
 await waitOffset(goal);
 assert.equal(await p.locator('.strip [aria-selected=true]').innerText(),'Карты');
 // A fully exposed tab stays put, even during repeat selection.
 const settled=await offset();
 await hit(rail.width-60);
 await p.waitForTimeout(150);
 assert.equal(await offset(),settled);
 await setOffset(46);
 await hit(35);
 await waitOffset(0);
 assert.equal(await offset(),0,'clear left fade');
 assert.equal(await p.locator('.strip [aria-selected=true]').innerText(),'Все');
 await setOffset(46);
 await hit(35);
 await waitOffset(0);
 assert.equal(await offset(),0,'reveal the already selected tab');
 if(mode==='android-ua'){
  const session=await p.context().newCDPSession(p);
  const strip=p.locator('[data-glass-scroll]');
  await strip.scrollIntoViewIfNeeded();
  const b=await strip.boundingBox();
  const swipe=(type,x)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x:b.x+x,y:b.y+b.height/2}]:[]});
  await swipe('touchStart',270);
  for(const x of [244,208,170,122,80,42]){await swipe('touchMove',x);await p.waitForTimeout(20)}
  await swipe('touchEnd');await p.waitForTimeout(300);
  assert.ok(await strip.evaluate(e=>e.scrollLeft>0));
  assert.equal(await p.locator('.strip [aria-selected=true]').first().innerText(),'Все');
 }
 await p.emulateMedia({reducedMotion:'reduce'});
 await p.waitForFunction(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 assert.equal(await viewport.evaluate(el=>{
   Array.from(el.querySelectorAll('[role=tab]')).at(-1).click();
   return el.scrollLeft===el.scrollWidth-el.clientWidth;
 }),true,'instant reveal with reduced motion');
 await select('sheet');await action('open');
 assert.equal(await p.locator('.sheet').evaluate(el=>el.getAnimations().length),0);
 await action('close');assert.equal(await p.locator('.sheet').isHidden(),true);
 assert.deepEqual(errors,[]);
 console.log(mode,browser.version(),'PASS',Object.keys(presets).length,'presets, keyboard, import, local storage, cancellation, disposal, reduced motion');
 }finally{await browser.close()}
 }
}finally{server.close()}
