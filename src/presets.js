import {checkMotion,isMotion} from './motion-presets.js';
// Nulla Glass preset schema 1. Values refer to the dark Mono 23 controls.
// The schema is also the lab's source for ranges, units and available controls.
const optical = {ior:1.5, depth:7, gap:2, bezel:5, blur:1, saturate:1.04, amount:1,
  shine:.2, glow:0, rim:1, shade:.06};
const button = {...optical, bezel:4, blur:4, tint:'#272727', opacity:.9, shine:.13, shade:.05,
  pressSpeed:26, releaseSpeed:17, pressDamping:.7, releaseDamping:.5, gain:1, offset:1};
const travel = {speed:16.6, damping:.875, stretch:1, grow:.16, liftSpeed:24, interrupt:'continue'};
const tabs = {...optical, tint:'#0a0a0a', opacity:1, shine:.08, pill:'#272727', accent:'#e3e3e3',
  ...travel, holdDelay:100, zoom:1.13};
const knob = {ior:1.5, depth:16, gap:13, bezel:6, blur:0, saturate:1, shine:.26,
  glow:0, rim:1, shade:.27, ...travel, grow:.38, speed:21, glint:1, accent:'#34c759'};
const popup = {openMs:300, closeMs:240, fadeIn:230, fadeOut:210, offsetY:14,
  scaleX:.975, scaleY:.975, delay:0, interrupt:'continue'};
const floating = {...optical, blur:8, tint:'#0a0a0a', opacity:.8, closeMs:0, delay:0, interrupt:'restart'};
const table = {
  button,
  primary:{...button,tint:'#4482c1',opacity:.94},
  icon:{...button,tint:'#000000',opacity:0,shine:.06,shade:.04},
  tabs,
  strip:{...tabs,itemShine:.06,itemShade:.04,opacity:0,shine:0,shade:0,blur:0,pill:'#4482c1',accent:'#f1faff'},
  switch:knob,
  slider:{...knob,bezel:8,depth:18,gap:14,speed:30,accent:'#0a84ff'},
  burger:{amount:1,rim:1,bezel:16,depth:36,blur:8,saturate:1.4,tint:'#181818',opacity:1,
    shine:.13,shade:.32,openSpeed:21.6,closeSpeed:12.75,openDamping:.8,closeDamping:.83,interrupt:'continue'},
  dropdown:{...floating,openMs:170,offsetY:-4,scaleX:.98,scaleY:.94},
  popup,
  sheet:{openMs:320,closeMs:240,travelPercent:100,delay:0,interrupt:'continue'},
  notice:{...floating,openMs:185,offsetY:7,visibleMs:2600},
  input:{hoverLight:.304,stiffness:780,lightDamping:48,spotDamping:50,spotRadius:150,
    focus:'#929292',idle:'#373737',textMs:170}
};
for (const item of Object.values(table)) Object.freeze(item);
export const presets = Object.freeze(table);
// Additional optical profiles use the same schema and original glass engine.
export const surfacePresets=Object.freeze({
  headerGlass:{...optical,blur:12,shine:0,shade:0,tint:'#000000',opacity:0},
  captionGlass:{...optical,bezel:7,blur:8,tint:'#000000',opacity:.4},
  badgeGlass:{...optical,blur:8,tint:'#000000',opacity:41/255},
  mediaGlass:{...optical,blur:12,tint:'#000000',opacity:7/15},
  messageGlass:{...optical,blur:8,tint:'#e3e3e3',opacity:.4},
  cardIcon:{...button,tint:'#111111',opacity:1,shine:.045,shade:.025},
  toolButton:{...button,tint:'#181818'},
  mediaButton:{...button,tint:'#333333',opacity:11/15,blur:8,shade:.04},
  chatButton:{...button,tint:'#e3e3e3',opacity:.4,blur:8,shade:.04}
});
for(const item of Object.values(surfacePresets))Object.freeze(item);
const unit=[0,1,.01], speed=[5,55,.05], damp=[.2,1,.01], ms=[0,1600,5];
export const ranges = Object.freeze({
  ior:[1,2.5,.01],depth:[0,64,.1],gap:[0,48,.1],bezel:[1,32,.1],blur:[0,32,.1],
  saturate:[0,3,.01],amount:unit,opacity:unit,itemShine:unit,itemShade:unit,shine:unit,glow:unit,rim:[0,3,.05],shade:unit,
  pressSpeed:speed,releaseSpeed:speed,pressDamping:damp,releaseDamping:damp,gain:[0,2,.01],offset:[0,2,.01],
  speed,damping:[.2,1,.005],stretch:[0,1.5,.01],grow:[0,.5,.01],liftSpeed:speed,holdDelay:[0,600,5],
  zoom:[1,1.4,.01],glint:[0,2,.01],openSpeed:speed,closeSpeed:speed,openDamping:damp,closeDamping:damp,
  openMs:ms,closeMs:ms,fadeIn:ms,fadeOut:ms,offsetY:[-100,100,1],scaleX:[.5,1.5,.005],scaleY:[.5,1.5,.005],
  delay:ms,travelPercent:[0,120,1],visibleMs:[0,15000,50],hoverLight:[0,1,.001],stiffness:[100,1400,5],
  lightDamping:[15,80,1],spotDamping:[15,80,1],spotRadius:[20,350,1],textMs:ms
});
for(const range of Object.values(ranges)) Object.freeze(range);
const own=(obj,k)=>Object.prototype.hasOwnProperty.call(obj,k);
const record=value=>value && typeof value==='object' && !Array.isArray(value) &&
  [Object.prototype,null].includes(Object.getPrototypeOf(value));
export function preset(name, values={}) {
  if(typeof name==='string'&&isMotion(name)&&record(values))return checkMotion(name,values);
  if (typeof name!=='string' || (!own(presets,name)&&!own(surfacePresets,name)) || !record(values)) throw TypeError('Unknown preset or invalid values');
  const base=presets[name]??surfacePresets[name];
  for (const [k,v] of Object.entries(values)) {
    if (!own(base,k)) throw TypeError('Unknown parameter: '+k);
    const range=ranges[k];
    const ok=range ? Number.isFinite(v) && v>=range[0] && v<=range[1] :
      k==='interrupt' ? ['continue','openMs' in base?'restart':'stop'].includes(v) :
      typeof v==='string' && /^#[0-9a-f]{6}$/i.test(v);
    if (!ok) throw RangeError('Invalid parameter: '+k);
  }
  return {version:1,name,values:{...base,...values}};
}
export function parsePreset(input) {
  const data=typeof input==='string'?JSON.parse(input):input;
  if (!record(data) || data.version!==1 || !record(data.values) ||
      Object.keys(data).some(k=>!['version','name','values'].includes(k))) throw TypeError('Invalid preset schema (expected v1)');
  return preset(data.name,data.values);
}
