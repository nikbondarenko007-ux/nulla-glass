// Offline cross-engine checks against the built browser entry, without store assets.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const pw=createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE||'playwright-core');
const modes=process.argv.slice(2);
for(const mode of modes.length?modes:['chrome','android-ua','webkit']){
  const mobile=mode!=='chrome';
  const browser=await (mode==='webkit'?pw.webkit.launch():pw.chromium.launch({channel:'chrome'}));
  try{
    const page=await browser.newPage({isMobile:mobile,hasTouch:mobile,
      viewport:mobile?{width:390,height:844}:{width:1280,height:900},
      ...(mode==='android-ua'?{userAgent:'Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 Chrome/159.0 Mobile Safari/537.36'}:{})});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.stack||e.message));
    page.on('request',r=>{if(!r.url().startsWith('data:'))errors.push(r.url())});
    await page.setContent(`<meta name="viewport" content="width=device-width">
      <style>body{color:white;background:#111;font:16px/21px Arial}button{color:white;background:#272727}
      .box{position:relative;width:190px;height:52px;border-radius:16px}canvas{width:200px;height:160px}
      .panels>[inert]{visibility:hidden}</style><main></main>`);
    await page.addScriptTag({path:'dist/liquid-glass.min.js'});
    const counts=await page.evaluate(async()=>{
      const {applyPreset:mount,preset,parsePreset,motionPresets,surfacePresets}=LiquidGlass;
      const ok=(v,name)=>{if(!v)throw Error(name)};
      const root=document.querySelector('main');
      const add=(tag='div',html='')=>{
        const el=document.createElement(tag);el.className='box';el.innerHTML=html;root.append(el);return el;
      };
      const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
      const timings=el=>el.getAnimations({subtree:true}).map(a=>a.effect.getTiming().duration);
      for(const name of Object.keys(surfacePresets)){
        const el=add(name.endsWith('Glass')?'div':'button');
        const h=mount(el,name);
        ok(h.controller&&el.querySelector('.lg-pane'),name);
        if(name==='headerGlass')ok(h.controller.view.style.maskImage.includes('gradient'),name);
        h.destroy();el.remove();
      }
      for(const name of Object.keys(motionPresets)){
        const editor=name.toLowerCase().endsWith('caret'),canvas=name==='launch';
        const el=add(editor?'input':canvas?'canvas':'div',editor||canvas?'':'<span>One</span><span>Two</span>');
        const h=mount(el,parsePreset(JSON.stringify(preset(name))));
        let p={open:true},activate=true;
        const [from,to]=el.children;
        if(name==='page')p={capture:false,update(){}};
        if(['tabContent','panelSwap'].includes(name))p={from,to};
        if(['list','resize'].includes(name))p={update(){el.style.height='64px'}};
        if(name==='favorite'){el.innerHTML='<img><img>';p={active:true}}
        if(name==='typing')p={labels:[from,to]};
        if(name.endsWith('Tilt'))p={point:{x:5,y:7}};
        if(name==='quote')p={target:from};
        if(name==='contextMenu')p={anchor:root};
        if(name==='reply')el.hidden=true;
        if(name==='launch'){await frame();ok(el.width<=100&&el.height<=100,'canvas dimensions');p={open:false}}
        if(name.endsWith('Rail')||name==='rail')p={position:12};
        if(editor){
          el.focus();await frame();await frame();
          ok(el.style.caretColor==='transparent',name+' focus');
          el.blur();ok(!el.style.caretColor,name+' blur');activate=false;
        }
        const pending=activate?h.play(p):null;
        if(name==='reply')ok(timings(el).sort().join()==='170,40,40','reply timing');
        if(name==='tabContent')ok(timings(el).sort().join()==='112,300','tab timing');
        h.cancel();h.destroy();h.destroy();if(pending)await pending;
        ok(!el.hasAttribute('data-lg-preset'),name+' leaked marker');el.remove();
      }
      const button=add('button','<img><img>');
      const glass=mount(button,'cardIcon'),heart=mount(button,'favorite');
      const a=heart.play({active:true}),b=heart.play({active:false}),c=heart.play({active:true});
      ok(!await a&&!await b,'favorite interruption');
      heart.destroy();
      ok(!await c&&button.querySelectorAll('img').length===2&&LiquidGlass.glass.get(button)===glass.controller,'glass isolation');
      const press=mount(button,'surfacePress'),enter=mount(button,'content');
      const task=enter.play();
      button.remove();await frame();
      ok(!await task&&!button.hasAttribute('data-lg-touch')&&!button.hasAttribute('data-lg-preset'),'detached cleanup');
      press.destroy();glass.destroy();
      const distant=add('button');distant.style.position='absolute';distant.style.top='5000px';
      const deferred=mount(distant,'cardIcon');
      ok(!deferred.controller,'offscreen card should be cold');
      distant.dispatchEvent(new Event('focus'));
      ok(deferred.controller,'card warmed synchronously on focus');
      deferred.destroy();distant.remove();
      const editor=add('input');editor.type='password';
      const caret=mount(editor,'caret');editor.focus();await frame();
      ok(!editor.style.caretColor,'native password caret');
      editor.type='text';await frame();await frame();
      ok(editor.style.caretColor==='transparent','new text caret');
      editor.type='password';await frame();
      ok(!editor.style.caretColor,'restore native password caret');
      caret.destroy();editor.remove();
      const details=add('details','<summary>Heading</summary><div>List</div>');
      const expand=mount(details,'menuList');
      await expand.play();ok(details.open,'native details open');
      await expand.play({open:false});ok(!details.open,'native details close');
      expand.destroy();details.remove();
      const panel=add('div','<div data-lg-grip></div>'),grip=panel.firstChild;
      const sheet=mount(panel,'sheet');mount(panel,'sheetDrag');
      for(const [type,y] of [['pointerdown',1],['pointermove',77],['pointerup',80]]){
        grip.dispatchEvent(new PointerEvent(type,{pointerId:7,isPrimary:true,clientY:y}));
      }
      ok(panel.inert,'drag handed off to sheet');
      sheet.open();await Promise.all(panel.getAnimations().map(a=>a.finished));await frame();
      ok(!panel.hidden&&!panel.inert,'interrupted close reopens');
      const reply=add('div','<b>reply</b><span>body</span>');
      reply.hidden=true;
      const r=mount(reply,'reply');
      const r1=r.play();await frame();const r2=r.play({open:false});const r3=r.play();
      ok(!await r1&&!await r2&&await r3&&!reply.hidden&&!reply.inert,'reply reversal');
      ok(await r.play({open:false})&&reply.hidden,'reply closed');
      const scroll=add('div','<div style="width:900px;height:1800px">text</div>');
      scroll.style.overflow='auto';
      const rail=mount(scroll,'tabRail');
      const first=rail.play({position:600});rail.play({position:70});
      ok(await first&&scroll.scrollLeft===70,'rail retarget');
      const nested=add('div','<div style="position:relative;width:684px"><button style="position:absolute;left:420px;width:80px;height:24px"></button></div>');
      nested.style.cssText='position:relative;overflow:auto;width:360px;padding:0 8px;box-sizing:border-box';
      const nestedRail=mount(nested,'tabRail');
      ok(await nestedRail.play({target:nested.querySelector('button')})&&nested.scrollLeft===179,'nested rail inset');
      const directory=mount(scroll,'directoryScroll');
      const jump=directory.play({position:910});scroll.dispatchEvent(new Event('wheel'));
      ok(!await jump&&scroll.style.opacity==='','scroll cancel');
      ok(await directory.play({position:910})&&scroll.scrollTop===910,'scroll jump');
      const list=add('div','<div data-key="a">a</div>');
      const h=mount(list,'list');
      const swap=h.play({update(){list.innerHTML='<div data-key="b">b</div>'}});
      ok(timings(list).sort().join()==='160,340','list replacement');
      h.cancel();ok(!await swap&&list.children.length===1,'list cancellation');
      const trigger=add('button','show');trigger.setAttribute('aria-controls','popup');
      const menu=add('div','<button>action</button>');menu.id='popup';menu.hidden=true;
      mount(menu,'contextMenu');
      trigger.dispatchEvent(new KeyboardEvent('keydown',{key:'F10',shiftKey:true}));
      ok(!menu.hidden&&!menu.inert,'open context menu');
      menu.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
      ok(menu.inert,'dismiss context menu');
      root.replaceChildren();
      const page=mount(root,'page');
      for(const kind of ['forward','back','section','product-in','product-out','search','search-close']){
        let count=0;
        const result=await page.play({kind,update(){count++;root.textContent=kind}});
        ok(result&&count===1&&root.textContent===kind,'page '+kind);
        ok(![...document.querySelectorAll('style')].some(s=>s.textContent.includes('lg-page-under')),'page style leak');
      }
      page.destroy();root.replaceChildren();await frame();
      return [Object.keys(motionPresets).length,Object.keys(surfacePresets).length];
    });
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.evaluate(async()=>{
      const el=document.querySelector('main');
      const h=LiquidGlass.applyPreset(el,'page');
      let updated=false;
      await h.play({update(){updated=true}});
      const r=LiquidGlass.applyPreset(el,'reply');
      await r.play({open:false});
      if(!updated||!el.hidden||el.getAnimations().length)throw Error('reduced motion');
    });
    assert.deepEqual(errors,[]);
    console.log(mode,browser.version(),'PASS',...counts,'motion and surface profiles, interruption, lifecycle, navigation, reduced motion');
  }finally{await browser.close()}
}
