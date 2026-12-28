import {isMotion,motionPresets} from './motion-presets.js';
import {installMotion} from './effects.js';
import {preset,parsePreset,presets} from './presets.js';
import {keepStyle,radiusOf} from './base.js';
import {field,disclosure} from './interactions.js';

const installed=new WeakMap();
let observer, count=0;
function dispose(el){
  const group=installed.get(el);
  if(group)for(const handle of [...group.slots.values()])handle.destroy();
}
function watch(el,handle,clean,slot) {
  const group=installed.get(el)||{previous:el.getAttribute('data-lg-preset'),slots:new Map()};
  installed.set(el,group);
  group.slots.set(slot,handle);
  el.setAttribute('data-lg-preset','');
  if(!count++){
    observer=new MutationObserver(records=>{
      for(const record of records) for(const n of record.removedNodes){
        if(n.nodeType!==1 || n.isConnected || n.localName==='lg-layer' || n instanceof SVGElement)continue;
        dispose(n);
        for(const child of n.querySelectorAll('[data-lg-preset]'))dispose(child);
      }
    });
    observer.observe(document,{childList:true,subtree:true});
  }
  clean.push(()=>{
    group.slots.delete(slot);
    if(!--count){observer.disconnect();observer=null}
    if(group.slots.size)return;
    const {previous}=group;
    installed.delete(el);
    if(previous===null)el.removeAttribute('data-lg-preset');
    else el.setAttribute('data-lg-preset',previous);
  });
}

// Reuse the store's two visibility bands for long lists. One observer pair
// per document, not per icon. Focus and first contact bypass deferred work.
let warm,retain,icons=0;
const cards=new WeakMap();
function observeCard(el,show,hide,listen,clean){
  if(!icons++){
    warm=new IntersectionObserver(entries=>{
      for(const e of entries)if(e.isIntersecting)cards.get(e.target)?.show();
    },{rootMargin:'200px'});
    retain=new IntersectionObserver(entries=>{
      for(const e of entries)if(!e.isIntersecting)cards.get(e.target)?.hide();
    },{rootMargin:'700px'});
  }
  cards.set(el,{show,hide});
  warm.observe(el);retain.observe(el);
  listen(el,'focus',show);
  listen(el,'pointerdown',show,true);
  clean.push(()=>{
    warm.unobserve(el);retain.unobserve(el);cards.delete(el);
    if(!--icons){warm.disconnect();retain.disconnect();warm=retain=null}
  });
  const box=el.getBoundingClientRect();
  if(box.top<=innerHeight+200&&box.bottom>=-200&&box.left<=innerWidth+200&&box.right>=-200)show();
}

function paint(o) {
  const {ior,depth,bezel,gap,blur,saturate,amount,shine,glow,rim,shade}=o;
  const rgb=o.tint.slice(1).match(/../g).map(hex=>parseInt(hex,16));
  return {ior,depth,bezel,gap,blur,saturate,amount,shine,glow,rim,shade,tint:'rgba('+rgb.join(',')+','+o.opacity+')'};
}
// Reuse the same nine-slice rim as a dark navigation button. No separate
// filter or event listeners per item, and no dependency on a header.
function setupStrip(glass,el,controller,o,listen,clean) {
  const viewport=el.parentElement;
  let scroll;
  if(viewport?.hasAttribute('data-glass-scroll')){
    viewport.setAttribute('data-lg-strip-scroll','');
    scroll=installMotion(viewport,'stripReveal',motionPresets.tabRail,listen,clean);
    controller.reveal=item=>scroll.play({track:el,item});
    clean.push(()=>{delete controller.reveal;viewport.removeAttribute('data-lg-strip-scroll')});
  }
  const icon=presets.icon;
  const lighting={o:{...icon,light:0,back:.4,side:.4,scale:1,rim:o.rim,shine:o.itemShine,shade:o.itemShade}};
  const restore=keepStyle(el,['--lg-rim-image','--lg-rim-width','--lg-rim-inset']);
  const render=()=>{
    const item=controller.items[0]?.el;
    if(!item||controller.dead)return;
    const w=item.offsetWidth,h=item.offsetHeight;
    if(!w||!h)return;
    const style=glass.rim(lighting,w,h,Math.min(h/2,radiusOf(item,w,h)));
    el.style.setProperty('--lg-rim-width',style.borderWidth);
    el.style.setProperty('--lg-rim-image',style.borderImage);
    el.style.setProperty('--lg-rim-inset',style.inset);
    el.setAttribute('data-lg-strip','');
  };
  const size=new ResizeObserver(render);
  size.observe(el);render();
  clean.push(()=>{size.disconnect();el.removeAttribute('data-lg-strip');restore()});
  return scroll;
}

export function mount(glass,el,recipe,changes) {
  if(!(el instanceof HTMLElement))throw TypeError('Expected an HTMLElement');
  const {name,values:o}=typeof recipe==='string'?preset(recipe,changes):parsePreset(recipe);
  const knob=name==='switch'||name==='slider', tabs=name==='tabs'||name==='strip';
  if(knob && !el.querySelector(name==='switch'?'input[type=checkbox]':'input[type=range]'))throw TypeError('Expected a native '+name+' input inside the host');
  if(name==='input' && !el.matches('input,textarea') && !el.querySelector('input,textarea'))throw TypeError('Missing input');
  if(name==='burger' && el.querySelectorAll(':scope > :not(lg-layer)').length<2)throw TypeError('Expected a trigger and a list');
  const slot=!isMotion(name)?'glass':/Press$|Tilt$|Rail$|Caret$/.exec(name)?.[0].toLowerCase()||name;
  installed.get(el)?.slots.get(slot)?.destroy();
  const clean=[],listen=(node,type,fn,options)=>{
    node.addEventListener(type,fn,options);
    clean.push(()=>node.removeEventListener(type,fn,options));
  };
  let controller=null, actions={},dead=false;
  const destroy=()=>{
    if(dead)return;
    dead=true;
    if(controller && glass.get(el)===controller)glass.remove(el);
    for(const undo of clean.reverse())undo();
  };
  const use=(type,options)=>{
    glass.remove(el);
    controller=glass(el,{...options,type});
  };
  try {
    if(isMotion(name))actions=installMotion(el,name,o,listen,clean);
    else if(tabs||knob){
      clean.push(keepStyle(el,['--glass-accent','--glass-pill']));
      el.style.setProperty('--glass-accent',o.accent);
      const {speed,damping,stretch,grow,liftSpeed,interrupt}=o;
      const travel={speed,damping,stretch,grow,liftSpeed,interrupt};
      let scroll;
      if(tabs){
        el.style.setProperty('--glass-pill',o.pill);
        // Use the same moving lens and spring. The scrolling strip has no shared pane.
        const drop={...travel,mono23:true,holdDelay:o.holdDelay,zoom:o.zoom};
        if(name==='strip')drop.surface={blur:o.blur,saturate:o.saturate};
        use('tabs',{...paint(o),bar:name!=='strip',drop});
        if(name==='strip')scroll=setupStrip(glass,el,controller,o,listen,clean);
      } else {
        const {ior,depth,bezel,gap,blur,saturate,shine,glow,rim,shade,glint}=o;
        use(name,{drop:{...travel,ior,depth,bezel,gap,blur,saturate,shine,glow,rim,shade,glint}});
      }
      actions.cancel=()=>{scroll?.cancel();controller.cancel()};
    } else if(name==='burger'){
      use('menu',{...paint(o),motion:o});
      actions={open:()=>controller.open(),close:()=>controller.close(),toggle:()=>controller.toggle(),cancel:()=>controller.close()};
    } else if(name.endsWith('Glass')){
      use('panel',paint(o));
      if(name==='headerGlass'){
        const mask='linear-gradient(to top,transparent 6px,#00000008 16px,#0003 28px,#0007 40px,#000b 51px,#000e 62px,#000000fb 72px,#000 80px)';
        controller.view.style.webkitMaskImage=mask;
        controller.view.style.maskImage=mask;
      }
      actions.cancel=()=>{};
    } else if(name==='input'){
      actions=field(el,o,listen,clean);
    } else if('openMs' in o){
      if(o.tint)use('panel',paint(o));
      actions=disclosure(el,name,o,listen,clean,controller);
    } else {
      const show=()=>{if(!dead&&!controller)use('button',{...paint(o),motion:o})};
      if(name==='cardIcon'&&typeof IntersectionObserver!=='undefined'){
        observeCard(el,show,()=>{
          if(!controller||el.matches(':focus'))return;
          if(glass.get(el)===controller)glass.remove(el);
          controller=null;
        },listen,clean);
      }else show();
      const key=e=>e.key===' '||e.key==='Enter';
      const release=()=>{if(controller?.id===-1)controller.lift({pointerId:-1})};
      listen(el,'keydown',e=>{
        if(!key(e)||e.repeat||e.defaultPrevented)return;
        show();if(controller.press.to)return;
        const b=el.getBoundingClientRect();
        controller.down({pointerId:-1,clientX:b.x+b.width/2,clientY:b.y+b.height/2});
      });
      listen(el,'keyup',e=>{if(key(e))release()});
      listen(el,'blur',release);
      actions.cancel=()=>{if(controller?.press.to)controller.lift({pointerId:controller.id})};
    }
    const handle={get controller(){return controller},destroy};
    for(const [key,fn] of Object.entries(actions))handle[key]=(...args)=>{if(!dead)return fn(...args);if(key==="play")return Promise.resolve(false)};
    watch(el,handle,clean,slot);
    return handle;
  } catch(error) {destroy();throw error}
}
