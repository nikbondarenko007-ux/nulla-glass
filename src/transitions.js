import {keepStyle} from './base.js';
import {calm} from './spring.js';
import {curves as ease,motionPresets} from './motion-presets.js';

const incoming=(t,el,x,y,duration,delay)=>t.animate(el,[
  {transform:x?'translateX('+x+'px)':'translateY('+y+'px)',opacity:0},
  {transform:'translate(0)',opacity:1}
],duration,ease.travel,{delay,fill:'backwards'});

export function content(t,el,name,o,p){
  const direction=Math.sign(p.direction||0);
  const fade=(transform,end='none',easing=ease.travel,extra={})=>
    t.animate(el,[{transform,opacity:0},{transform:end,opacity:1}],o.duration,easing,extra);
  switch(name){
    case 'content':return incoming(t,el,direction*o.x,o.y,o.duration,p.delay??o.delay);
    case 'productEntry':return fade('translate3d(0,'+o.y+'px,0)');
    case 'searchEntry':{
      const offset=p.sourceTop==null?o.fallbackOffset:Math.min(o.maxOffset,Math.max(0,p.sourceTop-(p.target||el).getBoundingClientRect().top));
      t.animate(el,[{translate:'0 '+offset+'px',opacity:o.opacity,scale:String(o.scale)},{translate:'0 0',opacity:1,scale:'1'}],o.duration,ease.travel);
      if(p.content)content(t,p.content,'content',motionPresets.content,{});
      return;
    }
    case 'actions':return t.animate(el,[{translate:'0 '+o.offsetY+'px',opacity:0},{translate:'0 0',opacity:1}],o.duration);
    case 'feedback':return t.animate(el,[{opacity:.4,translate:'0 '+o.y+'px'},{opacity:1,translate:'0 0'}],o.duration);
    case 'message':case 'limit':{
      const msg=name==='message',transformOrigin=msg?'right bottom':'bottom center';
      return t.animate(el,[{transformOrigin,opacity:0,transform:'translateY('+o.y+'px) scale('+o.scale+')'},
        {transformOrigin,opacity:1,transform:'translateY(0) scale(1)'}],o.duration,msg?ease.glide:'cubic-bezier(.22,.8,.24,1)',msg?{}:{fill:'both'});
    }
    case 'media':return fade('scale('+o.scale+')');
    case 'homeGlow':return fade('translateY('+o.offsetY+'px)','translateY(0)','cubic-bezier(.24,.65,.3,1)',{fill:'backwards'});
    default:throw TypeError('Unsupported effect: '+name);
  }
}

// Native old/new snapshots, including stacking order. Scope the rules to the
// lifetime of this transition, so a superseded callback cannot render twice.
let travel;
export function navigate({start,el,o},p){
  const kind=p.kind||'forward';
  if(!['forward','back','product-in','product-out','section','search','search-close'].includes(kind)||typeof p.update!=='function')throw TypeError('Expected navigation kind and update()');
  travel?.finish(false);
  const t=start();
  const winKit=navigator.platform==='Win32'&&/Version\/[\d.]+ Safari\//.test(navigator.userAgent);
  const sourceTop=p.source?.getBoundingClientRect().top;
  if(calm()||!document.startViewTransition||winKit||p.capture===false||kind==='search'||kind==='search-close'){
    const next=p.update()||{};
    if(!calm()){
      const target=next.content||p.content||el;
      if(kind==='product-in')content(t,el,'productEntry',motionPresets.productEntry,{});
      else if(kind==='search')content(t,next.header||p.header||el,'searchEntry',motionPresets.searchEntry,{sourceTop,target:next.target||p.target,content:target});
      else {
        const direction=kind==='section'?0:kind==='forward'?1:-1;
        const header=next.header||p.header;
        if(header&&header!==target)content(t,header,'content',motionPresets.content,{direction});
        content(t,target,'content',motionPresets.content,{direction});
      }
    }
    return t.done();
  }
  const back=kind==='back'||kind==='product-out', product=kind.startsWith('product'),section=kind==='section';
  const front=product?'translate3d(0,100%,0)':'translate3d(100%,0,0)';
  const under=product?'scale('+o.productScale+')':'translate3d(-'+o.underPercent+'%,0,0)';
  const duration=(section?o.sectionMs:o.duration)+'ms '+ease.travel+' both';
  const style=document.createElement('style');
  style.textContent=[
    '::view-transition-group(root){animation:none}',
    '::view-transition-old(root),::view-transition-new(root){mix-blend-mode:normal}',
    '::view-transition-old(root){animation:'+(section?'none':(back?'lg-page-out ':'lg-page-under ')+duration)+(back?';z-index:1':'')+'}',
    '::view-transition-new(root){animation:'+(section?'lg-section ':back?'lg-return ':'lg-page-in ')+duration+'}',
    '@keyframes lg-section{from{opacity:0}}',
    '@keyframes lg-page-out{to{transform:'+front+'}}',
    '@keyframes lg-page-in{from{transform:'+front+'}}',
    '@keyframes lg-page-under{to{transform:'+under+';opacity:'+o.underOpacity+'}}',
    '@keyframes lg-return{from{transform:'+under+';opacity:'+o.underOpacity+'}}'
  ].join('\n');
  document.head.append(style);
  travel=t;
  let view;
  t.clean.push(()=>{style.remove();if(travel===t)travel=null});
  try{
    view=document.startViewTransition(()=>{if(t.alive){p.update()}});
    view.ready.catch(()=>{});
    t.clean.push(()=>{if(travel===t)view.skipTransition()});
    t.wait(view.finished);
    return t.done();
  }catch(e){t.finish(false);throw e}
}

function visible(list,p){
  const map=new Map();
  const items=p.items?p.items():list.children;
  for(const card of items){
    const {top,bottom}=card.getBoundingClientRect();
    if(top>=innerHeight)break;
    const id=p.key?p.key(card):card.dataset.key;
    if(bottom>0&&id!=null)map.set(id,{card,top});
  }
  return map;
}
function reorder(t,list,p,o){
  const before=visible(list,p);
  p.update();
  if(calm())return;
  const after=visible(list,p);
  if(before.size&&after.size&&![...after.keys()].some(id=>before.has(id))){
    const layer=document.createElement('div'),origin=list.getBoundingClientRect().top;
    layer.inert=true;
    layer.style.cssText='position:absolute;inset:0 '+(p.inset??12)+'px;overflow:clip;pointer-events:none';
    for(const {card,top} of before.values()){
      if(card.isConnected)continue;
      t.clean.push(keepStyle(card,['position','inset-inline','top']));
      Object.assign(card.style,{position:'absolute',insetInline:'0',top:(top-origin)+'px'});
      layer.append(card);
    }
    list.append(layer);
    t.clean.push(()=>layer.remove());
    const exit=t.animate(layer,[{opacity:1},{opacity:0}],o.exitMs,'ease-out',{fill:'forwards'});
    if(exit)exit.finished.then(()=>layer.remove(),()=>layer.remove());else layer.remove();
  }
  let delay=0;
  for(const [id,{card,top}] of after){
    const old=before.get(id);
    if(!old){
      t.animate(card,[{opacity:0,transform:'translateY('+o.y+'px)'},{opacity:1,transform:'translateY(0)'}],
        o.duration,'cubic-bezier(.25,.65,.25,1)',{delay,fill:'backwards'});
      delay=Math.min(o.maxDelay,delay+o.staggerMs);
    }else if(Math.abs(old.top-top)>1){
      const dy=Math.max(-o.maxShift,Math.min(o.maxShift,old.top-top));
      t.animate(card,[{transform:'translateY('+dy+'px)',opacity:.6},{transform:'translateY(0)',opacity:1}],o.moveMs,ease.glide);
    }
  }
  if(!after.size&&before.size&&p.empty)content(t,p.empty,'content',motionPresets.content,{});
}

export function layout({el,name,o,start},p){
  if(name==='list'||name==='resize'){
    if(typeof p.update!=='function')throw TypeError('Expected synchronous update()');
    const height=el.getBoundingClientRect().height;
    const t=start();
    if(name==='list')reorder(t,el,p,o);
    else{
      const next=p.update();
      const current=next instanceof HTMLElement?next:el;
      const end=current.getBoundingClientRect().height;
      if(!calm()&&height!==end)t.animate(current,[{height:height+'px',overflow:'hidden'},{height:end+'px',overflow:'hidden'}],o.duration);
    }
    return t.done();
  }
  const {from,to}=p;
  if(!from||!to||from===to)throw TypeError('Expected different from/to elements');
  const css=getComputedStyle(from),before={transform:css.transform,opacity:css.opacity},height=el.offsetHeight;
  const dir=Math.sign(p.direction??1);
  if(name==='panelSwap')before.translate=css.translate;
  const t=start();
  from.inert=true;to.inert=false;
  from.style.visibility='hidden';to.style.visibility='visible';
  p.update?.();
  if(calm()||!dir)return t.done();
  if(name==='tabContent'){
    incoming(t,to,dir*o.x,0,o.duration,o.delay);
    t.animate(from,[{...before,visibility:'visible'},{transform:'translateX('+(-dir*o.exitX)+'px)',opacity:0,visibility:'visible'}],o.exitMs,'ease-out');
  }else if(el.clientWidth){
    const dx=dir*Math.min(o.maxOffset,el.clientWidth*o.travelRatio), tilt=dir*o.angle;
    const curve='cubic-bezier(.22,.72,.18,1)';
    const off=k=>({translate:k*dx+'px',transform:'rotateY('+k*tilt+'deg)',opacity:0});
    t.animate(from,[{...before,visibility:"visible"},{...off(-1),visibility:"visible"}],o.duration,curve);
    t.animate(to,[off(1),{translate:'0px',transform:'none',opacity:1}],o.duration,curve);
    if(height!==to.offsetHeight)t.animate(el,[{height:height+'px'},{height:to.offsetHeight+'px'}],o.duration,curve);
  }
  return t.done();
}

function typingMaskFrame(edge, top, bottom) {
  const y = Math.max(0, top);
  return {
    // Keep earlier rows opaque while the active row fades at the moving edge.
    maskSize:`100% ${y}px, ${Math.max(0, edge)}px ${Math.max(0, bottom - y)}px`,
    maskPosition:`0 0, 0 ${y}px`
  };
}

function typingFrames(label, range, typingFadeWidth) {
  const node = label.firstChild;
  if (!node?.data) return [];

  const box = label.getBoundingClientRect();
  const lineHeight = parseFloat(getComputedStyle(label).lineHeight);
  const frames = [];
  let offset = 0;
  for (const char of node.data) {
    range.setStart(node, offset);
    offset += char.length;
    range.setEnd(node, offset);
    const rect = range.getBoundingClientRect();
    const x = rect.right - box.left;
    const y = rect.top - box.top + (rect.height - lineHeight) / 2;
    if (frames.length === 0) frames.push(typingMaskFrame(0, 0, y + lineHeight));
    frames.push(offset === node.length
      ? typingMaskFrame(Math.max(x, box.width) + typingFadeWidth, y, Math.max(y + lineHeight, box.height + 4))
      : typingMaskFrame(x, y, y + lineHeight));
  }
  return frames;
}
function directoryCardReveal(card, range, labels, o) {
  const box = card.getBoundingClientRect();
  const lines = [];
  let longestLabel = 0;
  for (const label of labels) {
    longestLabel = Math.max(longestLabel, [...label.textContent].length);
    range.selectNodeContents(label);
    for (const rect of range.getClientRects()) {
      if (rect.width > 0) lines.push(rect);
    }
  }
  lines.sort((a, b) => a.top - b.top || a.left - b.left);

  const rows = [];
  for (const line of lines) {
    const row = rows.at(-1);
    if (row && Math.abs(line.top - row.top) < 2) {
      row.left = Math.min(row.left, line.left);
      row.right = Math.max(row.right, line.right);
      row.bottom = Math.max(row.bottom, line.bottom);
    } else {
      rows.push({left:line.left, right:line.right, top:line.top, bottom:line.bottom});
    }
  }
  if (!rows.length) return;

  const totalWidth = rows.reduce((width, row) => width + row.right - row.left, 0);
  let revealedWidth = 0;
  const frames = [];
  for (const [index, row] of rows.entries()) {
    const top = index === 0 ? -4 : row.top - box.top - 2;
    const bottom = row.bottom - box.top + 2;
    const frame = (edge, offset) => ({...typingMaskFrame(edge - box.left, top, bottom), offset});
    frames.push(frame(index === 0 ? box.left : row.left - 2, revealedWidth / totalWidth));
    revealedWidth += row.right - row.left;
    const end = index === rows.length - 1 ? 1 : revealedWidth / totalWidth;
    frames.push(frame(row.right + o.fadeWidth + 2, end));
  }
  // Keep the duration the card previously took to reveal its longest label.
  return {frames, duration:Math.min(o.maxDuration, longestLabel * o.charMs)};
}

export function typing({el,o},t,p){
  const range=document.createRange();
  const cards=p.cards?Array.from(p.cards):[el], batch=[];
  for(const [index,card] of cards.entries()){
    const labels=typeof p.labels==='function'?p.labels(card):p.labels;
    const reveal=labels?directoryCardReveal(card,range,labels,o):{
      frames:typingFrames(card,range,o.fadeWidth),
      duration:Math.min(o.maxDuration,[...card.textContent].length*o.charMs)
    };
    if(reveal?.frames.length)batch.push({card,...reveal,delay:(p.search?index:Math.ceil(index/2))*o.staggerMs});
  }
  for(const {card,frames,duration,delay} of batch){
    t.animate(card,frames.map(frame=>({...frame,
      maskImage:'linear-gradient(black, black), linear-gradient(to right, black calc(100% - '+o.fadeWidth+'px), transparent)',
      maskRepeat:'no-repeat',maskClip:'no-clip'
    })),duration,ease.typing,{delay,fill:'backwards'});
  }
}

// The host supplies both images. Never ship the shop's SVGs.
export function favorite({el:button,o},t,p){
  const [first,second]=button.querySelectorAll('img,svg');
  const {outline=first,heart=second,active}=p;
  if(!outline||!heart||typeof active!=='boolean')throw TypeError('Expected two icon layers and active');
  button.setAttribute('aria-pressed',String(active));
  outline.style.visibility=active?'hidden':'visible';
  heart.style.visibility=active?'visible':'hidden';
  if(calm()||p.animate===false)return;
  const saved=['box-shadow','background-color','transition'].map(key=>[key,button.style.getPropertyValue(key),button.style.getPropertyPriority(key)]);
  for(const [key,value] of [['transition','none'],['background-color','transparent'],['box-shadow','none']])button.style.setProperty(key,value,'important');
  t.clean.push(()=>{for(const [key,value,priority] of saved)button.style.setProperty(key,value,priority)});
  const pane=button.querySelector(':scope > .lg-pane');
  const prior=pane?.style.visibility,stack=button.style.zIndex;
  if(pane)pane.style.visibility='hidden';
  button.style.zIndex='21';
  t.clean.push(()=>{button.style.zIndex=stack;if(pane)pane.style.visibility=prior});
  function layer(frames,duration,delay=0,cut){
    const shape=heart.cloneNode(true);
    shape.removeAttribute('id');
    shape.setAttribute('aria-hidden','true');
    Object.assign(shape.style,{gridArea:'1/1',pointerEvents:'none',visibility:'visible',opacity:'0'});
    shape.style.transformOrigin='50% 55%';
    if(cut)shape.style.clipPath=cut;
    button.append(shape);
    t.clean.push(()=>shape.remove());
    const a=t.animate(shape,frames,duration,'linear',{delay});
    a?.finished.then(()=>shape.remove(),()=>shape.remove());
  }
  if (active) {
    t.animate(outline, [
      {visibility:'visible', opacity:1, offset:0},
      {visibility:'visible', opacity:1, offset:.65},
      {visibility:'visible', opacity:0}
    ], o.outlineMs);
    const origin=heart.style.transformOrigin;
    heart.style.transformOrigin='50% 55%';
    t.clean.push(()=>heart.style.transformOrigin=origin);
    t.animate(heart, [
      {transform:'scale(0)', offset:0},
      {transform:'scale(.6,.48)', offset:.04},
      {transform:'scale(1.15,.78)', offset:.085},
      {transform:'scale(1.28,1)', offset:.11},
      {transform:'translateY(-1px) scale(1.9,1.85)', offset:.14, easing:'ease-out'},
      {transform:'translateY(-4px) rotate(-6deg) scale(2.14,2)', offset:.30, easing:'ease-in'},
      {transform:'translateY(-3.7px) rotate(-4deg) scale(2.12,2)', offset:.36, easing:'ease-in-out'},
      {transform:'scale(1.44)', offset:.44, easing:'ease-in-out'},
      {transform:'translateY(-3.7px) rotate(5deg) scale(2.06,1.96)', offset:.545, easing:'ease-out'},
      {transform:'translateY(-4px) rotate(7deg) scale(2.14,2)', offset:.65, easing:'ease-in'},
      {transform:'translateY(-3.6px) rotate(5deg) scale(2.1,2)', offset:.69, easing:'ease-in-out'},
      {transform:'translateY(-1px) scale(1.27,1.6)', offset:.785, easing:'ease-out'},
      {transform:'scale(1.04,1.12)', offset:.84, easing:'ease-in-out'},
      {transform:'scale(1.1,.95)', offset:.9, easing:'ease-out'},
      {transform:'scale(1)'}
    ], o.beatMs, 'linear');
    return;
  }

  layer([
    {transform:'scale(.72)', opacity:.2, easing:'cubic-bezier(.6,0,.9,.55)'},
    {transform:'scale(1)', opacity:1, offset:.9, easing:'ease-in'},
    {transform:'scale(1.2)', opacity:1}
  ], o.splitMs);

  // Two complementary cuts of the same SVG expose the outline underneath.
  const crack = '54% 0%,45% 35%,58% 46%,45% 59%,54% 70%,48% 100%';
  for (const side of [-1, 1]) {
    const edge = side < 0 ? '0%' : '100%';
    layer([
      {transform:'scale(1.2)', opacity:1, easing:'cubic-bezier(.15,.65,.3,1)'},
      {transform:`translateX(${side * 8.5}px) rotate(${side * 12}deg) scale(1.23)`, opacity:1, offset:.68},
      {transform:`translateX(${side * 9.5}px) rotate(${side * 14}deg) scale(1.23)`, opacity:0}
    ], o.splitMs, o.splitMs, `polygon(${edge} 0%,${crack},${edge} 100%)`);
  }
}
