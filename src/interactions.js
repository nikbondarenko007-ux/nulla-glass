// Nulla Glass. Only presentation belongs here. The host owns focus traps,
// dialog/popover semantics, form data and actions.
import {calm} from './spring.js';
import {keepStyle} from './base.js';

// A grip and an attached sheet share one close/reopen state.
export const dragClose=new WeakMap();
export function disclosure(el,name,o,listen,clean,controller) {
  const dialog=name==='popup'||name==='sheet', notice=name==='notice';
  const hidden=el.hidden, initialInert=el.inert;
  let opened=!hidden, animations=[], timer, revision=0;
  const from=name==='sheet' ? 'translate3d(0,'+o.travelPercent+'%,0)' :
    'translate3d(0,'+o.offsetY+'px,0) scale('+(o.scaleX??1)+','+(o.scaleY??1)+')';
  function stop() {
    clearTimeout(timer);
    for (const a of animations) a.cancel();
    animations=[];
    revision++;
  }
  function set(show,dragTransform) {
    if (show===opened && !(notice && show)) return;
    const cs=animations.length && o.interrupt==='continue' ? getComputedStyle(el) : null;
    const start=dragTransform ? {transform:dragTransform,opacity:1} : cs ? {transform:cs.transform,opacity:cs.opacity} : null;
    stop();
    const id=revision;
    opened=show;
    el.hidden=false;
    el.inert=!show;
    if(show) controller?.refresh();
    const finish=()=>{
      if(id!==revision)return;
      el.hidden=!show;
      for(const a of animations)a.cancel();
      animations=[];
    };
    const play=(key,off,on,ms,easing)=>{
      if(calm() || !ms || !el.animate)return;
      const frames=[{[key]:start?.[key]??(show?off:on)},{[key]:show?on:off}];
      if(name==='popup'&&key==='transform')for(const f of frames)f.transformOrigin='50% 35%';
      if(name==='dropdown' && key==='transform') for(const f of frames) f.transformOrigin='top center';
      animations.push(el.animate(frames,{duration:ms,delay:show?o.delay:0,easing,fill:'both'}));
    };
    const duration=show?o.openMs:o.closeMs;
    const ease=dialog?(show?'cubic-bezier(.32,.04,.18,1)':'cubic-bezier(.4,0,.55,1)'):'cubic-bezier(.22,.8,.25,1)';
    if(notice)play('translate','0 '+o.offsetY+'px','0 0',duration,ease);
    else play('transform',from,'none',duration,ease);
    if(name!=='sheet')play('opacity',0,1,(show?o.fadeIn:o.fadeOut)??duration,dialog?'ease-in-out':ease);
    if(animations.length) Promise.allSettled(animations.map(a=>a.finished)).then(finish);
    else finish();
    if(notice && show && o.visibleMs)timer=setTimeout(()=>set(false),o.visibleMs+(calm()?0:o.delay));
    el.dispatchEvent(new CustomEvent(show?'glass:open':'glass:close',{bubbles:true}));
  }
  if(name==='sheet'){
    dragClose.set(el,from=>set(false,from));
    clean.push(()=>dragClose.delete(el));
  }
  listen(el,'keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented)set(false)});
  clean.push(()=>{stop();el.hidden=hidden;el.inert=initialInert});
  return {open:()=>set(true),close:()=>set(false),toggle:()=>set(!opened),cancel:()=>set(false)};
}

export function field(el,o,listen,clean) {
  const input=el.matches('input,textarea')?el:el.querySelector('input,textarea');
  const restore=keepStyle(el,['border-color','--glass-field-light']);
  const reset=keepStyle(input,['color','transition','background-image','background-clip','-webkit-text-fill-color']);
  const axis=x=>({x,v:0,to:x}), light=axis(0), x=axis(.5), y=axis(.5);
  let frame=0,previous;
  // Preserve the store's 240 Hz integration and rest thresholds for hover.
  function integrate(a,dt,damping) {
    const count=Math.ceil(dt*240),h=dt/count;
    for(let i=0;i<count;i++) {
      a.v+=((a.to-a.x)*o.stiffness-a.v*damping)*h;
      a.x+=a.v*h;
    }
    if(Math.abs(a.to-a.x)>.001||Math.abs(a.v)>.025)return true;
    a.x=a.to;a.v=0;return false;
  }
  function focus() {
    const active=input===document.activeElement;
    el.style.borderColor=active?o.focus:o.idle;
    input.style.transition=calm()?'none':'color '+o.textMs+'ms ease-in-out, background-color '+o.textMs+'ms ease-in-out';
    if(active)input.style.color='#fff';
    else input.style.color=foreground;
  }
  const foreground=input.style.color;
  function tick(now) {
    frame=0;
    const dt=Math.max(.001,Math.min(.04,(now-previous)/1000));previous=now;
    const moving=[integrate(light,dt,o.lightDamping),integrate(x,dt,o.spotDamping),integrate(y,dt,o.spotDamping)].some(Boolean);
    if(calm() || (!moving&&!light.to)){
      restore(); reset(); focus();return;
    }
    const spot='radial-gradient(circle at '+x.x*100+'% '+y.x*100+'%,rgba(255,255,255,'+.25*light.x+'),transparent '+o.spotRadius+'px)';
    el.style.setProperty('--glass-field-light',spot);
    input.style.backgroundImage=spot+',linear-gradient(currentColor 0 0)';
    input.style.backgroundClip='text';
    input.style.setProperty('-webkit-text-fill-color','transparent');
    if(moving)frame=requestAnimationFrame(tick);
  }
  function point(e) {
    light.to=0;
    if(e?.pointerType==='mouse' && !input.disabled && !calm()){
      const r=el.getBoundingClientRect();
      if(!r.width||!r.height)return;
      x.to=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
      y.to=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
      light.to=o.hoverLight;
    }
    if(!frame){previous=performance.now();frame=requestAnimationFrame(tick)}
  }
  listen(input,'focus',focus);listen(input,'blur',focus);focus();
  for(const ev of ['pointermove','pointerdown','pointerenter'])listen(el,ev,point);
  const cancel=()=>point(null);
  listen(el,'pointerleave',cancel);listen(el,'pointercancel',cancel);
  clean.push(()=>{cancelAnimationFrame(frame);restore();reset()});
  return {cancel};
}
