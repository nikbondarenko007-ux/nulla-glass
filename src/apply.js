import {preset,parsePreset,presets} from './presets.js';
import {keepStyle,radiusOf} from './base.js';
import {field,disclosure} from './interactions.js';

const installed=new WeakMap();
let observer, count=0;
function watch(el,handle,clean) {
  const previous=el.getAttribute('data-lg-preset');
  installed.set(el,handle);
  el.setAttribute('data-lg-preset','');
  if(!count++){
    observer=new MutationObserver(records=>{
      for(const record of records) for(const n of record.removedNodes){
        if(n.nodeType!==1 || n.isConnected || n.localName==='lg-layer' || n instanceof SVGElement)continue;
        installed.get(n)?.destroy();
        for(const child of n.querySelectorAll('[data-lg-preset]'))installed.get(child)?.destroy();
      }
    });
    observer.observe(document,{childList:true,subtree:true});
  }
  clean.push(()=>{
    installed.delete(el);
    if(previous===null)el.removeAttribute('data-lg-preset');
    else el.setAttribute('data-lg-preset',previous);
    if(!--count){observer.disconnect();observer=null}
  });
}

function paint(o) {
  const {ior,depth,bezel,gap,blur,saturate,amount,shine,glow,rim,shade}=o;
  const rgb=o.tint.slice(1).match(/../g).map(hex=>parseInt(hex,16));
  return {ior,depth,bezel,gap,blur,saturate,amount,shine,glow,rim,shade,tint:'rgba('+rgb.join(',')+','+o.opacity+')'};
}
// Reuse the same nine-slice rim as a dark navigation button. No separate
// filter or event listeners per item, and no dependency on a header.
function stripRim(glass,el,controller,o,clean) {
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
}

export function mount(glass,el,recipe,changes) {
  if(!(el instanceof HTMLElement))throw TypeError('Expected an HTMLElement');
  const {name,values:o}=typeof recipe==='string'?preset(recipe,changes):parsePreset(recipe);
  const knob=name==='switch'||name==='slider', tabs=name==='tabs'||name==='strip';
  if(knob && !el.querySelector(name==='switch'?'input[type=checkbox]':'input[type=range]'))throw TypeError('Expected a native '+name+' input inside the host');
  if(name==='input' && !el.matches('input,textarea') && !el.querySelector('input,textarea'))throw TypeError('Missing input');
  if(name==='burger' && el.querySelectorAll(':scope > :not(lg-layer)').length<2)throw TypeError('Expected a trigger and a list');
  installed.get(el)?.destroy();
  const clean=[],listen=(node,type,fn)=>{
    node.addEventListener(type,fn);
    clean.push(()=>node.removeEventListener(type,fn));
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
    if(tabs||knob){
      clean.push(keepStyle(el,['--glass-accent','--glass-pill']));
      el.style.setProperty('--glass-accent',o.accent);
      const {speed,damping,stretch,grow,liftSpeed,interrupt}=o;
      const travel={speed,damping,stretch,grow,liftSpeed,interrupt};
      if(tabs){
        el.style.setProperty('--glass-pill',o.pill);
        use('tabs',{...paint(o),drop:{...travel,mono23:name==='tabs',holdDelay:o.holdDelay,zoom:o.zoom}});
        if(name==='strip')stripRim(glass,el,controller,o,clean);
      } else {
        const {ior,depth,bezel,gap,blur,saturate,shine,glow,rim,shade,glint}=o;
        use(name,{drop:{...travel,ior,depth,bezel,gap,blur,saturate,shine,glow,rim,shade,glint}});
      }
      actions.cancel=()=>controller.cancel();
    } else if(name==='burger'){
      use('menu',{...paint(o),motion:o});
      actions={open:()=>controller.open(),close:()=>controller.close(),toggle:()=>controller.toggle(),cancel:()=>controller.close()};
    } else if(name==='input'){
      actions=field(el,o,listen,clean);
    } else if('openMs' in o){
      if(o.tint)use('panel',paint(o));
      actions=disclosure(el,name,o,listen,clean,controller);
    } else {
      use('button',{...paint(o),motion:o});
      const key=e=>e.key===' '||e.key==='Enter';
      const release=()=>{if(controller.id===-1)controller.lift({pointerId:-1})};
      listen(el,'keydown',e=>{
        if(!key(e)||e.repeat||e.defaultPrevented||controller.press.to)return;
        const b=el.getBoundingClientRect();
        controller.down({pointerId:-1,clientX:b.x+b.width/2,clientY:b.y+b.height/2});
      });
      listen(el,'keyup',e=>{if(key(e))release()});
      listen(el,'blur',release);
      actions.cancel=()=>{if(controller.press.to)controller.lift({pointerId:controller.id})};
    }
    const handle={controller,destroy};
    for(const [key,fn] of Object.entries(actions))handle[key]=()=>{if(!dead)fn()};
    watch(el,handle,clean);
    return handle;
  } catch(error) {destroy();throw error}
}

