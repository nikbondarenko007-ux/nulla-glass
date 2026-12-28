import {sections,motionLabels,motionRange} from '/catalog.js';
import {scene} from '/scenes.js';
import {applyPreset,presets as base,motionPresets,surfacePresets,preset,parsePreset,ranges,config} from '/fork.mjs';
const $=s=>document.querySelector(s);
const presets={...base,...motionPresets,...surfacePresets};
const names={button:'Кнопка',primary:'Основная кнопка',icon:'Кнопка-иконка',tabs:'Табы',strip:'Лента табов',switch:'Переключатель',slider:'Ползунок',burger:'Бургер-меню',dropdown:'Выпадающее меню',popup:'Всплывающая панель',sheet:'Нижняя шторка',notice:'Уведомление',input:'Поле ввода'};
const paths={
 button:'M5 6H19Q22 6 22 9V15Q22 18 19 18H5Q2 18 2 15V9Q2 6 5 6Z M9 12H15',
 primary:'M5 6H19Q22 6 22 9V15Q22 18 19 18H5Q2 18 2 15V9Q2 6 5 6Z M9 12L11 14L15 10',
 icon:'M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z',
 tabs:'M4 5H20Q22 5 22 7V17Q22 19 20 19H4Q2 19 2 17V7Q2 5 4 5Z M9 6V18M15 6V18',
 strip:'M2 7H8V17H2ZM12 7H18V17H12ZM22 7V17',
 switch:'M8 6H16A6 6 0 0 1 16 18H8A6 6 0 0 1 8 6ZM16 10A2 2 0 1 1 15.99 10',
 slider:'M2 12H11M17 12H22M14 9A3 3 0 1 0 14.01 9',
 burger:'M3 6H21M3 12H21M3 18H15',dropdown:'M3 5H21V19H3ZM9 10L12 13L15 10',
 popup:'M3 4H21V20H3ZM7 8H17V16H7Z',sheet:'M3 12Q3 9 6 9H18Q21 9 21 12V20H3ZM9 13H15',
 notice:'M4 17H20L18 14V10A6 6 0 0 0 6 10V14ZM10 20Q12 22 14 20',input:'M9 3H15M12 3V21M9 21H15M7 7H2V17H7M17 7H22V17H17',
 up:'M4 15V20H20V15M12 15V3M7 8L12 3L17 8',down:'M4 15V20H20V15M12 3V15M7 10L12 15L17 10',
 save:'M3 3H17L21 7V21H3ZM7 3V10H16V3M7 21V14H17V21',undo:'M3 4V10H9M3 10A9 9 0 1 1 5 18',
 tune:'M3 6H8M12 6H21M3 18H12M16 18H21M10 4V8M14 16V20M3 12H14M18 12H21M16 10V14',
 image:'M3 4H21V20H3ZM3 16L9 10L14 15L17 12L21 16M16 8H17',
 copy:'M8 8H21V21H8ZM4 16H3V3H16V4',pulse:'M2 12H7L10 4L14 20L17 12H22',
 play:'M6 4V20L19 12Z',repeat:'M4 10V6H20M16 2L20 6L16 10M20 14V18H4M8 14L4 18L8 22',
 stop:'M6 6L18 18M6 18L18 6'
};
const svg=k=>'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
for(const b of document.querySelectorAll('[data-i]')){
 if(!b.ariaLabel)b.setAttribute('aria-label',b.getAttribute('aria-label')||b.textContent);
 b.insertAdjacentHTML('afterbegin',svg(b.dataset.i));
}
const labels={ior:'Преломление',depth:'Глубина',gap:'Зазор',bezel:'Ширина края',blur:'Размытие',saturate:'Насыщенность',amount:'Сила эффекта',tint:'Оттенок',opacity:'Непрозрачность',itemShine:'Блик кнопок',itemShade:'Тень кнопок',shine:'Блик',glow:'Свечение',rim:'Окантовка',shade:'Тень',pill:'Подложка',accent:'Акцент',glint:'Перелив',
 pressSpeed:'Нажатие',releaseSpeed:'Возврат',pressDamping:'Затухание вниз',releaseDamping:'Затухание вверх',gain:'Усиление',offset:'Смещение',
 speed:'Скорость',damping:'Затухание',stretch:'Упругость',grow:'Рост линзы',liftSpeed:'Подъём',holdDelay:'Захват, мс',zoom:'Увеличение',
 openSpeed:'Раскрытие',closeSpeed:'Сворачивание',openDamping:'Затухание входа',closeDamping:'Затухание выхода',interrupt:'Прерывание',
 openMs:'Появление, мс',closeMs:'Закрытие, мс',fadeIn:'Проявление, мс',fadeOut:'Угасание, мс',offsetY:'Сдвиг Y, px',scaleX:'Масштаб X',scaleY:'Масштаб Y',delay:'Задержка, мс',travelPercent:'Ход, %',visibleMs:'Показ, мс',
 hoverLight:'Яркость блика',stiffness:'Жёсткость',lightDamping:'Затухание',spotDamping:'Слежение',spotRadius:'Радиус, px',focus:'Фокус',idle:'Покой',textMs:'Текст, мс'};
const groups={'Оптика':'ior depth gap bezel blur saturate amount tint opacity','Свет и тени':'shine rim shade glow glint itemShine itemShade pill accent','Движение':'speed damping stretch grow liftSpeed zoom holdDelay pressSpeed releaseSpeed pressDamping releaseDamping gain offset openSpeed closeSpeed openDamping closeDamping openMs closeMs fadeIn fadeOut delay offsetY travelPercent scaleX scaleY visibleMs interrupt','Подсветка поля':'idle focus textMs hoverLight spotRadius stiffness lightDamping spotDamping'};
const demo=$('#demo'), art=$('#art'), nav=$('#nav'), options=$('#options'), state=$('#state');
const drafts={},storage='nulla-glass:1:';
let name='tabs',ref=false,handle,node,held,timers=[],toast,background=0,scheduled;
const message=text=>{const out=$('output');out.hidden=false;out.textContent=text;clearTimeout(toast);toast=setTimeout(()=>out.hidden=true,3100)};
Object.assign(labels,motionLabels);
const groupOf={},choose=$('#choose'),filter=$('#filter');
for(const [title,icon,items] of [['Основные','button',{...names}],...sections]){
 const section=document.createElement('section');
 const heading=document.createElement('h2');heading.textContent=title;section.append(heading);nav.append(section);
 const group=document.createElement('optgroup');group.label=title;choose.append(group);
 Object.assign(names,items);
 for(const key of Object.keys(items)){
 groupOf[key]=title;
 group.append(new Option(names[key],key));
 const btn=document.createElement('button');
 btn.innerHTML=svg(paths[key]?key:icon)+names[key];btn.dataset.name=key;btn.onclick=()=>select(key);
 section.append(btn);
 drafts[key]=preset(key);
 try{const raw=localStorage.getItem(storage+key);if(raw){const d=parsePreset(raw);if(d.name===key)drafts[key]=d}}
 catch{message('Не удалось прочитать сохранённый пресет')}
}
}
const keys=Object.keys(names);
function search(){
 const query=filter.value.trim().toLowerCase();let count=0;
 for(const section of nav.children){
   for(const btn of section.querySelectorAll('button')){
     const k=btn.dataset.name;
     btn.hidden=!(names[k]+' '+k+' '+groupOf[k]).toLowerCase().includes(query);
     if(!btn.hidden)count++;
   }
   section.hidden=!section.querySelector('button:not([hidden])');
 }
 $('#total').textContent=count;
}
filter.oninput=search;search();
filter.onkeydown=e=>{
 if(e.key==='Enter')nav.querySelector('button:not([hidden])')?.click();
 if(e.key==='Escape'){filter.value='';search()}
};
choose.onchange=()=>select(choose.value);
$('#prev').onclick=()=>select(keys[(keys.indexOf(name)+keys.length-1)%keys.length]);
$('#next').onclick=()=>select(keys[(keys.indexOf(name)+1)%keys.length]);
window.addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(keys.includes(k)&&k!==name)select(k)});
// Static procedural test card. The same canvas supplies the copy engine.
function draw(){
 const w=art.width=1200,h=art.height=800,c=art.getContext('2d');
 const grad=(colors,x,y,u,v)=>{
  const g=c.createLinearGradient(x,y,u,v);
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g;
 };
 c.fillStyle=grad(['#0b1227','#222d65','#5e6cb8','#132047'],0,0,w,h);c.fillRect(0,0,w,h);
 if(background===1){
  for(let x=0;x<w;x+=64)for(let y=0;y<h;y+=64){c.fillStyle=((x+y)/64)%2?'#7286ac':'#203861';c.fillRect(x,y,64,64)}
 } else if(background===2){c.fillStyle='#101010';c.fillRect(0,0,w,h)}
 else{
  function ribbon(y,a,b,d,e,f,colors){
   c.beginPath();c.moveTo(0,y);c.bezierCurveTo(a,b,d,e,w,f);c.lineTo(w,h);c.lineTo(0,h);c.closePath();
   c.fillStyle=grad(colors,0,y,w,f);c.fill();
   c.strokeStyle='#ffffff50';c.lineWidth=1.5;c.stroke();
  }
  ribbon(345,490,490,650,-80,30,['#182545','#456ac9','#97ceff','#bac5fe','#7369cc']);
  ribbon(480,630,540,740,-100,140,['#0e142e','#202e75','#465de6','#8d96ff','#c0e3ff']);
  ribbon(510,560,225,760,680,230,['#9395ff','#5852cb','#242b74','#080c24']);
  ribbon(160,410,270,470,730,790,['#373678','#6465dd','#e9a7d8','#ff917b','#a23569']);
  ribbon(200,500,400,480,850,520,['#201b58','#4a4fc1','#b1c5ff','#ffcaca','#ee879c']);
  ribbon(670,530,1020,810,160,430,['#14132a','#343381','#5675df','#99caff','#303d92']);
  ribbon(565,440,930,850,410,690,['#0d142d','#272866','#595bcb','#2e256a']);
 }
}
draw();config.source=art;
$('#bg').onclick=()=>{background=(background+1)%3;draw();preview()};
$('#engine').textContent=config.engine.toUpperCase()+'  /  DPR '+devicePixelRatio;
const snippet=()=>{
 const edited=Object.fromEntries(Object.entries(drafts[name].values).filter(([k,v])=>v!==presets[name][k]));
 return "applyPreset(element, '"+name+"'"+(ref||!Object.keys(edited).length?'':', '+JSON.stringify(edited))+');';
};
function revealActive(){
 const current=$('#nav [aria-current=true]');
 if(current?.offsetWidth)current.scrollIntoView({block:'nearest'});
}
window.addEventListener('resize',revealActive);
function select(key){
 const changed=key!==name;
 name=key;choose.value=key;
 if(location.hash!=='#'+key)history.replaceState(null,'','#'+key);
 $('#section').textContent=groupOf[key]+'  ·  '+(keys.indexOf(key)+1)+' / '+keys.length;
 document.querySelectorAll('#nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.name===key));
 if(!$('#nav [aria-current=true]:not([hidden])')){filter.value='';search()}
 revealActive();
 if(changed&&choose.offsetWidth&&$('main').getBoundingClientRect().top<$('nav').offsetHeight)window.scrollTo(0,0);
 $('h1').textContent=names[key];settings();preview();
}
function settings(){
 options.replaceChildren(); options.disabled=ref;
 $('#keep').disabled=ref;$('#ref').setAttribute('aria-pressed',ref);$('#draft').setAttribute('aria-pressed',!ref);
 const values=ref?presets[name]:drafts[name].values;
 const motion=name in motionPresets;
 for(const [group,keys] of Object.entries(motion?{'Параметры эффекта':Object.keys(values).join(' ')}:groups)){
  const list=keys.split(' ').filter(k=>k in values);if(!list.length)continue;
  const section=document.createElement('details');section.open=true;
  section.innerHTML='<summary>'+group+'</summary>';options.append(section);
  for(const key of list){
   const label=document.createElement('label');label.textContent=labels[key];section.append(label);
   const range=motion?motionRange(key,presets[name][key]):ranges[key], field=document.createElement(range||key!=='interrupt'?'input':'select');
   field.setAttribute('aria-label',labels[key]);field.name=key;
   let slider;
   if(range){
    slider=document.createElement('input');slider.type='range';field.type='number';
    slider.setAttribute('aria-label',labels[key]+' · шкала');
    for(const input of [field,slider])Object.assign(input,{min:range[0],max:input===field?(range[3]??range[1]):range[1],step:input===field?'any':range[2]});
    label.append(slider);
   }else if(key==='interrupt'){
    field.add(new Option('Продолжить','continue'));
    field.add('openMs' in values?new Option('Начать заново','restart'):new Option('Гасить скорость','stop'));
   }else field.type='color';
   label.append(field);
   function sync(v){
    field.value=v;
    if(slider){slider.value=v;slider.style.setProperty('--p',Math.min(100,100*(v-range[0])/(range[1]-range[0]))+'%')}
   }
   sync(values[key]);
   label.oninput=e=>{
    if(!e.target.validity.valid || !e.target.value)return;
    const v=range?Number(e.target.value):e.target.value;
    drafts[name]=preset(name,{...drafts[name].values,[key]:v});
    if(e.target===field){
     if(slider){slider.value=v;slider.style.setProperty('--p',Math.min(100,100*(v-range[0])/(range[1]-range[0]))+'%')}
    }else sync(v);
    cancelAnimationFrame(scheduled);scheduled=requestAnimationFrame(preview);
   };
   field.onblur=()=>sync(drafts[name].values[key]);
  }
 }
}
function stop(){
 timers.forEach(clearTimeout);timers=[];held=null;
}
const later=(fn,ms)=>timers.push(setTimeout(fn,ms));
function preview(){
 cancelAnimationFrame(scheduled);stop();handle?.destroy();
 demo.replaceChildren();$('#actions').replaceChildren();
 $('#hint').hidden=true;demo.classList.toggle('extra',!(name in base));
 if(!(name in base)){
   handle=scene({name,demo,svg,recipe:ref?preset(name):drafts[name],preview,state});
   $('code').textContent=snippet();
   return;
 }
 const tabs=name==='tabs'||name==='strip',button=['button','primary','icon'].includes(name);
 const labels=name==='tabs'?['Steam','Stars','TF2']:['Все','Игры','Сервисы','Ключи','Карты','Другое'];
 const bar='<div class="'+name+'" role="tablist">'+labels.map((l,i)=>'<button role="tab" aria-selected="'+!i+'"><span>'+l+'</span></button>').join('')+'</div>';
 const title=names[name];
 demo.innerHTML=tabs?(name==='strip'?'<div data-glass-scroll>'+bar+'</div>':bar):
   button?'<button class="btn '+name+'" aria-label="'+title+'">'+(name==='icon'?svg('icon'):'Пополнить')+'</button>':
   name==='switch'?'<label class="switch"><input type="checkbox" aria-label="Включить" checked></label>':
   name==='slider'?'<div class="slider"><input type="range" aria-label="Значение" value="60"></div>':
   name==='input'?'<label class="input"><input value="Nulla Glass" aria-label="Текст"></label>':
   name==='burger'?'<div class="burger"><button aria-label="Меню">'+svg('burger')+'</button><div><button>Профиль</button><button>Покупки</button><button>Избранное</button></div></div>':
   '<button class="trigger">'+(name==='notice'?'Показать':'Открыть')+'</button><div hidden class="'+name+'">'+
     (name==='notice'?'Изменения сохранены':name==='dropdown'?'<button>По рейтингу</button><button>По цене</button><button>По дате</button>':'<strong>'+title+'</strong><button>Закрыть</button>')+'</div>';
 node=demo.querySelector('.'+name);
 handle=applyPreset(node,ref?preset(name):drafts[name]);
 const ctrl=handle.controller;
 const trigger=demo.querySelector('.trigger');
 if(trigger){
  trigger.setAttribute('aria-expanded','false');
  node.addEventListener('glass:open',()=>trigger.setAttribute('aria-expanded','true'));
  node.addEventListener('glass:close',()=>trigger.setAttribute('aria-expanded','false'));
  trigger.onclick=()=>run('open');
  trigger.onkeydown=e=>{if(e.key==='Escape')run('cancel')};
  node.onclick=e=>{if(e.target.closest('button')){run('close');trigger.focus()}};
 }
 const field=node.querySelector('input');
 const action=(key,desc,icon)=>{
  const b=document.createElement('button');b.dataset.action=key;b.innerHTML=(icon?svg(icon):'')+desc;
  b.onclick=()=>run(key);$('#actions').append(b);
 };
 const target=()=>tabs?node.querySelectorAll('[role=tab]')[(ctrl.on+1)%labels.length]:field||node;
 const fire=(el,type)=>{
  const b=el.getBoundingClientRect();
  el.dispatchEvent(new PointerEvent('pointer'+type,{bubbles:true,pointerType:'mouse',pointerId:23,isPrimary:true,clientX:b.left+b.width*.64,clientY:b.top+b.height/2}));
 };
 function down(){
  held=target();fire(held,'down');
  if(name==='input')held.focus();
 }
 function up(){
  if(!held)return;
  fire(held,'up');
  if(name==='slider'){field.value=field.value>65?25:85;field.dispatchEvent(new Event('input',{bubbles:true}))}
  else if(name==='input'){fire(held,'leave');held.blur()}
  else held.click();
  held=null;
 }
 function run(key){
  timers.forEach(clearTimeout);timers=[];
  if(key==='rest'){preview();return}
  if(key==='cancel'){if(held)fire(held,'cancel');handle.cancel();held=null;field?.blur();state.textContent='Отменено';return}
  if(key==='open'||key==='close'){handle[key]();return}
  if(key==='hold'){if(handle.open)handle.open();else if(!held)down();state.textContent='Удержание';return}
  if(key==='release'){if(handle.close)handle.close();else up();state.textContent='Отпускание';return}
  if(handle.open){handle.open();later(handle.close,110);later(handle.open,210);return}
  if(held)up();
  const tap=()=>{down();later(up,65)};
  tap();if(key==='rapid'){later(tap,104);later(tap,216)}
 }
 $('#actions').replaceChildren();
 if(handle.open){action('open','Открыть','play');action('close','Закрыть');action('hold','Удержать');action('release','Отпустить')}
 else{action('tap',name==='input'?'Фокус':'Нажатие','play');action('hold','Удержать');action('release','Отпустить')}
 action('rapid','Быстрый повтор','repeat');action('cancel','Отмена','stop');action('rest','Покой','undo');
 if(tabs){action('clear','Без выбора');$('#actions').lastChild.onclick=()=>{stop();node.querySelectorAll('[role=tab]').forEach(tab=>tab.setAttribute('aria-selected','false'));ctrl.clear();state.textContent='Без выбора'}}
 state.textContent='В покое';
 for(const [event,desc] of Object.entries({pointerdown:'Нажатие',pointerup:'Отпускание',pointercancel:'Отмена','glass:open':'Открыто','glass:close':'Закрыто','glass:change':'Переход'})){
  node.addEventListener(event,()=>state.textContent=desc);
 }
 $('code').textContent=snippet();
}
$('#ref').onclick=()=>{ref=true;select(name)};
$('#draft').onclick=()=>{ref=false;select(name)};
$('#reset').onclick=()=>{
 drafts[name]=preset(name);ref=false;select(name);
 try{localStorage.removeItem(storage+name);message('Восстановлен эталон')}catch{message('Сброшено только в этой вкладке')}
};
$('#keep').onclick=()=>{
 try{localStorage.setItem(storage+name,JSON.stringify(drafts[name]));message('Мой пресет сохранён в браузере')}
 catch{message('Хранилище недоступно. Экспортируйте JSON')}
};
$('#copy').onclick=async()=>{
 try{
  if(navigator.clipboard)await navigator.clipboard.writeText(snippet());
  else{
   const selection=window.getSelection();
   const range=document.createRange();range.selectNodeContents($('code'));
   selection.removeAllRanges();selection.addRange(range);
   if(!document.execCommand('copy'))throw Error();
   selection.removeAllRanges();
  }
  message('Пример скопирован');
 }catch{message('Выделите пример и нажмите «Копировать»')}
};
$('#save').onclick=()=>{
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify(ref?preset(name):drafts[name],null,2)],{type:'application/json'}));
 a.download='nulla-'+name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
};
$('#load').onclick=()=>$('#file').click();
$('#file').onchange=async e=>{
 try{
  const file=e.target.files[0];if(!file)return;
  if(file.size>65536)throw Error('Размер больше 64 КБ');
  const data=parsePreset(await file.text());
  if(!Object.hasOwn(names,data.name))throw Error('Неизвестный пресет');
  drafts[data.name]=data;ref=false;select(data.name);message('Пресет загружен');
 }catch(error){message('Ошибка JSON · '+error.message.slice(0,90))}
 finally{e.target.value=''}
};
select(keys.includes(location.hash.slice(1))?location.hash.slice(1):name);
