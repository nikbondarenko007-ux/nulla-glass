// Nulla Glass • presentation only. Times in ms, lengths in CSS px.
export const curves = Object.freeze({
  out:'cubic-bezier(.22,.8,.25,1)', travel:'cubic-bezier(.32,.04,.18,1)',
  glide:'cubic-bezier(.2,.8,.22,1)', tilt:'cubic-bezier(.2,.7,.25,1)',
  typing:'cubic-bezier(.45,0,.8,.55)', reply:'cubic-bezier(.3,0,.2,1)',
  exit:'cubic-bezier(.4,0,.55,1)', state:'cubic-bezier(.25,.75,.25,1)',
  switch:'cubic-bezier(.2,.8,.2,1)'
});

const press = {holdMs:170, travel:8, stiffness:780, gain:1, zoomRate:1,
  holdDamping:34,releaseDamping:30,pressDamping:35,lightDamping:48,spotDamping:50,pullDistance:90};
const tilt = {enterMs:300, returnMs:470};
const rail = {dragMs:20,wheelMs:105,coastMs:120,tabMs:48,fadeWidth:23};
const menu = {openMs:170,closeMs:0,offsetY:-4};
const table = {
  page:{duration:360,sectionMs:290,underPercent:12,underOpacity:.8,productScale:.98},
  content:{duration:300,x:16,y:9,delay:0},
  productEntry:{duration:340,y:32},
  searchEntry:{duration:300,maxOffset:72,fallbackOffset:12,scale:.97,opacity:.2},
  tabContent:{duration:300,x:16,delay:24,exitMs:112,exitX:10},
  panelSwap:{duration:260,maxOffset:64,travelRatio:.18,angle:12},
  resize:{duration:170},
  actions:{duration:175,offsetY:-4},
  list:{duration:340,y:6,staggerMs:20,maxDelay:60,moveMs:260,maxShift:80,exitMs:160},
  removeCard:{delay:3000,duration:160},
  feedback:{duration:230,y:6},
  favorite:{beatMs:1250,outlineMs:150,splitMs:410},
  typing:{charMs:15,maxDuration:200,staggerMs:45,fadeWidth:5},
  message:{duration:330,y:12,scale:.94},
  reply:{openMs:170,closeMs:180,childMs:40,radius:20},
  quote:{duration:240,highlightMs:1150},
  contextMenu:{openMs:170,closeMs:120,holdMs:420,anchorMs:160,offsetY:6},
  chatPanel:{duration:260,fadeMs:210},
  media:{duration:300,scale:.975},
  limit:{duration:460,y:9,scale:.97},
  menuList:menu,reviewMenu:{...menu,openMs:100,closeMs:100},
  menuGlyph:{duration:240,fadeMs:170},
  discussion:{openMs:360,closeMs:240},
  backdrop:{openMs:260,closeMs:220},
  sheetDrag:{returnMs:320,closeMs:240,threshold:55,flickDistance:18,flickSpeed:.65},
  surfacePress:press,cardPress:{...press},offerPress:{...press,travel:6,zoomRate:.8},
  cardTilt:{...tilt,inset:4},statTilt:{...tilt,inset:6},reviewTilt:{...tilt,angle:8,perspective:680,scale:1.025},
  scroll:{nearEnd:96},directoryScroll:{jumpMs:390,maxDuration:350,baseMs:200,viewports:1.15},
  rail,tagRail:{...rail},tabRail:{...rail},
  caret:{period:1000,width:2},searchCaret:{period:1000,width:2,height:15},
  launch:{duration:320},homeGlow:{duration:1350,offsetY:-180},
  searchShine:{duration:800,delay:110},
  buttonState:{duration:280,filterMs:220},activeFill:{duration:260},navigation:{duration:220},
  fieldState:{duration:170},fieldFocus:{duration:140},tabColor:{duration:170},tagFill:{duration:280},
  hoverFill:{duration:150},ledgerFill:{duration:180},optionColor:{duration:180},
  indexExtra:{duration:220,offsetY:-4},repeatIcon:{duration:280},
  serviceSwitch:{duration:170,hoverMs:200,fillMs:260,stepY:56.333}
};
for(const options of Object.values(table))Object.freeze(options);
export const motionPresets=Object.freeze(table);
export const isMotion=name=>Object.prototype.hasOwnProperty.call(table,name);
export function checkMotion(name,values){
  for(const [key,value] of Object.entries(values)){
    if(!Object.prototype.hasOwnProperty.call(table[name],key))throw TypeError('Unknown parameter: '+key);
    let min=0,max=500;
    if(key==='period'||/Ms$|duration|^delay$|Duration$|Delay$/.test(key))max=60000;
    if(key==='offsetY')min=-500;
    if(['opacity','underOpacity','travelRatio'].includes(key))max=1;
    if(['underPercent','angle'].includes(key))max=100;
    if(['scale','productScale','gain','zoomRate','viewports','flickSpeed'].includes(key))max=5;
    if(['scale','productScale','zoomRate','viewports','flickSpeed'].includes(key))min=.01;
    if(['dragMs','wheelMs','coastMs','tabMs','width','height','travel','period'].includes(key))min=1;
    if(key.endsWith('Damping')){min=1;max=100}
    if(key==='pullDistance')min=1;
    if(key==='stiffness'){min=1;max=1400}
    if(key==='perspective'){min=1;max=4000}
    if(!Number.isFinite(value)||value<min||value>max)throw RangeError('Invalid parameter: '+key);
  }
  return {version:1,name,values:{...table[name],...values}};
}
