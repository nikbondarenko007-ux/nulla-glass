// Exercise every lab scene using the built module served by the existing bench.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {serve} from './server.mjs';
import {motionPresets} from '../src/motion-presets.js';
import {surfacePresets,presets} from '../src/presets.js';
const pw=createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE||'playwright-core');
const extras={...motionPresets,...surfacePresets};
const names=Object.keys({...presets,...extras}).sort();
const server=await serve(),url='http://127.0.0.1:'+server.address().port+'/lab';
try{
 for(const mode of ['chrome','touch','webkit']){
  const mobile=mode!=='chrome';
  const b=await (mode==='webkit'?pw.webkit.launch():pw.chromium.launch({channel:'chrome'}));
  try{
   const p=await b.newPage({viewport:{width:mobile?360:1360,height:844},hasTouch:mobile,isMobile:mobile});
   const issues=[];
   p.on('pageerror',e=>issues.push(e.stack||e.message));
   p.on('request',r=>{if(!r.url().startsWith(url.slice(0,-4))&&!r.url().startsWith('data:'))issues.push(r.url())});
   p.setDefaultTimeout(6000);
   await p.goto(url+'#favorite');
   await p.waitForSelector('#demo .fav');
   assert.deepEqual(await p.locator('#choose option').evaluateAll(items=>items.map(n=>n.value).sort()),names);
   if(mobile){
     await p.tap('#next');assert.equal(await p.inputValue('#choose'),'feedback');
     await p.tap('#prev');
   }else{
     await p.fill('#filter','избранное');await p.press('#filter','Enter');
     assert.equal(await p.locator('#nav button:visible').count(),1);
     await p.fill('#filter','');
   }
   for(const [name,values] of Object.entries(extras)){
     const errors=await p.evaluate(async({name,values})=>{
       const $=s=>document.querySelector(s);
       const errors=[];
       const select=$('#choose');select.value=name;select.dispatchEvent(new Event('change'));
       if(!$('#demo [data-lg-preset]')||!$('code').textContent.includes("'"+name+"'"))errors.push('mount');
       const inputs=[...document.querySelectorAll('#options [name]')];
       if(inputs.length!==Object.keys(values).length)errors.push('fields');
       for(const input of inputs){
         if(!input.validity.valid||input.getAttribute('aria-label')==='undefined'||!input.getAttribute('aria-label'))errors.push('field '+input.name);
         if(input.type==='number'&&Math.abs(input.valueAsNumber-values[input.name])>.000001)errors.push('default '+input.name);
       }
       if(document.documentElement.scrollWidth>innerWidth)errors.push('overflow');
       const press=key=>$('#actions [data-action="'+key+'"]').click();
       if(!$('#actions [data-action=play]'))return [...errors,'missing play'];
       press('play');
       await new Promise(requestAnimationFrame);
       for(const action of document.querySelectorAll('#actions button')){
         if(!['play','rapid','rest','cancel'].includes(action.dataset.action))action.click();
       }
       press('rapid');await new Promise(requestAnimationFrame);press('cancel');press('rest');
       if(!$('#demo [data-lg-preset]'))errors.push('restore');
       return errors;
     },{name,values});
     if(errors.length)issues.push([name,...errors]);
   }
   if(issues.length)console.log(JSON.stringify(issues.slice(0,8)).slice(0,1200));
   await p.evaluate(()=>document.querySelector('[data-name="reply"]').click());
   await p.fill('[name=childMs]','55');
   await p.waitForFunction(()=>document.querySelector('code').textContent.includes('55'));
   await p.click('#keep');await p.click('#ref');assert.equal(await p.inputValue('[name=childMs]'),'40');
   await p.click('#draft');assert.equal(await p.inputValue('[name=childMs]'),'55');
   await p.reload();await p.waitForSelector('.reply-preview',{state:'attached'});
   assert.equal(await p.inputValue('[name=childMs]'),'55');
   await p.click('#reset');
   await p.setInputFiles('#file',{name:'favorite.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({version:1,name:'favorite',values:{beatMs:720}}))});
   await p.waitForSelector('.fav');assert.equal(await p.inputValue('[name=beatMs]'),'720');
   const heart=p.locator('.fav');
   if(mobile)await heart.tap();else await heart.click();
   assert.equal(await heart.getAttribute('aria-pressed'),'true');
   await p.evaluate(()=>document.querySelector('[data-name="sheetDrag"]').click());
   await p.click('[data-action=play]');await p.waitForSelector('.trial-sheet',{state:'hidden'});
   await p.click('[data-action=release]');await p.waitForSelector('.trial-sheet');
   await p.evaluate(()=>document.querySelector('[data-name="cardTilt"]').click());
   await p.click('[data-action=play]');
   await p.waitForFunction(()=>getComputedStyle(document.querySelector('.sample-card')).transform.startsWith('matrix3d('));
   if(mode==='touch'){
     const client=await p.context().newCDPSession(p);
     async function drag(selector,dx,dy){
       const box=await p.locator(selector).boundingBox();
       for(let i=0;i<=10;i++){
         const touchPoints=[{x:box.x+box.width/2+i*dx/10,y:box.y+box.height/2+i*dy/10}];
         await client.send('Input.dispatchTouchEvent',{type:i?'touchMove':'touchStart',touchPoints});
         await p.waitForTimeout(20);
       }
       await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
     }
     await p.selectOption('#choose','tabRail');
     await drag('.sample-rail',-104,0);
     await p.waitForFunction(()=>document.querySelector('.sample-rail').scrollLeft>10);
     await p.selectOption('#choose','sheetDrag');
     await drag('[data-lg-grip]',0,88);
     await p.waitForSelector('.trial-sheet',{state:'hidden'});
     await p.selectOption('#choose','contextMenu');
     const r=await p.locator('.bubble').boundingBox();
     await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2}]});
     await p.waitForSelector('#pop');await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   }
   await p.evaluate(()=>document.querySelector('[data-name="tabs"]').click());
   await p.waitForTimeout(270);
   assert.equal(await p.locator('#demo [data-lg-preset]').count(),1);
   assert.deepEqual(issues.slice(0,8),[]);
   console.log(mode,b.version(),'PASS',names.length,'entries',Object.keys(extras).length,'additional scenes, navigation, scenarios, values, storage, import and reset');
  }finally{await b.close()}
 }
}finally{server.close()}
