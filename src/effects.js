// One interruptible timeline per element and effect. Other owners' animations
// (including glass presses on the same element) must never be cancelled.
import {calm} from './spring.js';
import {keepStyle} from './base.js';
import {curves} from './motion-presets.js';
import {navigate,content,layout,typing,favorite} from './transitions.js';
import {bindGesture,bindScroll} from './gestures.js';
import {bindEditor,bindAura,bindStates,chat} from './surfaces.js';

function timeline(){
  let active;
  function cancel(){active?.finish(false)}
  function start(){
    cancel();
    const jobs=[],clean=[],success=[];
    let resolve;
    const result=new Promise(done=>{resolve=done});
    const t={
      result,clean,success,get alive(){return active===t},
      finish(ok){
        if(!t.alive)return;
        active=null;
        try {if(ok)for(const fn of success)fn()}
        finally {for(const fn of clean.reverse())fn();resolve(ok)}
      },
      animate(el,frames,duration,easing=curves.out,extra={}){
        if(!el||!t.alive||!el.animate||(!duration&&!extra.delay))return;
        const a=el.animate(frames,{duration,easing,...extra});
        jobs.push(a.finished);
        clean.push(()=>a.cancel());
        return a;
      },
      wait(task){jobs.push(task)},
      done(){
        if(!jobs.length)t.finish(true);
        else Promise.all(jobs).then(()=>t.finish(true),()=>t.finish(false));
        return result;
      },
      frame(draw){
        let id;
        const next=now=>{
          if(!t.alive)return;
          if(draw(now)===false)t.finish(true);
          else if(t.alive)id=requestAnimationFrame(next);
        };
        id=requestAnimationFrame(next);
        clean.push(()=>cancelAnimationFrame(id));
        return result;
      }
    };
    active=t;return t;
  }
  return {start,cancel};
}

export function installMotion(el,name,o,listen,clean){
  const {start,cancel}=timeline();
  const ctx={el,name,o,listen,clean,start,cancel,restore:(target,...keys)=>clean.push(keepStyle(target,keys))};
  if(name==='tabContent'||name==='panelSwap'){
    const previous=[...el.children].map(node=>({node,inert:node.inert,restore:keepStyle(node,['visibility'])}));
    clean.push(()=>{for(const p of previous){p.node.inert=p.inert;p.restore()}});
  }
  let actions=bindGesture(ctx) || bindScroll(ctx) || bindEditor(ctx) || bindAura(ctx) || bindStates(ctx) || chat(ctx);
  if(!actions){
    function play(p={}){
      if(name==='page')return navigate(ctx,p);
      if(['tabContent','panelSwap','resize','list'].includes(name))return layout(ctx,p);
      const t=start();
      try{
        if(name==='removeCard')t.success.push(()=>{el.hidden=true});
        if(name==='favorite')favorite(ctx,t,p);
        else if(!calm()){
          if(name==='typing')typing(ctx,t,p);
          else if(name==='removeCard'){
            t.animate(el,[{opacity:1},{opacity:0}],o.duration,curves.out,{delay:o.delay});
          }else content(t,el,name,o,p);
        }else if(name==='removeCard'&&o.delay){
          t.wait(new Promise(done=>{const timer=setTimeout(done,o.delay);t.clean.push(()=>clearTimeout(timer))}));
        }
        return t.done();
      }catch(error){cancel();throw error}
    }
    actions={play};
  }
  const stop=actions.cancel||cancel;
  clean.push(stop);
  return {cancel:stop,play:actions.play||(()=>Promise.resolve(true))};
}
