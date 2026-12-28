import {calm} from './spring.js';
import {curves} from './motion-presets.js';
import {keepStyle} from './base.js';

function interrupt(el,stop){
  const abort=new AbortController();
  for(const event of ['wheel','pointerdown','keydown'])el.addEventListener(event,stop,{passive:true,signal:abort.signal});
  return ()=>abort.abort();
}
function reply({el,o,start},{open=true,scroller,animate=true}){
  const atEnd=scroller&&scroller.scrollHeight-scroller.clientHeight-scroller.scrollTop<=1;
  if(open&&!el.hidden&&!el.inert)return Promise.resolve(true);
  const motion=animate&&!calm()&&(open||!el.hidden);
  const {marginBottom,clipPath,opacity}=getComputedStyle(el);
  const before=el.hidden?null:{marginBottom,clipPath,opacity};
  const t=start();
  el.inert=!open;el.hidden=false;
  let follow=atEnd;
  t.clean.push(()=>{el.hidden=!open;if(follow)scroller.scrollTop=scroller.scrollHeight});
  if(!motion)return t.done();
  const collapsed={marginBottom:-el.offsetHeight+'px',clipPath:'inset(0 0 100% round '+o.radius+'px)',opacity:0};
  const expanded={marginBottom:getComputedStyle(el).marginBottom,clipPath:'inset(0 round '+o.radius+'px)',opacity:1};
  if(before?.clipPath==='none')before.clipPath=expanded.clipPath;
  const first=before??collapsed;
  t.animate(el,[open?{...first,opacity:1}:first,open?expanded:collapsed],open?o.openMs:o.closeMs,curves.reply,{fill:'both'});
  if(open)for(const child of el.children)t.animate(child,[{opacity:0},{opacity:1}],o.childMs,'ease-out');
  if(atEnd){
    const resize=new ResizeObserver(()=>{if(follow)scroller.scrollTop=scroller.scrollHeight});
    resize.observe(scroller);
    t.clean.push(()=>resize.disconnect(),interrupt(scroller,()=>{follow=false;resize.disconnect()}));
  }
  return t.done();
}

function quote({el,o,start,cancel},{target,viewport=el.getBoundingClientRect(),obstacle}){
  if(!target)throw TypeError('Expected a quote target');
  const t=start();
  const top=Math.max(viewport.top,obstacle?.getBoundingClientRect().bottom??viewport.top);
  const rect=target.getBoundingClientRect(),from=el.scrollTop;
  const to=Math.max(0,Math.min(el.scrollHeight-el.clientHeight,
    from+rect.top-top-Math.max(0,(viewport.bottom-top-rect.height)/2)));
  function highlight(){
    const lit={backgroundColor:'#adccef',boxShadow:'0 0 0 3px #4482c138'};
    const rest={backgroundColor:getComputedStyle(target).backgroundColor,boxShadow:'0 0 0 3px #4482c100'};
    t.animate(target,calm()?[lit,lit]:[rest,{...lit,offset:.1},{...lit,offset:.46},rest],o.highlightMs,'ease-out');
    t.done();
  }
  if(calm()||!o.duration||Math.abs(to-from)<1){el.scrollTop=to;highlight();return t.result}
  const begin=performance.now(),stop=interrupt(el,cancel);
  let frame;
  function step(now){
    const k=Math.max(0,Math.min(1,(now-begin)/o.duration));
    el.scrollTop=from+(to-from)*k*k*(3-2*k);
    if(k<1)frame=requestAnimationFrame(step);
    else{stop();highlight()}
  }
  frame=requestAnimationFrame(step);
  t.clean.push(stop,()=>cancelAnimationFrame(frame));
  return t.result;
}

function menu({el,o,start,cancel,restore,listen,clean}){
  restore(el,'left','top','transform-origin');
  let anchor,reset,hold,held;
  let returning;
  function release(animate=false){
    if(!reset)return;
    const scale=getComputedStyle(anchor).scale;
    reset();reset=null;
    if(animate&&!calm()&&scale!=='none'&&o.anchorMs){
      returning=anchor.animate([{scale},{scale:'1'}],{duration:o.anchorMs,easing:curves.out});
    }
  }
  function play({open=true,anchor:node=anchor,container=el.parentElement,point,
    viewport=container.getBoundingClientRect(),top=viewport.top,right=false}={}){
    if(open&&!node)throw TypeError('Expected a menu anchor');
    const {transform,opacity}=getComputedStyle(el);
    const t=start();
    returning?.cancel();release(!open);
    el.inert=!open;
    if(!open){
      if(!calm()&&!el.hidden)t.animate(el,[{transform,opacity},{transform:'scale(.86)',opacity:0}],o.closeMs);
      t.clean.push(()=>{el.hidden=true});
      return t.done();
    }
    anchor=node;el.hidden=false;
    const bounds=container.getBoundingClientRect();
    const rect=point?{top:point.y,bottom:point.y,left:point.x,right:point.x}:anchor.getBoundingClientRect();
    const alignRight=point?point.x>bounds.left+bounds.width/2:right;
    top+=6;
    const bottom=viewport.bottom-el.offsetHeight,above=rect.top-el.offsetHeight-8;
    const below=above<top&&viewport.bottom-rect.bottom>rect.top-top;
    const x=alignRight?rect.right-el.offsetWidth:rect.left;
    el.style.left=Math.max(12,Math.min(x-bounds.left,bounds.width-el.offsetWidth-12))+'px';
    el.style.top=Math.min(bottom,Math.max(top,below?rect.bottom+8:above))-bounds.top+'px';
    el.style.transformOrigin=(alignRight?'right ':'left ')+(below?'top':'bottom');
    reset=keepStyle(anchor,['scale','transition']);
    if(!calm()){
      anchor.style.transition='scale '+o.anchorMs+'ms '+curves.out;
      t.animate(el,[{transform:'translateY('+(below?-o.offsetY:o.offsetY)+'px) scale(.96)',opacity:0},
        {transform:'translateY(0) scale(1)',opacity:1}],o.openMs,'cubic-bezier(.25,.1,.25,1)');
    }
    anchor.style.scale='.97';
    if(!point||!document.activeElement?.matches('input,textarea'))el.firstElementChild?.focus({preventScroll:true});
    return t.done();
  }
  const stop=()=>{clearTimeout(hold?.timer);hold=null};
  const trigger=el.id&&document.querySelector('[aria-controls="'+CSS.escape(el.id)+'"]');
  if(trigger){
    const show=point=>play({anchor:trigger,point});
    listen(trigger,'contextmenu',e=>{e.preventDefault();stop();if(!held)show(e.detail||e.clientX?{x:e.clientX,y:e.clientY}:null)});
    listen(trigger,'keydown',e=>{
      if(e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10')){e.preventDefault();show()}
    });
    listen(trigger,'pointerdown',e=>{
      stop();held=false;
      if(e.target.closest('button,a')&&e.target.closest('button,a')!==trigger)return;
      if(!e.isPrimary||e.button)return;
      const point={x:e.clientX,y:e.clientY};
      hold={...point,timer:setTimeout(()=>{hold=null;if(trigger.isConnected){held=true;show(point)}},o.holdMs)};
    });
    listen(trigger,'pointermove',e=>{if(hold&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>6)stop()});
    for(const event of ['pointerup','pointercancel','pointerleave'])listen(trigger,event,stop);
    listen(trigger,'click',e=>{if(held&&e.detail){e.preventDefault();e.stopPropagation()}held=false},true);
  }
  const dismiss=()=>{stop();if(!el.hidden&&!el.inert)play({open:false})};
  listen(el.parentElement,'scroll',dismiss,{passive:true});
  listen(document,'pointerdown',e=>{if(!el.contains(e.target)&&!anchor?.contains(e.target))dismiss()},true);
  listen(document,'keydown',e=>{if(e.key==='Escape'&&!el.hidden&&!el.inert){dismiss();anchor?.focus({preventScroll:true})}});
  clean.push(()=>returning?.cancel(),release,stop);
  return {play,cancel(){stop();cancel();release();el.hidden=true;el.inert=true}};
}

export function chat(ctx){
  const {name,el,o,restore,clean,start}=ctx;
  if(name==='quote')return {play:p=>quote(ctx,p||{})};
  if(!['reply','contextMenu','chatPanel'].includes(name))return;
  const {hidden,inert}=el;
  clean.push(()=>{el.hidden=hidden;el.inert=inert});
  if(name==='reply')return {play:p=>reply(ctx,p||{})};
  if(name==='contextMenu')return menu(ctx);
  const box=el.firstElementChild,body=el.querySelector('[data-lg-content]')||box;
  if(!body)throw TypeError('Expected a panel body');
  const spacer=el.querySelector('[data-lg-spacer]');
  restore(el,'grid-template-rows','transition');restore(box,'visibility','transition');
  restore(body,'translate','opacity','transition');
  if(spacer)restore(spacer,'translate','transition');
  const motion=o.duration+'ms ease-in-out';
  if(!calm()){
    el.style.transition='grid-template-rows '+motion;
    box.style.transition='visibility '+o.duration+'ms';
    body.style.transition=(body===box?box.style.transition+',':'')+'translate '+motion+', opacity '+o.fadeMs+'ms ease-in-out';
    if(spacer)spacer.style.transition='translate '+motion;
  }
  function play({open=true,keepSpace=false,overlap=0}={}){
    const t=start();
    el.inert=!open;el.hidden=false;
    el.style.gridTemplateRows=open||keepSpace?'1fr':'0fr';
    box.style.visibility=open?'visible':'hidden';
    body.style.translate=open?'0 0':'0 -100%';body.style.opacity=open?'1':'0';
    if(spacer)spacer.style.translate=open||!keepSpace?'0 0':'0 calc(-100% + '+overlap+'px)';
    for(const node of new Set([el,box,body,spacer]))if(node)for(const a of node.getAnimations())if(a.transitionProperty)t.wait(a.finished);
    return t.done();
  }
  return {play};
}
