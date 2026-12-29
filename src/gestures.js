// Nulla Glass • shared pointer state for non-glass surfaces. Keep form controls native.
import {dragClose} from './interactions.js';
import {calm} from './spring.js';
import {curves} from './motion-presets.js';
const bindings=new WeakMap();
let session,users=0;
function presses(){
  const style=document.createElement('style');
  style.textContent=`@media(prefers-reduced-motion:no-preference){
    [data-lg-spring]{translate:var(--lg-pull-x,0px) var(--lg-pull-y,0px);scale:var(--lg-grow-x,1) var(--lg-grow-y,1)}
    [data-lg-spring-static]{position:relative}
    [data-lg-spring-raised]{z-index:1}
    [data-lg-spring-light]::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit;opacity:var(--lg-light,0);
      background:radial-gradient(circle at var(--lg-light-x,50%) var(--lg-light-y,50%),rgb(255 255 255 / 25%),transparent 150px)}
  }`;
  document.head.append(style);
  const off=[];
  const on=(el,type,fn,opts)=>{el.addEventListener(type,fn,opts);off.push(()=>el.removeEventListener(type,fn,opts))};
  const listen=(type,fn)=>on(document,type,fn,{capture:true,passive:true});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const properties = ['--lg-pull-x','--lg-pull-y','--lg-grow-x','--lg-grow-y','--lg-light','--lg-light-x','--lg-light-y'];
  const moving = new Map();
  let current, press, frame, previous, cancelledClick, holdTimer;
  function surface(target){
    const node=target?.closest?.('[data-lg-touch]');
    if(!node||!bindings.has(node)||node.closest('[inert]')||node.matches(':disabled,[aria-disabled=true]'))return;
    if(target.closest('button,input,select,a,textarea,[role=button]') && !target.closest('button,input,select,a,textarea,[role=button]').contains(node))return;
    return node;
  }
  function remove(item) {
    const {node} = item;
    moving.delete(node);
    node.removeAttribute('data-lg-spring');
    node.removeAttribute('data-lg-spring-static');
    node.removeAttribute('data-lg-spring-raised');
    node.removeAttribute('data-lg-spring-light');
    for (const key of properties) node.style.removeProperty(key);

    if (item === current) cancel();
  }

  function wake() {
    if (frame || !moving.size) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function cancel() {
    clearTimeout(holdTimer);
    document.removeEventListener('touchmove',holdTouch,true);
    current = press = null;
    wake();
  }

  function reset() {
    cancel();
    cancelAnimationFrame(frame);
    frame = 0;
    for (const item of moving.values()) remove(item);
  }

  // Integrate in small time steps so the spring behaves alike at 60 and 120 Hz.
  function spring(axis, goal, dt, damping) {
    const steps = Math.ceil(dt * 240);
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      axis.v += ((goal - axis.x) * axis.stiffness - axis.v * damping) * h;
      axis.x += axis.v * h;
    }
    if (Math.abs(goal - axis.x) > .001 || Math.abs(axis.v) > .025) return true;
    axis.x = goal;
    axis.v = 0;
    return false;
  }

  function tick(now) {
    frame = 0;
    const dt = Math.max(.001, Math.min(.04, (now - previous) / 1000));
    previous = now;
    for (const item of moving.values()) {
      const {node, x, y, growth, light, spotX, spotY, rect} = item;
      if (!node.isConnected) {
        remove(item);
        continue;
      }
      if (item === current && node.matches(':disabled,[aria-disabled=true]')) cancel();
      const active = item === current;
      const pressed = active && press;
      // A fast tap can finish before the first animation frame.
      if (growth.x >= .85) item.finishTap = false;
      const expanding = pressed || item.finishTap;
      const held = pressed && press.held;
      const {o}=item;
      const damping = held ? o.holdDamping : o.releaseDamping;
      const targetX = held ? item.travel * Math.tanh((item.cx - press.x) / o.pullDistance) : 0;
      const targetY = held ? item.travel * Math.tanh((item.cy - press.y) / o.pullDistance) : 0;
      let running = spring(x, targetX, dt, damping);
      running = spring(y, targetY, dt, damping) || running;
      // Give offer tabs a little longer to expand and settle without damping the bounce.
      running = spring(growth, expanding ? 1 : 0, dt * item.zoomRate, expanding ? o.pressDamping : o.releaseDamping) || running;
      running = spring(light, pressed ? item.pressLight : active ? item.hoverLight : 0, dt, o.lightDamping) || running;
      // Exchange width for height as the finger pulls, preserving the enlarged area.
      const scale = 1 + item.zoom * growth.x;
      const pull = (Math.abs(x.x) - Math.abs(y.x)) / item.travel;
      const stretch = 1 + pull * growth.x * item.elasticity;
      // Keep a small gap at the viewport edge even during spring overshoot.
      const room = x.x > 0 ? item.right : rect.left;
      const sx = Math.min(scale * stretch, 1 + 2 * Math.max(0, room - Math.abs(x.x) - 3) / rect.width);
      const sy = scale / stretch;
      if (active) {
        const ratio = v => Math.min(1, Math.max(0, v));
        running = spring(spotX, ratio(.5 + (item.cx - rect.left - rect.width / 2 - x.x) / (rect.width * sx)), dt, o.spotDamping) || running;
        running = spring(spotY, ratio(.5 + (item.cy - rect.top - rect.height / 2 - y.x) / (rect.height * sy)), dt, o.spotDamping) || running;
      }
      if (!active && !running) {
        remove(item);
        continue;
      }
      const style = node.style;
      if (node.hasAttribute('data-lg-spring')) {
        style.setProperty('--lg-pull-x', x.x + 'px');
        style.setProperty('--lg-pull-y', y.x + 'px');
        style.setProperty('--lg-grow-x', sx);
        style.setProperty('--lg-grow-y', sy);
      }
      if (running && !frame) frame = requestAnimationFrame(tick);
      if (!node.hasAttribute('data-lg-spring-light')) continue;
      style.setProperty('--lg-light', light.x);
      if (active) {
        style.setProperty('--lg-light-x', spotX.x * 100 + '%');
        style.setProperty('--lg-light-y', spotY.x * 100 + '%');
      }
    }
  }

  function point(node, event) {
    if (!node || reduced.matches) return cancel();
    if (current?.node !== node) {
      current = moving.get(node);
      if (!current) {
        const rect = node.getBoundingClientRect();
        if (!rect.width || !rect.height) return cancel();
        const {name,o}=bindings.get(node);
        const axis = (x=0)=>({x,v:0,stiffness:o.stiffness});
        const card=rect.height>84||name==='cardPress',travel=o.travel;
        const extent = Math.max(rect.width, rect.height);
        const zoom = card ? 9 / extent : Math.min(.14, 20 / extent);
        const elasticity = card ? .012 : Math.min(.06, 7 / extent);
        current = {node, rect, o, travel, zoom:zoom*o.gain, zoomRate:o.zoomRate, elasticity, right:innerWidth - rect.right,
          x:axis(), y:axis(), growth:axis(), light:axis(), spotX:axis(.5), spotY:axis(.5)};
        moving.set(node, current);
        const css = getComputedStyle(node);
        // Neutral surfaces need a softer highlight. Preserve colored fills and cover art.
        const rgb = css.backgroundColor.match(/^rgba?\((\d+), (\d+), (\d+)/);
        const neutral = rgb && rgb[1] === rgb[2] && rgb[2] === rgb[3];
        const dim=node.localName==='summary'||(neutral&&!css.backgroundImage.includes('gradient(')&&!node.hasAttribute('data-lg-art'));
        current.hoverLight = (dim ? .304 : .352) * (card ? .5 : 1);
        current.pressLight = dim || card ? .62 : 1;
        const staticPosition = css.position === 'static';
        const raise = css.zIndex === 'auto';
        const free = getComputedStyle(node, '::before').content === 'none';
        node.toggleAttribute('data-lg-spring-static', staticPosition && free);
        node.toggleAttribute('data-lg-spring-raised', raise);
        node.toggleAttribute('data-lg-spring-light', free);
        node.setAttribute('data-lg-spring', '');
      }
    }
    const {rect} = current;
    current.cx = event?.clientX ?? rect.left + rect.width / 2;
    current.cy = event?.clientY ?? rect.top + rect.height / 2;
    wake();
  }

  function begin(node, id, event) {
    point(node, event);
    if (!current) return;
    clearTimeout(holdTimer);
    press = {id, x:current.cx, y:current.cy, held:false};
    if (event && !node.closest('[data-no-pull]')) holdTimer = setTimeout(() => {
      if (!press || press.id !== id) return;
      press.held = true;
      if (event.pointerType === 'touch') document.addEventListener('touchmove',holdTouch,{capture:true,passive:false});
      wake();
    }, bindings.get(node).o.holdMs);
    current.spotX.x = (press.x - current.rect.left) / current.rect.width;
    current.spotY.x = (press.y - current.rect.top) / current.rect.height;
    // Give even a tap shorter than one frame a visible impulse.
    current.growth.v = Math.max(12, current.growth.v);
  }

  const isPressed = event => !!press && press.id === event.pointerId;
  const isHeld = event => isPressed(event) && press.held;
  listen('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    cancelledClick = null;
    begin(surface(event.target), event.pointerId, event);
  });
  // Leave ordinary swipes native. After a hold, keep the finger on the surface.
  function holdTouch(event) {
    if (event.touches.length > 1) return cancel();
    if (press?.held && event.cancelable) event.preventDefault();
  }
  listen('pointermove', event => {
    if (!event.isPrimary) return;
    if (isPressed(event)) {
      if (!(event.buttons & 1)) return cancel();
      point(current.node, event);
    } else if (!press && !event.buttons && event.pointerType === 'mouse') {
      point(surface(event.target), event);
    }
  });
  listen('pointerout', event => {
    if (!press && current && !current.node.contains(event.relatedTarget)) cancel();
  });
  listen('pointerup', event => {
    if (!isPressed(event)) return;
    const {rect, node} = current;
    clearTimeout(holdTimer);
    document.removeEventListener('touchmove',holdTouch,true);
    press = null;
    const outside = event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
    if (!outside && bindings.get(node)?.name==='offerPress' && current.growth.x < .85) {
      current.finishTap = true;
    }
    if (outside) cancelledClick = node;
    if (!outside && event.pointerType === 'mouse') point(node, event);
    else cancel();
  });
  on(document,'click', event => {
    if (!event.detail || !cancelledClick?.contains(event.target)) return;
    cancelledClick = null;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
  on(document,'dragstart', event => {
    if (press && current.node.contains(event.target)) event.preventDefault();
  }, true);
  listen('pointercancel', event => { if (isPressed(event)) cancel(); });
  listen('keydown', event => {
    if (event.key === 'Escape') cancel();
    if (!press && !event.repeat && [' ', 'Enter'].includes(event.key)) begin(surface(event.target), event.key);
  });
  listen('keyup', event => { if (press?.id === event.key) cancel(); });
  listen('focusout', () => { if (typeof press?.id === 'string') cancel(); });
  listen('scroll', cancel);
  on(window,'blur',reset);on(window,'resize',reset);on(document,'visibilitychange',reset);on(reduced,'change',reset);
  return {isHeld,cancel,release(node){
    if(cancelledClick===node)cancelledClick=null;
    if(current?.node===node)cancel();
    if(moving.has(node))remove(moving.get(node));
  },destroy(){reset();style.remove();off.forEach(f=>f())}};
}

export function bindGesture(ctx){
  const {el,name,o,listen,clean,restore}=ctx;
  if(['surfacePress','cardPress','offerPress'].includes(name)){
    if(!users++)session=presses();
    bindings.set(el,{name,o});el.setAttribute('data-lg-touch','');
    const cancel=()=>session.release(el);
    clean.push(()=>{
      bindings.delete(el);el.removeAttribute('data-lg-touch');
      if(!--users){session.destroy();session=null}
    });
    return {cancel};
  }
  if(name==='sheetDrag')return grip(ctx);
  if(!['cardTilt','statTilt','reviewTilt'].includes(name))return;
  const review=name==='reviewTilt',face=el.querySelector('[data-lg-face]')||el.firstElementChild||el;
  const props=['--lg-sx','--lg-sy','--lg-px','--lg-py'];
  restore(face,'transition','transform',...props);
  const original=face.style.transform;
  let frame=0,point,held=false,timer;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const transition=ms=>{face.style.transition=(review?['transform']:props).map(k=>k+' '+ms+'ms '+curves.tilt).join(',')};
  if(!review){
    if(typeof CSS!=='undefined'&&CSS.registerProperty&&!registered){
      for(const [i,key] of props.entries())try{
        CSS.registerProperty({name:key,syntax:'<number>',inherits:true,initialValue:i<2?'1':'0'});
      }catch{/* Already registered by another copy of this module. */}
      registered=true;
    }
    face.style.transform='matrix3d(var(--lg-sx,1),0,0,var(--lg-px,0),0,var(--lg-sy,1),0,var(--lg-py,0),0,0,1,0,0,0,0,1)';
  }
  function reset(){
    clearTimeout(timer);held=false;cancelAnimationFrame(frame);frame=0;
    transition(calm()?0:el.matches(':hover')?o.enterMs:o.returnMs);
    if(review)face.style.transform=original;
    else for(const prop of props)face.style.removeProperty(prop);
  }
  function update(){
    frame=0;
    if(!el.isConnected||calm())return reset();
    const rect=el.getBoundingClientRect(),event=point;
    if(!rect.width||!rect.height)return reset();
    transition(el.matches(':hover')?o.enterMs:o.returnMs);
    if(review){
      const x=Math.max(-1,Math.min(1,2*(event.clientX-rect.left)/rect.width-1));
      const y=Math.max(-1,Math.min(1,2*(event.clientY-rect.top)/rect.height-1));
      face.style.transform='perspective('+o.perspective+'px) rotateX('+(-y*o.angle)+'deg) rotateY('+(x*o.angle)+'deg) scale('+o.scale+')';
    }else{
      const group=el.parentElement,maxInset=o.inset;
      const halfWidth = rect.width / 2;
      const halfHeight = rect.height / 2;
      if (!halfWidth || !halfHeight) return;
      const x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / halfWidth - 1));
      const y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / halfHeight - 1));
      const strength = Math.max(Math.abs(x), Math.abs(y));
      const gaps = getComputedStyle(group);
      // Share the free space so the gap holds while one card resets and another tilts.
      const outwardX = Math.max(0, ((parseFloat(gaps.columnGap) || 0) - 6) / 2);
      const outwardY = Math.max(0, ((parseFloat(gaps.rowGap) || 0) - 6) / 2);
      const inset = Math.min(maxInset, halfWidth / 2, halfHeight / 2);
      // The hovered corner has the greatest perspective divisor. Limit the
      // difference between the two corners by the inset and outward budgets.
      const depth = strength * Math.min(
        (inset + outwardX) / (rect.width - inset + outwardX),
        (inset + outwardY) / (rect.height - inset + outwardY)
      );
      const direction = Math.abs(x) + Math.abs(y) || 1;
      const values = [
        (1 - depth) * (1 + outwardX * strength / halfWidth),
        (1 - depth) * (1 + outwardY * strength / halfHeight),
        depth * x / (direction * halfWidth),
        depth * y / (direction * halfHeight)
      ];
      props.forEach((k,i)=>face.style.setProperty(k,values[i]));
    }
  }
  listen(el,'pointerdown',e=>{
    reset();
    if(!review&&e.button===0&&!bindings.has(el))timer=setTimeout(()=>held=true,170);
  });
  listen(el,'pointermove',e=>{
    if((review&&e.pointerType!=='mouse')||calm()||!matchMedia('(any-hover: hover)').matches)return reset();
    if(review&&e.buttons)return reset();
    if(!review&&!(session?.isHeld(e)||held))return;
    point=e;
    if(!review)update();else if(!frame)frame=requestAnimationFrame(update);
  },{passive:true});
  for(const type of ['pointercancel','lostpointercapture','pointerleave','pointerup'])listen(el,type,reset);
  listen(window,'blur',reset);listen(window,'scroll',reset,true);listen(media,'change',reset);
  // A manual sample uses the same geometry as hover, even on touch-only
  // preview devices. Native pointer and hold rules remain unchanged.
  return {cancel:reset,play({point:sample}={}){
    if(!sample)return Promise.resolve(true);
    if(!Number.isFinite(sample.x)||!Number.isFinite(sample.y))throw TypeError('Expected viewport coordinates');
    point={clientX:sample.x,clientY:sample.y};
    cancelAnimationFrame(frame);update();
    const jobs=face.getAnimations().filter(a=>review?a.transitionProperty==='transform':props.includes(a.transitionProperty));
    return Promise.all(jobs.map(a=>a.finished)).then(()=>true,()=>false);
  }};
}
let registered=false;

function grip({el,o,listen,restore,start,cancel}){
  const handle=el.querySelector('[data-lg-grip]')||el;
  let drag,moved=false;
  restore(handle,'touch-action');handle.style.touchAction='none';
  restore(el,'transform');
  const initial=el.style.transform;
  listen(handle,'pointerdown',e=>{
    if(!e.isPrimary||e.button)return;
    cancel();moved=false;
    drag={id:e.pointerId,start:e.clientY,y:e.clientY,time:e.timeStamp,velocity:0};
    if(e.isTrusted)handle.setPointerCapture(e.pointerId);
  });
  listen(handle,'pointermove',e=>{
    if(drag?.id!==e.pointerId)return;
    const dt=e.timeStamp-drag.time;
    if(dt>0){
      const speed=(e.clientY-drag.y)/dt;
      drag.velocity=dt>80?speed:.35*drag.velocity+.65*speed;
      drag.y=e.clientY;drag.time=e.timeStamp;
    }
    const distance=e.clientY-drag.start;
    moved ||= Math.abs(distance)>=5;
    if(calm()||(!drag.active&&distance<5))return;
    drag.active=true;
    el.style.transform='translate3d(0,'+Math.max(0,distance)+'px,0)';
  });
  function end(e){
    if(e.pointerId!==drag?.id)return;
    const d=e.clientY-drag.start,v=e.timeStamp-drag.time<80?drag.velocity:0;
    const close=e.type==='pointerup'&&(d>o.threshold||(d>o.flickDistance&&v>o.flickSpeed));
    const active=drag.active;drag=null;
    const from=getComputedStyle(el).transform;
    el.style.transform=initial;
    if(close&&!el.dispatchEvent(new CustomEvent('glass:dismiss',{bubbles:true,cancelable:true})))return;
    if(close&&dragClose.has(el)){dragClose.get(el)(from);return}
    const t=start();
    if(!calm()&&(active||close))t.animate(el,[{transform:from},{transform:close?'translate3d(0,100%,0)':initial||'none'}],close?o.closeMs:o.returnMs,close?curves.exit:curves.travel,{fill:'both'});
    if(close)t.success.push(()=>{el.hidden=true;el.dispatchEvent(new CustomEvent('glass:close',{bubbles:true}))});
    t.done();
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])listen(handle,type,end);
  listen(el,'click',e=>{if(moved&&e.detail){moved=false;e.stopPropagation();e.preventDefault()}},true);
  return {cancel(){cancel();drag=null;el.style.transform=initial}};
}

export function bindScroll(ctx){
  const {name,el,o,start,cancel,listen,restore,clean}=ctx;
  if(name==='scroll'){
    return {play({target,position=0,obstacle,end=false,update}={}){
      const t=start(),near=el.scrollHeight-el.clientHeight-el.scrollTop<=o.nearEnd;
      update?.();
      const offset=obstacle?.getBoundingClientRect().bottom??(el===document.scrollingElement?0:el.getBoundingClientRect().top);
      const top=end?el.scrollHeight:target?el.scrollTop+target.getBoundingClientRect().top-offset:position;
      const smooth=!calm()&&(!end||near);
      const dest=Math.max(0,Math.min(top,el.scrollHeight-el.clientHeight));
      el.scrollTo({top,behavior:smooth?'smooth':'instant'});
      if(!smooth||Math.abs(dest-el.scrollTop)<1)return t.done();
      let prior=el.scrollTop,still=0;
      t.clean.push(()=>el.scrollTo({top:el.scrollTop,behavior:'instant'}));
      return t.frame(()=>{
        still=prior===el.scrollTop?still+1:0;prior=el.scrollTop;
        return Math.abs(prior-dest)>=1&&still<8;
      });
    }};
  }
  if(name==='directoryScroll'){
    const target=el===document.scrollingElement?window:el;
    for(const type of ['wheel','pointerdown','touchstart','keydown'])listen(target,type,cancel,{passive:true,capture:true});
    return {play(p={}){
      const t=start();
      const destination=()=>p.target?el.scrollTop+p.target.getBoundingClientRect().top-
        (typeof p.top==='function'?p.top():p.top??(target===window?0:el.getBoundingClientRect().top))-
        (parseFloat(getComputedStyle(p.target).scrollMarginTop)||0):p.position||0;
      const from=el.scrollTop;
      const distance=Math.max(0,Math.min(destination(),el.scrollHeight-el.clientHeight))-from;
      if(calm()||!distance){el.scrollTop=from+distance;return t.done()}
      const travel=Math.sign(distance)*Math.min(Math.abs(distance),el.clientHeight*o.viewports);
      const skip=distance-travel,fade=p.fade||el,old=fade.style.opacity;
      const duration=skip?o.jumpMs:Math.min(o.maxDuration,o.baseMs+Math.sqrt(Math.abs(distance))*6);
      if(skip)t.clean.push(()=>fade.style.opacity=old);
      let begin;
      return t.frame(now=>{
        begin??=now;
        const k=calm()||!duration?1:Math.min(1,(now-begin)/duration);
        const f=1-(1-k)**3*(1+3*k);
        if(skip){const a=Math.min(1,Math.abs(f-.5)*3);fade.style.opacity=a*a*(3-2*a)}
        target.scrollTo({top:f>=.5?destination()-travel*(1-f):from+travel*f,behavior:'instant'});
        return k<1;
      });
    }};
  }
  if(!['rail','tagRail','tabRail','stripReveal'].includes(name))return;
  const tabs=name==='tabRail',limit=()=>Math.max(0,el.scrollWidth-el.clientWidth);
  const rtl=name==='stripReveal'&&getComputedStyle(el).direction==='rtl';
  const clamp=n=>rtl?Math.max(-limit(),Math.min(0,n)):Math.max(0,Math.min(limit(),n));
  const inset=()=>parseFloat(getComputedStyle(el).paddingLeft)+o.fadeWidth;
  let motion,drag,suppress=false;
  if(name==='stripReveal'){
    // Keep native swipes. Only an actual selection starts the tab glide.
    for(const event of ['pointerdown','wheel'])listen(el,event,cancel,{passive:true});
    return {play({track,item}){
      // Use resting geometry, independent of the scale spring during a press.
      const css=getComputedStyle(el),x=el.scrollLeft;
      const left=track.offsetLeft+track.clientLeft+item.x;
      const padding=value=>Number.isFinite(parseFloat(value))?parseFloat(value):o.fadeWidth;
      const start=left-padding(css.scrollPaddingLeft);
      const end=left+item.w+padding(css.scrollPaddingRight)-el.clientWidth;
      if(x<=start&&x>=end){cancel();return Promise.resolve(true)}
      return glide(x>start?Math.floor(start):Math.ceil(end),'tab');
    }};
  }
  function edges(){
    const x=clamp(el.scrollLeft),y=limit()-x,w=o.fadeWidth;
    if(tabs){
      const left=Math.min(inset(),x),right=Math.min(inset(),y);
      el.style.maskImage='linear-gradient(90deg,transparent '+(left-w)+'px,#000 '+left+'px,#000 calc(100% - '+right+'px),transparent calc(100% - '+(right-w)+'px))';
    }else if(name==='tagRail'){
      el.style.maskImage=x>.5||y>.5?'linear-gradient(90deg,'+(x>.5?'transparent':'#000')+',#000 '+w+'px,#000 calc(100% - '+w+'px),'+(y>.5?'transparent':'#000')+')':'none';
    }
  }
  if(name!=='rail'){
    restore(el,'mask-image','-webkit-mask-image');
    const size=new ResizeObserver(edges);size.observe(el);clean.push(()=>size.disconnect());
    listen(el,'scroll',edges,{passive:true});if(document.fonts)listen(document.fonts,'loadingdone',edges);edges();
  }
  function glide(x,mode){
    const target=clamp(x);
    if(calm()){cancel();el.scrollLeft=target;return Promise.resolve(true)}
    if(motion){Object.assign(motion,{target,mode});return motion.t.result}
    const position=el.scrollLeft;
    if(position===target)return Promise.resolve(true);
    const t=start();
    motion={position,target,mode,speed:0,last:performance.now(),t};
    t.clean.push(()=>motion=null);
    return t.frame(now=>{
      if(calm()){if(motion.mode!=='coast')el.scrollLeft=motion.target;return false}
      // Tab reveal follows wall time. Input and inertia retain their bounded step.
      const elapsed=Math.max(0,motion.mode==='tab'?now-motion.last:Math.min(now-motion.last,32));
      motion.last=Math.max(now,motion.last);
      const remaining=motion.target-motion.position,tau=o[motion.mode+'Ms'],decay=Math.exp(-elapsed/tau);
      const velocity=remaining>0?Math.min(motion.speed,remaining/tau):Math.max(motion.speed,remaining/tau);
      const rate=velocity-remaining/tau;
      motion.position=motion.target+(rate*elapsed-remaining)*decay;
      motion.speed=(velocity-rate*elapsed/tau)*decay;
      if(Math.abs(motion.target-motion.position)<.5&&Math.abs(motion.speed)<.015){el.scrollLeft=motion.target;return false}
      el.scrollLeft=motion.position;
    });
  }
  listen(el,'wheel',e=>{
    if(!matchMedia('(hover: hover) and (pointer: fine)').matches||e.ctrlKey||e.defaultPrevented||!e.cancelable||drag?.active)return;
    if(!e.shiftKey&&(!tabs||e.deltaX)){if(e.deltaX)cancel();return}
    const delta=(e.deltaY||e.deltaX)*(e.deltaMode===1?16:e.deltaMode===2?el.clientWidth:1);
    if(!delta||!limit())return;
    const continuing=motion?.mode==='wheel'&&(motion.target-motion.position)*delta>0;
    const from=continuing?motion.target:motion?.position??el.scrollLeft;
    const next=clamp(from+Math.min(el.clientWidth*.6,Math.abs(delta))*Math.sign(delta));
    if(next===from&&!e.shiftKey)return;
    e.preventDefault();glide(next,'wheel');
  },{passive:false});
  listen(el,'pointerdown',e=>{
    if(!e.isPrimary)return;
    cancel();suppress=false;
    if(e.button||e.pointerType!=='mouse'||!limit()||e.target.closest('input,textarea,select,[contenteditable]')||getComputedStyle(e.target).userSelect==='text')return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastTime:e.timeStamp,speed:0};
    if(tabs)e.stopPropagation();
  },true);
  listen(window,'pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    if(!(e.buttons&1)){drag=null;return}
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.active){
      if(session?.isHeld(e)){drag=null;return}
      if(Math.max(Math.abs(dx),Math.abs(dy))<5)return;
      if(Math.abs(dx)<=Math.abs(dy)){drag=null;return}
      session?.cancel();
      drag.active=suppress=true;drag.start=el.scrollLeft;
      if(e.isTrusted)el.setPointerCapture(e.pointerId);
    }
    const dt=e.timeStamp-drag.lastTime;
    if(dt>0){
      const v=Math.max(-2,Math.min(2,(drag.lastX-e.clientX)/dt));
      drag.speed+=(v-drag.speed)*(1-Math.exp(-dt/(v*drag.speed<0?12:36)));
      drag.lastX=e.clientX;drag.lastTime=e.timeStamp;
    }
    drag.next=clamp(drag.start-dx);
    glide(drag.next,'drag');
  },true);
  function end(e){
    if(!drag||drag.id!==e.pointerId)return;
    const {active,next,speed,lastTime}=drag;drag=null;
    if(!active||e.type!=='pointerup'||calm())return;
    const target=clamp(next+speed*Math.exp(-Math.max(0,e.timeStamp-lastTime-16)/32)*185);
    if(Math.abs(target-next)>2)glide(target,'coast');
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])listen(window,type,end,true);
  listen(window,'blur',()=>{drag=null});
  for(const type of ['dragstart','selectstart'])listen(el,type,e=>{if(drag)e.preventDefault()});
  listen(el,'click',e=>{if(suppress&&e.detail){suppress=false;e.stopImmediatePropagation();e.preventDefault()}},true);
  return {cancel(){drag=null;cancel()},play({target,position,mode='tab'}={}){
    if(!['wheel','coast','tab','drag'].includes(mode))throw TypeError('Unknown scroll mode');
    if(target&&!tabs){
      const box=el.getBoundingClientRect(),rect=target.getBoundingClientRect();
      if(rect.left<box.left-.5||rect.right>box.right+.5){
        const right=box.right-parseFloat(getComputedStyle(el).paddingRight);
        el.scrollLeft+=rect.left<box.left?rect.left-box.left:Math.max(0,rect.right-right);
      }
      return Promise.resolve(true);
    }
    if(target){
      const track=target.offsetParent;
      const offset=target.offsetLeft+(track?.offsetParent===el?track.offsetLeft:0);
      const gap=inset(),left=offset-gap,right=offset+target.offsetWidth+gap-el.clientWidth;
      position=Math.max(right,Math.min(left,el.scrollLeft));
    }
    if(!Number.isFinite(position))throw TypeError('Expected a scroll target or position');
    return glide(position,mode);
  }};
}
