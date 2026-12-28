import {createRequire} from 'node:module'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const pw=createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE||'playwright-core')
// Isolated Mono 23 reference recorded on Windows with Chrome 159 and WebKit 26.5.
// Exact computed values include font measurements and engine-specific rounding.
const expected={
  "chromium": {
    "content": "c265d67ff5599090800b6550f77156978b15a902a07533de18c5980fe2d07876",
    "sent": "e0598314c1d26e2e6bda40e3964105c0533204de56039b0ae39f25bb5e34eb6c",
    "tabs": "287fef9582e6cecefe46a240d0e45210db9aa59425fc2b8832987187ba856b86",
    "reply": "68522af425b9bb6570a7f005622c075917891a32a055c68cfc4cd8ad23e06779",
    "favoritetrue": "39be414b6c9918940f225a89bff692a1b9b0229a93628c567e5e3b9da7c384c6",
    "favoritefalse": "b8c137e7b359366902c032a9c7a3c809983ac029591e521f896eba9481ee3654",
    "cards": "262edce11db90fc6eac3d5c200772a9c82aa1a8ae28c659cf26d9c6ef994eb74",
    "spring": "6f252559feec7da06f21e5d3c0507a6e67382486b3d6d73ae1eb448edd3c6bd8"
  },
  "webkit": {
    "content": "500f8d60444e4b43333cff03d75f33ef4d36ac771874068020eddf9b6c9ad43a",
    "sent": "6cc0bda79dcab734ea313b107d4c7fcecb67d63d175dadcc15902f8f426d748e",
    "tabs": "cd6bcc00a41bccdee04ad6b83f67efbd39f79e5ffb346cdeebe1ef62f52e808f",
    "reply": "5a61922e3b98c63cf17eccf42d82410a9c5fdcccefed00c93c7fe7a083d4e702",
    "favoritetrue": "74a042b5ac56c5a902e13ee470d0952525d88b3ddd9bffda5d904cb8edead801",
    "favoritefalse": "ca7b858523b5c0ddb2f6ab500bdd52e938bf3e065d405cdfe97ef0abf93d3075",
    "cards": "133646bd4fdde4792cde639e729fa1664d24b31813430852d39bf7dac8040a39",
    "spring": "6f252559feec7da06f21e5d3c0507a6e67382486b3d6d73ae1eb448edd3c6bd8"
  }
};
for(const kind of ['chromium','webkit']){
 const b=await pw[kind].launch(kind==='chromium'?{channel:'chrome'}:{})
 try{
 const p=await b.newPage({viewport:{width:390,height:844}})
 await p.setContent(`<style>body{font:16px/22px Arial}#reply{height:48px;margin-bottom:6px}#cards{width:134px}#press{width:144px;height:43px;background:#272727}#star img{transform-origin:50% 55%;width:19px;height:19px}</style>
 <section id="test"><div id="content">Example</div><div id="sent">message</div>
 <div id="tabs"><div>One</div><div inert>Two</div></div>
 <div id="reply" hidden><b>Reply</b><span>sample</span></div>
 <button id="star"><img><img></button>
 <div id="cards"><button><span>Some text that wraps</span></button><button><span>Text</span></button></div>
 <button id="press">Text</button></section>`)
 await p.addScriptTag({path:'dist/liquid-glass.min.js'})
 const result=await p.evaluate(()=>{
 const $=s=>document.getElementById(s),run=(id,name,params)=>LiquidGlass.applyPreset($(id),name).play(params)
 function record(el){
 const aa=el.getAnimations({subtree:true})
 const rows=aa.map(a=>{
   const {duration,delay,easing,fill}=a.effect.getTiming()
   const props=[...new Set(a.effect.getKeyframes().flatMap(k=>Object.keys(k)))].filter(k=>!['offset','computedOffset','composite','easing'].includes(k)).sort()
   a.pause()
   return {duration,delay,easing,fill,props,frames:Array.from({length:Math.ceil(duration*60/1000)+1},(_,i)=>{
    a.currentTime=delay+Math.min(duration-.001,i*1000/60)
    const s=getComputedStyle(a.effect.target)
    return props.map(k=>s[k])
   })}
 })
 aa.forEach(a=>a.cancel());return rows
 }
 const data={}
 const step=(key,id,fn)=>{fn();data[key]=record($(id))}
 step('content','content',()=>run('content','content',{direction:-1,delay:24}))
 step('sent','sent',()=>run('sent','message'))
 step('tabs','tabs',()=>run('tabs','tabContent',{from:$('tabs').children[0],to:$('tabs').children[1],direction:1}))
 step('reply','reply',()=>run('reply','reply',{open:true}))
 for(const active of [true,false])step('favorite'+active,'star',()=>run('star','favorite',{active}))
 step('cards','cards',()=>run('cards','typing',{labels:[...document.querySelectorAll('#cards span')]}))
 const q=new Map();let id=0,now=500;window.requestAnimationFrame=f=>{q.set(++id,f);return id};window.cancelAnimationFrame=i=>q.delete(i);performance.now=()=>now
 LiquidGlass.applyPreset($('press'),'surfacePress')
 data.spring=[]
 for(let i=0;i<85;i++){
  if([0,5,10,12].includes(i))$('press').dispatchEvent(new PointerEvent(i===0||i===10?'pointerdown':'pointerup',{bubbles:true,pointerId:1,isPrimary:true,pointerType:'touch',clientX:80,clientY:120}))
  now+=1000/60;for(const [k,f] of [...q])if(q.delete(k))f(now)
  const s=$('press').style;data.spring.push(['--grow-x','--grow-y','--light'].map(key=>s.getPropertyValue('--lg'+key.slice(1))))
 }
 return data
 })
 for(const [key,hash] of Object.entries(expected[kind])){
   const actual=createHash('sha256').update(JSON.stringify(result[key])).digest('hex')
   assert.equal(actual,hash,kind+' '+key+' computed frames')
 }
 console.log(kind,b.version(),'PASS',Object.keys(expected[kind]).length,'reference sequences')
 }finally{await b.close()}
}
