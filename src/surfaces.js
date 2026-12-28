import {calm} from './spring.js';
import {keepStyle} from './base.js';
import {curves} from './motion-presets.js';
export {chat} from './chat.js';

let lastRegion;
export function bindAura({name,el:canvas,o,start:begin,clean,listen,restore}){
  if(name!=='launch')return;
  const dimensions=[canvas.width,canvas.height];
  restore(canvas,'opacity');
  const ctx = canvas.getContext('2d', {alpha:false});
  if (!ctx)throw TypeError('Expected a 2D canvas');
  const random = (low, high) => low + Math.random() * (high - low);
  // Clockwise silhouettes. Each curve bounds the illuminated side.
  // The last vertices close the filled area beyond the viewport.
  const forms = [
    [[1.35,1.02],[.78,.94],[.34,.83],[.21,.62],[.38,.46],[.68,.44],[.75,.20],[1.05,.22],[1.42,.22],[2.2,.45],[2.4,1.22],[1.76,1.85]],
    [[-.45,.5],[.02,.39],[.32,.36],[.45,.44],[.56,.62],[.71,.56],[.93,.59],[1.06,.7],[1.48,.74],[2,2],[.5,2.4],[-1,2]],
    [[-.55,.43],[-.03,.44],[.35,.45],[.49,.62],[.38,.83],[.61,.81],[.76,.89],[.78,1.05],[.9,1.42],[.24,2.1],[-1.4,1.72],[-1.4,.56]],
    [[1.14,-.34],[.99,.2],[.8,.28],[.97,.58],[.71,.76],[.31,.74],[.05,.66],[-.02,.5],[-.5,.43],[-1.5,.1],[-1.1,-.98],[.48,-1.3]],
    [[1.5,.42],[1.01,.31],[.74,.28],[.51,.42],[.48,.71],[.32,.64],[.12,.7],[-.06,.83],[-.48,.89],[-.96,-1],[.5,-1.2],[2,-1]]
  ];
  let region = Math.floor(random(0,forms.length));
  if(region===lastRegion)region=(region+Math.floor(random(1,forms.length)))%forms.length;
  lastRegion=region;
  const seed = random(0,Math.PI*2);
  const direction = Math.random() < .5 ? -1 : 1;
  const duration = random(3.5,4.4);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const start = performance.now();
  const {sin,cos,exp,max,min,round} = Math;
  const mask = document.createElement('canvas').getContext('2d',{willReadFrequently:true});
  const points = forms[0].map(()=>[0,0]);
  let pixels,w,h,pad,radius,mw,mh,coverage,temp;
  function size() {
    const ratio = 100 / max(innerWidth,innerHeight,1);
    w = canvas.width = max(1,round(innerWidth*ratio));
    h = canvas.height = max(1,round(innerHeight*ratio));
    pixels = ctx.createImageData(w,h);
    radius = max(2,round(min(w,h)*.13));
    pad = radius*3;
    mw = mask.canvas.width = w + 2*pad;
    mh = mask.canvas.height = h + 2*pad;
    coverage = new Float32Array(mw*mh);
    temp = new Float32Array(mw*mh);
  }
  // Three sliding box filters approximate a Gaussian on a small alpha mask.
  function soften(src,dst,lines,length,stride,step) {
    const weight = 1/(2*radius+1);
    for(let line=0;line<lines;line++){
      const first=line*stride, last=first+(length-1)*step;
      let sum=src[first]*radius;
      for(let k=0;k<=radius;k++) sum+=src[first+k*step];
      for(let p=first;p<=last;p+=step){
        dst[p]=sum*weight;
        sum+=src[min(last,p+(radius+1)*step)]-src[max(first,p-radius*step)];
      }
    }
  }
  function paint(now) {
    if (!canvas.isConnected) return;
    const t = (now-start)*.001;
    const phase = t/duration;
    const index = Math.floor(phase);
    const mix = .5-.5*cos(Math.PI*(phase-index));
    const current = (region+direction*index%forms.length+forms.length)%forms.length;
    const next = (current+direction+forms.length)%forms.length;
    const a = seed+t*.65;
    const shiftX = .09*sin(a), shiftY = .075*cos(a*1.3);
    for(let k=0;k<points.length;k++){
      const from=forms[current][k], to=forms[next][k];
      points[k][0]=pad+w*(from[0]+(to[0]-from[0])*mix+shiftX+.04*sin(a*1.4+k));
      points[k][1]=pad+h*(from[1]+(to[1]-from[1])*mix+shiftY+.032*cos(a+k*1.5));
    }
    mask.clearRect(0,0,mw,mh);
    mask.beginPath();
    const last=points[points.length-1];
    mask.moveTo((last[0]+points[0][0])/2,(last[1]+points[0][1])/2);
    for(let k=0;k<points.length;k++){
      const p=points[k], q=points[(k+1)%points.length];
      mask.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2);
    }
    mask.closePath();
    mask.fill();
    const alpha=mask.getImageData(0,0,mw,mh).data;
    for(let k=0;k<coverage.length;k++) coverage[k]=alpha[4*k+3]/255;
    for(let pass=0;pass<3;pass++){
      soften(coverage,temp,mh,mw,mw,1);
      soften(temp,coverage,mw,mh,1,mw);
    }
    // Both light sources move inside the same soft silhouette.
    const data=pixels.data;
    const dx=.17*cos(a), dy=.14*sin(a);
    for(let j=0,p=0;j<h;j++){
      const y=j/h-.5;
      for(let i=0;i<w;i++,p+=4){
        const x=i/w-.5;
        const fill=coverage[(j+pad)*mw+i+pad];
        const blue=exp(-3.6*(x+dx)**2-5*(y+dy)**2);
        const cyan=exp(-5*(x-dx)**2-6*(y-dy)**2);
        const b=.7*fill*(.18+.82*blue);
        const c=.5*fill*cyan*(1-b);
        data[p] = 17 + (29-17)*b + (25-17)*c;
        data[p+1] = 17 + (113-17)*b + (163-17)*c;
        data[p+2] = 17 + (197-17)*b + (232-17)*c;
        data[p+3] = 255;
      }
    }
    ctx.putImageData(pixels,0,0);
  }
  let id,leaving=false;
  function animate(now){
    if(leaving||!canvas.isConnected)return;
    paint(now);
    if(!still.matches)id=requestAnimationFrame(animate);
  }
  function reset(){
    cancelAnimationFrame(id);
    leaving=false;canvas.style.opacity='1';
    animate(still.matches?start:performance.now());
  }
  const resize=new ResizeObserver(()=>{size();paint(still.matches?start:performance.now())});
  resize.observe(canvas);
  listen(still,'change',()=>{if(!leaving)reset()});
  clean.push(()=>{
    resize.disconnect();cancelAnimationFrame(id);
    [canvas.width,canvas.height]=dimensions;
  });
  size();animate(start);
  return {play({open=false}={}){
    const t=begin();
    if(open){reset();return t.done()}
    let frame,timer;
    t.clean.push(()=>{clearTimeout(timer);cancelAnimationFrame(frame)});
    const hide=()=>{leaving=true;canvas.style.opacity='0';cancelAnimationFrame(id)};
    if(calm()){hide();return t.done()}
    const twice=fn=>{frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(fn)})};
    twice(()=>{
      hide();
      const fade=t.animate(canvas,[{opacity:1},{opacity:0}],o.duration,'cubic-bezier(.32,0,.48,1)');
      const end=()=>{clearTimeout(timer);if(t.alive)twice(()=>t.finish(true))};
      if(fade){
        timer=setTimeout(()=>fade.finish(),o.duration+530);
        fade.finished.then(end,()=>t.finish(false));
      }else end();
    });
    return t.result;
  }};
}

export function bindEditor({el:input,name,o,listen,clean}){
  if(!['caret','searchCaret'].includes(name))return;
  if(!input.matches('input,textarea'))throw TypeError('Expected a text editor');
  const search=name==='searchCaret',forced=matchMedia('(forced-colors: active)');
  const mirror=document.createElement('div'),caret=document.createElement('i');
  const text=mirror.appendChild(document.createTextNode('')),range=document.createRange();
  for(const node of [mirror,caret])node.setAttribute('aria-hidden','true');
  caret.style.cssText='position:absolute;pointer-events:none;z-index:4;width:'+o.width+'px;border-radius:'+(search?0:1)+'px';
  const resize=new ResizeObserver(schedule);
  let frame,composing,restore,blink;
  function clear(){
    cancelAnimationFrame(frame);frame=0;resize.disconnect();
    blink?.cancel();restore?.();restore=null;
    caret.remove();mirror.remove();text.data='';
  }
  function draw(){
    frame=0;
    if(document.activeElement!==input||!input.isConnected||input.type==='password'||input.readOnly||forced.matches)return clear();
    const pos=input.selectionEnd;
    if(pos==null)return clear();
    const showText=search&&composing;
    caret.hidden=!showText&&(composing||pos!==input.selectionStart||!document.hasFocus());
    restore();
    mirror.style.cssText='position:fixed;top:0;left:0;visibility:hidden;pointer-events:none;overflow:hidden;height:0';
    if(caret.hidden){text.data='';return}
    input.style.setProperty('caret-color','transparent','important');
    const css = getComputedStyle(input);
    const multiline = input instanceof HTMLTextAreaElement;
    const left = parseFloat(css.paddingLeft);
    // Single-line editors can report clientLeft including the input padding.
    const edge = multiline ? input.clientLeft : parseFloat(css.borderLeftWidth);
    const innerWidth = multiline ? input.clientWidth : input.offsetWidth - edge - parseFloat(css.borderRightWidth);
    const width = innerWidth - left - parseFloat(css.paddingRight);
    const height = o.height ?? parseFloat(css.fontSize);
    const line = parseFloat(css.lineHeight) || height * 1.2;
    for (const key of ['font','letterSpacing','wordSpacing','textAlign','textIndent','direction','textTransform','fontFeatureSettings']) {
      mirror.style[key] = css[key];
    }
    mirror.style.width = width + 'px';
    mirror.style.whiteSpace = multiline ? 'pre-wrap' : 'pre';
    mirror.style.overflowWrap = 'break-word';
    mirror.style.lineHeight = line + 'px';
    // The sentinel gives an empty line (including a trailing newline) a measurable position.
    text.data = input.value + '\u200b';
    range.setStart(text, pos);
    range.collapse(true);
    const rect = range.getBoundingClientRect();
    const x = Math.max(0, Math.min(width - o.width, rect.left - input.scrollLeft));
    const y = multiline ? parseFloat(css.paddingTop) + rect.top + (rect.height - height) / 2 - input.scrollTop
      : (input.clientHeight - height) / 2;
    caret.hidden = y + height <= 0 || y >= input.clientHeight;
    caret.style.left = input.offsetLeft + edge + left + x + 'px';
    caret.style.top = input.offsetTop + input.clientTop + y + 'px';
    caret.style.height = height + 'px';
    caret.style.backgroundColor=search?'#181818':css.color;
    if(showText){
      Object.assign(mirror.style,{position:'absolute',left:input.offsetLeft+edge+left+'px',
        top:input.offsetTop+(input.offsetHeight-line)/2+'px',height:line+'px',visibility:'visible',color:css.color});
      mirror.scrollLeft=input.scrollLeft;
      input.style.opacity='0';
    }
  }
  function schedule(){if(restore&&!frame)frame=requestAnimationFrame(draw)}
  function focus(){
    clear();
    if(input.selectionEnd==null||input.type==='password'||input.readOnly||forced.matches)return;
    composing=false;
    restore=keepStyle(input,['caret-color','opacity']);
    (search?input.offsetParent||document.body:document.body).append(mirror);
    (input.offsetParent||document.body).append(caret);
    if(!calm())blink=caret.animate([{opacity:1,easing:'step-end'},{opacity:0,easing:'step-end'},{opacity:1}],{duration:o.period,iterations:Infinity});
    resize.observe(input);schedule();
  }
  listen(input,'focus',focus);listen(input,'blur',clear);
  listen(input,'compositionstart',()=>{composing=true;schedule()});
  listen(input,'compositionend',()=>{composing=false;schedule()});
  listen(input,'input',()=>{if(blink&&!search)blink.currentTime=0;schedule()});
  for(const event of ['keyup','pointerup','select','scroll','transitionend','compositionupdate'])listen(input,event,schedule);
  listen(document,'selectionchange',schedule);
  for(const event of ['resize','focus','blur'])listen(window,event,schedule);
  const refresh=()=>{if(document.activeElement===input)focus()};
  listen(forced,'change',refresh);
  listen(matchMedia('(prefers-reduced-motion: reduce)'),'change',refresh);
  const changes=new MutationObserver(refresh);
  changes.observe(input,{attributes:true,attributeFilter:['type','readonly','disabled']});
  clean.push(()=>changes.disconnect());
  document.fonts.ready.then(schedule);
  if(document.activeElement===input)focus();
  clean.push(clear);
  return {cancel:clear};
}

const properties={
  fieldState:'color background-color',activeFill:'background-color',navigation:'color',fieldFocus:'box-shadow',tabColor:'color',
  tagFill:'background-color',repeatIcon:'opacity',hoverFill:'background-color',ledgerFill:'background-color',
  optionColor:'color',buttonState:'background-color color border-color opacity box-shadow'
};
export function bindStates({name,el,o,start,restore,listen,clean}){
  const state=properties[name];
  const transition=(node,css,...keys)=>{
    restore(node,'transition',...keys);
    node.style.transition=calm()?'none':css;
  };
  // CSS state effects keep native reversal and shortening on rapid changes.
  const action=apply=>({play(p={}){
    const t=start();
    const previous=new Set(el.getAnimations({subtree:true}));
    apply(p);
    for(const a of el.getAnimations({subtree:true}))if(!previous.has(a)&&a.transitionProperty)t.wait(a.finished);
    return t.done();
  }});
  if(state){
    const ease=name==='fieldState'?'ease-in-out':name==='buttonState'?curves.state:['hoverFill','ledgerFill','optionColor'].includes(name)?'ease':curves.out;
    const rules=state.split(' ').map(k=>k+' '+o.duration+'ms '+ease);
    if(name==='buttonState')rules.push('filter '+o.filterMs+'ms '+curves.out);
    transition(el,rules.join(','));
    return action(p=>p.update?.());
  }
  if(name==='menuList'&&el.localName==='details'){
    // Keep native keyboard and summary behaviour, including discrete close.
    const css=document.createElement('style');
    restore(el,'--lg-expand');
    el.style.setProperty('--lg-expand',o.openMs+'ms '+curves.out);
    el.setAttribute('data-lg-expand','');
    css.textContent='@media(prefers-reduced-motion:no-preference){'+
      '@supports (interpolate-size:allow-keywords) and selector(details::details-content){'+
      'details[data-lg-expand]::details-content{interpolate-size:allow-keywords;height:0;overflow:clip;'+
      'transition:height var(--lg-expand),content-visibility var(--lg-expand) allow-discrete}'+
      'details[data-lg-expand][open]::details-content{height:auto}}'+
      'details[data-lg-expand][open]>:not(summary){animation:lg-expand-in var(--lg-expand)}'+
      '@keyframes lg-expand-in{from{opacity:0;translate:0 var(--lg-expand-y)}to{opacity:1;translate:0 0}}}';
    restore(el,'--lg-expand-y');
    el.style.setProperty('--lg-expand-y',o.offsetY+'px');
    document.head.append(css);
    clean.push(()=>{css.remove();el.removeAttribute('data-lg-expand')});
    return {play({open=true}={}){
      const t=start();
      el.open=open;
      for(const a of el.getAnimations({subtree:true})){
        if(a.animationName==='lg-expand-in'||a.effect?.pseudoElement==='::details-content')t.wait(a.finished);
      }
      return t.done();
    }};
  }
  if(name==='menuGlyph'){
    const [menu,close]=Array.from(el.children).filter(n=>!n.matches('lg-layer,.lg-pane'));
    if(!menu||!close)throw TypeError('Expected two glyphs');
    function show(open){
      menu.style.opacity=open?'0':'1';close.style.opacity=open?'1':'0';
      menu.style.transform=open?'rotate(36deg) scale(.72)':'none';
      close.style.transform=open?'none':'rotate(-42deg) scale(1.44)';
    }
    for(const node of [menu,close])transition(node,'opacity '+o.fadeMs+'ms ease, transform '+o.duration+'ms '+curves.out,'opacity','transform');
    show(el.getAttribute('aria-expanded')==='true');
    const sync=new MutationObserver(()=>show(el.getAttribute('aria-expanded')==='true'));
    sync.observe(el,{attributes:true,attributeFilter:['aria-expanded']});
    clean.push(()=>sync.disconnect());
    return action(p=>show(p.open!==false));
  }
  if(name==='serviceSwitch'){
    const buttons=[...el.querySelectorAll('button')],marker=el.querySelector('[data-lg-marker]');
    const duration=o.duration+'ms '+curves.switch;
    if(marker)transition(marker,'transform '+duration,'transform');
    function select(index){
      if(!buttons[index])return;
      if(marker)marker.style.transform='translateY('+index*o.stepY+'px)';
      buttons.forEach((b,i)=>{
        b.setAttribute('aria-pressed',String(index===i));
        b.style.backgroundColor=index===i?'#6096ce':'white';
        const pair=b.querySelectorAll('img,svg');
        if(pair.length===2){pair[0].style.opacity=i===index?'0':'1';pair[1].style.opacity=i===index?'1':'0'}
        hover(b,b.matches(':hover'));
      });
    }
    function hover(b,on){
      const hint=b.querySelector('[data-lg-hint]');
      if(!hint)return;
      const active=on&&matchMedia('(hover:hover)').matches&&b.getAttribute('aria-pressed')==='false';
      hint.style.height=active?'25px':'10px';hint.style.opacity=active?'1':'0';
    }
    buttons.forEach((b,i)=>{
      const was=b.getAttribute('aria-pressed');
      clean.push(()=>was===null?b.removeAttribute('aria-pressed'):b.setAttribute('aria-pressed',was));
      transition(b,'background-color '+o.fillMs+'ms '+curves.out,'background-color');
      for(const icon of b.querySelectorAll('img,svg'))transition(icon,'opacity '+duration,'opacity');
      const hint=b.querySelector('[data-lg-hint]');
      if(hint)transition(hint,'height '+o.hoverMs+'ms ease-out, opacity '+o.hoverMs+'ms ease-out','height','opacity');
      listen(b,'pointerenter',()=>hover(b,true));listen(b,'pointerleave',()=>hover(b,false));
      listen(b,'click',()=>select(i));
    });
    select(buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
    return action(p=>select(p.index));
  }
  if(name==='searchShine'){
    restore(el,'position','isolation');
    if(getComputedStyle(el).position==='static')el.style.position='relative';
    el.style.isolation='isolate';
    return {play(){
      const t=start();
      if(!calm()&&!el.classList.contains('lg-button')){
        const light=document.createElement('span');
        light.style.cssText='content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none; background:linear-gradient( 112deg, transparent 37%,rgb(255 255 255 / 5%) 42%,rgb(255 255 255 / 16%) 47%, rgb(255 255 255 / 27%) 51%,rgb(255 255 255 / 17%) 55%, rgb(255 255 255 / 5%) 60%,transparent 64% ) no-repeat; background-size:285% 100%;';
        el.append(light);t.clean.push(()=>light.remove());
        t.animate(light,[{backgroundPosition:'100% center'},{backgroundPosition:'0% center'}],o.duration,'cubic-bezier(.45,.02,.28,1)',{delay:o.delay,fill:'both'});
      }
      return t.done();
    }};
  }
  if(name==='homeGlow'){
    restore(el,'--lg-glow-offset');
    function align(){
      let top=0;
      for(let box=el.offsetParent;box;box=box.offsetParent)top+=box.offsetTop;
      el.style.setProperty('--lg-glow-offset',-Math.max(0,top)+'px');
    }
    align();listen(window,'resize',align);
    return;
  }
  if(!['reviewMenu','menuList','indexExtra','discussion','backdrop'].includes(name))return;
  const {hidden,inert}=el;
  clean.push(()=>{el.hidden=hidden;el.inert=inert});
  let running=false;
  function play({open=true,up=false}={}){
    const css=getComputedStyle(el);
    const first=running?{translate:css.translate,transform:css.transform,opacity:css.opacity}:null;
    const t=start();
    running=true;el.hidden=false;el.inert=!open;
    t.clean.push(()=>{running=false;el.hidden=!open});
    if(calm())return t.done();
    const duration=o.duration??(open?o.openMs:o.closeMs);
    const move=(key,off,on,easing)=>t.animate(el,[{[key]:first?.[key]??(open?off:on)},{[key]:open?on:off}],duration,easing,{fill:'both'});
    if(name==='discussion')move('transform','translate3d(100%,0,0)','translate3d(0,0,0)',open?curves.travel:curves.exit);
    else{
      const ease=name==='reviewMenu'?'ease-out':name==='backdrop'?'ease-in-out':curves.out;
      move('opacity',0,1,ease);
      if(name!=='backdrop')move('translate','0 '+(up?-o.offsetY:o.offsetY)+'px','0 0',ease);
    }
    return t.done();
  }
  if(name!=='backdrop')listen(el,'keydown',e=>{if(e.key==='Escape'&&!el.inert)play({open:false})});
  return {play};
}
