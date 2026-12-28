// Only fixtures and interactions live here. All motion runs in the fork.
import {applyPreset, surfacePresets} from '/fork.mjs';

const titles=['Северное сияние','После заката','Глубина','Орбита','Первый свет','Горизонт'];
const art=i=>'<span class="cover c'+i%3+'"></span>';
const row=i=>'<div class="sample-row" data-key="'+i+'">'+art(i)+'<span>'+titles[i]+'<em>Подборка 0'+(i+1)+'</em></span><span>›</span></div>';
const card=i=>'<div class="sample-card">'+art(i)+'<strong>'+titles[i]+'</strong><em>Коллекция · 0'+(i+1)+'</em></div>';
const heart=filled=>'<svg viewBox="0 0 24 24" width="19" height="19" fill="'+(filled?'#ff6383':'none')+'" stroke="'+(filled?'#ff6383':'currentColor')+'" stroke-width="2"><path d="M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z"/></svg>';
const delay=(fn,ms,ids)=>ids.push(setTimeout(fn,ms));

export function scene({name,demo,svg,recipe,preview,state}){
 const actions=document.querySelector('#actions'),hint=document.querySelector('#hint');
 const $=s=>demo.querySelector(s);
 let id=0,timers=[],h,node,dead=false,active=false;
 const handles=[];
 const clear=()=>{timers.forEach(clearTimeout);timers=[];id++};
 const later=(fn,ms)=>delay(fn,ms,timers);
 const put=html=>{demo.innerHTML=html;return demo.firstElementChild};
 const mount=el=>{node=el;h=applyPreset(el,recipe);handles.push(h);return el};
 const bind=(el,key)=>{const ctrl=applyPreset(el,key);handles.push(ctrl);return ctrl};
 const tip=text=>{hint.textContent=text;hint.hidden=false};
 const play=p=>h.play(p);
 function run(fn,title){
   clear();const seq=id;state.textContent=title;
   const job=fn();
   if(job?.then)job.then(ok=>{if(!dead&&seq===id)state.textContent=ok?'Готово':'Прервано'});
 }
 const list=[];
 function add(key,label,fn){list.push({key,label,fn})}
 function primary(label,fn,target=node){
   add('play',label,fn);
   if(target){
     if(!target.matches('button,input,textarea')){
       target.tabIndex=0;target.setAttribute('role','button');
       target.onkeydown=e=>{if(e.target===target&&['Enter',' '].includes(e.key)){e.preventDefault();target.click()}};
     }
     target.onclick=()=>run(fn,label);
   }
 }
 function toggle(open,close,fn,target=node){
   const set=value=>{active=value;return fn(value)};
   primary(open,()=>set(!active),target);add('close',close,()=>set(false));
 }
 const pointer=(el,type,x=.5,y=.5)=>{
   const b=el.getBoundingClientRect();
   el.dispatchEvent(new PointerEvent('pointer'+type,{bubbles:true,button:0,buttons:['down','move'].includes(type)?1:0,
     pointerType:'touch',pointerId:23,isPrimary:true,clientX:b.left+b.width*x,clientY:b.top+b.height*y}));
 };
 function press(){
   const down=()=>pointer(node,'down'),up=()=>pointer(node,'up');
   add('play','Нажать',()=>{down();later(up,68)});
   add('hold','Удержать',()=>{down();later(()=>pointer(node,'move',.88,.25),(recipe.values.holdMs??190)+50)});
   add('release','Отпустить',up);
   tip('Нажмите и потяните элемент. Попробуйте отпустить палец за его пределами.');
 }
 const chips=items=>'<div class="sample-chips">'+items.map((v,i)=>'<button aria-pressed="'+!i+'">'+v+'</button>').join('')+'</div>';
 const choose=i=>demo.querySelectorAll('.sample-chips button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 const menu='<button>В избранное</button><button>Поделиться</button><button>Скрыть</button>';
 if(name in surfacePresets){
   if(name.endsWith('Glass')){
     const labels={headerGlass:'Коллекция',badgeGlass:'Новая подборка',messageGlass:'Сообщение…',captionGlass:'Северное сияние',mediaGlass:'03:24'};
     const el=mount(put('<div class="sample-glass '+name+'">'+svg(name==='messageGlass'?'up':name==='headerGlass'?'burger':name==='mediaGlass'?'play':'icon')+'<span>'+labels[name]+'</span></div>'));
     primary('Сменить фон',()=>document.querySelector('#bg').click(),el);
     tip('Смените фон и сравните размытие, оттенок и преломление по краям.');
   }else{
     const key={cardIcon:'icon',chatButton:'up',mediaButton:'play',toolButton:'tune'}[name];
     mount(put('<button class="sample-icon" aria-label="Нажать">'+svg(key)+'</button>'));press();
   }
 }else if(['surfacePress','offerPress','cardPress'].includes(name)){
   mount(put(name==='cardPress'?'<button class="flat-card" data-lg-art>'+card(0)+'</button>':
     '<button class="sample-btn '+(name==='offerPress'?'pill':'')+'">'+(name==='offerPress'?'Подборки':'Продолжить')+'</button>'));
   press();
 }else if(name.endsWith('Tilt')){
   const review=name==='reviewTilt';
   mount(put('<div class="tilter">'+(review?'<div class="sample-block"><b>★★★★★</b><p>Красиво и очень плавно!</p><em>Сегодня, 12:40</em></div>':name==='statTilt'?'<div class="sample-block"><em>Всего просмотров</em><strong>24 580</strong></div>':card(0))+'</div>'));
   function tilt(right){
     const b=node.getBoundingClientRect();
     return play({point:{x:b.left+b.width*(right?.96:.04),y:b.top+b.height*(right?.12:.88)}});
   }
   primary('Наклонить',()=>tilt(active=!active));
   add('release','Выровнять',()=>h.cancel());
   tip(review?'Наведите мышь или нажмите «Наклонить» для проверки без курсора.':'Удерживайте и двигайте мышь. На телефоне нажмите «Наклонить».');
 }else if(name==='page'){
   mount(put('<div class="screen-sample"></div>'));
   let i=0;
   const render=()=>{node.innerHTML='<em>Экран 0'+(i+1)+'</em>'+row(i)+'<button class="sample-btn">Дальше '+svg('play')+'</button>'};
   render();
   function travel(kind){
     return play({kind,header:node.firstElementChild,source:node.lastElementChild,update(){
       i=(i+(['back','product-out','search-close'].includes(kind)?5:1))%6;render();
       return {header:node.firstElementChild,content:node.children[1],target:node.children[1]};
     }});
   }
   primary('Вперёд',()=>travel('forward'),null);node.onclick=()=>run(list[0].fn,'Вперёд');
   for(const [key,label] of Object.entries({back:'Назад',section:'Раздел','product-in':'В товар','product-out':'Из товара',search:'Поиск','search-close':'Из поиска'}))add(key,label,()=>travel(key));
   tip('Переход захватывает весь экран. Без View Transitions используется вход содержимого.');
 }else if(['tabContent','panelSwap'].includes(name)){
   put('<div class="sample-box">'+chips(['Обзор','Детали'])+'<div class="swap"><div>'+row(0)+'</div><div inert>'+row(1)+(name==='panelSwap'?'<em>Открыто для просмотра</em>':'')+'</div></div></div>');
   const stage=mount($('.swap'));let current=0;
   const select=i=>{
     const from=stage.children[current],to=stage.children[i],direction=i-current;
     if(!direction)return;
     choose(i);current=i;
     return play({from,to,direction});
   };
   demo.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>run(()=>select(i),b.textContent));
   primary('Переключить',()=>select(1-current),null);
 }else if(name==='resize'||name==='list'){
   mount(put('<div class="sample-list">'+row(0)+row(1)+'</div>'));
   const replace=ids=>play({inset:0,update(){node.innerHTML=ids.map(row).join('')}});
   primary(name==='list'?'Сменить список':'Раскрыть',()=>replace((active=!active)?(name==='list'?[2,3,4]:[0,1,2]):[0,1]));
   if(name==='list')add('sort','Переставить',()=>replace([...node.children].filter(n=>n.dataset.key).map(n=>+n.dataset.key).reverse()));
   else add('close','Свернуть',()=>{active=false;return replace([0,1])});
 }else if(name==='favorite'){
   mount(put('<button aria-label="Избранное" class="sample-icon fav" aria-pressed="false">'+heart(false)+heart(true)+'</button>'));
   bind(node,'cardIcon');play({active:false,animate:false});
   toggle('В избранное','Убрать',active=>play({active}));
   tip('Нажмите на сердце повторно до окончания анимации.');
 }else if(name==='removeCard'){
   mount(put(row(0)));
   primary('Удалить',()=>{node.hidden=false;return play()});
   add('restore','Вернуть',()=>{h.cancel();node.hidden=false});
   tip('Сначала действует задержка удаления. Нажмите «Вернуть», чтобы отменить его.');
 }else if(name==='typing'){
   mount(put('<div class="sample-list">'+[0,1,2].map(row).join('')+'</div>'));
   primary('Проявить',()=>play({cards:node.children,labels:el=>[el.children[1]],search:true}));
 }else if(name==='searchEntry'){
   put('<div class="sample-box"><div class="sample-search">'+svg('tune')+'Поиск по коллекции</div>'+row(2)+'</div>');
   mount($('.sample-search'));primary('Открыть поиск',()=>play({sourceTop:node.getBoundingClientRect().top+64,content:$('.sample-row')}));
 }else if(['content','productEntry','actions','feedback','media','limit','message'].includes(name)){
   const examples={content:row(2),productEntry:card(1),media:card(2),feedback:'<div class="sample-block"><b>★★★★★</b><p>Всё получилось с первого раза</p><em>Сегодня, 12:40</em></div>',
    actions:'<div class="sample-btn">'+svg('icon')+' Сохранить подборку</div>',limit:'<div class="sample-block">Достигнут лимит</div>',message:'<div class="bubble">Привет! Как дела?<em>12:40</em></div>'};
   mount(put(examples[name]));primary(name==='message'?'Отправить':'Показать',()=>play());
   if(name==='content')for(const dir of [-1,1])add('dir'+dir,dir<0?'Слева':'Справа',()=>play({direction:dir}));
 }else if(['rail','tabRail','tagRail'].includes(name)){
   const rail=mount(put('<div class="sample-rail '+name+'">'+titles.map((t,i)=>'<button aria-pressed="'+!i+'">'+(name==='rail'?art(i):'')+t+'</button>').join('')+'</div>'));
   let current=0;
   function pick(i){
     current=i;[...rail.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
     return play({target:rail.children[i]});
   }
   [...rail.children].forEach((b,i)=>b.onclick=()=>run(()=>pick(i),titles[i]));
   primary('В конец',()=>play({position:rail.scrollWidth,mode:'coast'}),null);
   add('start','В начало',()=>play({position:0}));add('advance','Следующий',()=>pick((current+1)%titles.length));
   tip('Проведите пальцем по ленте или выберите элемент. Попробуйте прервать прокрутку.');
 }else if(['directoryScroll','quote','scroll'].includes(name)){
   const scroller=mount(put('<div tabindex="0" class="sample-scroll">'+Array.from({length:16},(_,i)=>name==='directoryScroll'?row(i%6):'<div class="bubble">'+(i===2?'Ответ на это сообщение':titles[i%6])+'<em>12:'+(30+i)+'</em></div>').join('')+'</div>'));
   if(name==='quote'){
     scroller.scrollTop=scroller.scrollHeight;
     primary('К цитате',()=>{scroller.scrollTop=scroller.scrollHeight;return play({target:scroller.children[2]})},null);
     add('end','В конец',()=>{scroller.scrollTop=scroller.scrollHeight});
   }else{
     primary('В конец',()=>play({position:scroller.scrollHeight}),null);
     add('start','В начало',()=>play({position:0}));
     add('short','На шаг',()=>play({position:scroller.scrollTop+125}));
     if(name==='scroll')add('append','Новое сообщение',()=>play({end:true,update(){scroller.append(scroller.children[0].cloneNode(true))}}));
   }
   tip('Прокрутите список вручную в середине перехода.');
 }else if(name==='reply'){
   put('<div class="sample-box"><div class="reply-preview" hidden><span>Ответ<em>Увидимся завтра?</em></span><button aria-label="Скрыть">'+svg('stop')+'</button></div><button class="sample-btn">Ответить</button></div>');
   mount($('.reply-preview'));toggle('Ответить','Скрыть',open=>play({open}),$('.sample-btn'));
   node.querySelector('button').onclick=()=>run(list[1].fn,'Скрыть');
 }else if(name==='contextMenu'){
   put('<div class="sample-chat"><button aria-controls="pop" class="bubble">Удерживайте сообщение</button><div id="pop" hidden class="float-menu">'+menu+'</div></div>');
   mount($('#pop'));const anchor=$('.bubble');
   primary('Открыть',()=>play({anchor}),null);
   add('close','Закрыть',()=>play({open:false}));node.onclick=list[1].fn;
   tip('Удерживайте сообщение, нажмите правую кнопку мыши или Shift + F10.');
 }else if(name==='chatPanel'){
   put('<div class="sample-box"><div class="chat-panel"><div><div data-lg-content>'+row(2)+'</div></div></div><button class="bubble">Сведения о товаре</button></div>');
   mount($('.chat-panel'));active=true;toggle('Переключить','Скрыть',open=>play({open}),$('.bubble'));
 }else if(name==='sheetDrag'){
   put('<div class="trial-sheet"><button data-lg-grip aria-label="Ручка шторки"><span></span></button><strong>Параметры</strong>'+row(0)+'</div>');
   mount($('.trial-sheet'));const grip=$('[data-lg-grip]');
   function move(n){
     node.hidden=false;pointer(grip,'down');pointer(grip,'move',.5,.5+n/grip.offsetHeight);
   }
   primary('Смахнуть',()=>{move(85);pointer(grip,'up')},null);
   add('hold','Потянуть',()=>move(36));
   add('release','Вернуть',()=>{if(node.hidden)preview();else pointer(grip,'cancel')});
   tip('Потяните за ручку и отпустите. Чтобы вернуть закрытую шторку, нажмите «Вернуть».');
 }else if(name==='menuList'){
   mount(put('<details class="nested"><summary>Коллекции</summary><div>'+menu+'</div></details>'));
   primary('Раскрыть',()=>play({open:!node.open}),null);add('close','Свернуть',()=>play({open:false}));
 }else if(name==='menuGlyph'){
   mount(put('<button class="sample-icon glyph" aria-label="Меню" aria-expanded="false">'+svg('burger')+svg('stop')+'</button>'));
   toggle('Открыть','Закрыть',open=>{node.setAttribute('aria-expanded',String(open));return play({open})});
 }else if(name==='serviceSwitch'){
   put('<div class="sample-services"><span data-lg-marker></span>'+['icon','image','notice'].map((key,i)=>'<button aria-label="'+titles[i]+'" aria-pressed="'+!i+'">'+svg(key)+svg(key)+'<span data-lg-hint></span></button>').join('')+'</div>');
   mount($('.sample-services'));const items=[...node.querySelectorAll('button')];
   primary('Следующий',()=>play({index:(items.findIndex(b=>b.getAttribute('aria-pressed')==='true')+1)%3}),null);
 }else if(['reviewMenu','discussion','backdrop','indexExtra'].includes(name)){
   const dark=name==='backdrop',side=name==='discussion',extra=name==='indexExtra';
   put('<div class="overlay-demo"><button class="sample-btn">Открыть</button><div hidden class="'+(dark?'shade':side?'side-panel':extra?'index-row':'float-menu')+'">'+(dark?'':side?'<strong>Обсуждение</strong>'+row(2):extra?'<button>А</button><button>Б</button><button>В</button>':menu)+'</div></div>');
   mount($('.overlay-demo').lastElementChild);
   toggle('Открыть','Закрыть',open=>play({open}),$('.sample-btn'));
   node.onclick=()=>run(list[1].fn,'Закрыть');
 }else if(name==='launch'){
   put('<div class="sample-launch"><strong>Nulla Glass</strong><canvas></canvas></div>');
   mount($('.sample-launch canvas'));
   primary('Завершить',()=>play({open:false}),null);add('start','Запустить',()=>play({open:true}));
   tip('Фон анимируется с момента открытия. Завершите запуск, чтобы увидеть затухание.');
 }else if(name==='homeGlow'||name==='searchShine'){
   if(name==='homeGlow'){
     put('<div class="sample-glow"><div></div><strong>Коллекция</strong></div>');mount($('.sample-glow div'));
   }else mount(put('<button class="sample-search">'+svg('tune')+' Найти подборку</button>'));
   primary('Воспроизвести',()=>play(),name==='homeGlow'?$('.sample-glow'):node);
 }else if(['caret','searchCaret','fieldState','fieldFocus'].includes(name)){
   const search=name==='searchCaret';
   mount(put('<input aria-label="Поле для проверки" class="sample-field '+(search?'light':'')+'" value="'+(search?'Найти подборку':'Ваше сообщение')+'">'));
   primary('Фокус',()=>{node.focus();node.setSelectionRange(node.value.length,node.value.length)},null);
   add('blur','Снять фокус',()=>node.blur());add('select','Выделить',()=>{node.focus();node.select()});
   tip('Введите текст и переместите каретку. Для выделения удерживайте слово.');
 }else{
   const label={buttonState:'Продолжить',activeFill:'Выбрано',navigation:'Главная',tabColor:'Мои заказы',tagFill:'Новинки',
     hoverFill:'Наведение',ledgerFill:'История операций',optionColor:'По рейтингу',repeatIcon:'Повторить'}[name];
   if(!label)throw Error('Missing scene '+name);
   const btn=put('<button class="sample-state '+name+'"><span>'+svg(name==='repeatIcon'?'repeat':'icon')+'</span>'+label+'</button>');
   mount(name==='repeatIcon'?btn.querySelector('span'):btn);
   toggle('Изменить','Вернуть',on=>play({update(){btn.classList.toggle('on',on)}}),btn);
 }
 add('rapid','Быстрый повтор',()=>{
   const first=list[0].fn,second=list.find(item=>['close','start','restore'].includes(item.key))?.fn||first;
   first();later(second,105);later(first,215);
 });
 add('cancel','Отмена',()=>{h.cancel();if(node.matches('input'))node.blur();if(name==='contextMenu')active=false});
 add('rest','Покой',preview);
 for(const {key,label,fn} of list){
   const b=document.createElement('button');b.dataset.action=key;
   b.innerHTML=(['play','rapid','cancel','rest'].includes(key)?svg(({rapid:'repeat',cancel:'stop',rest:'undo'})[key]||key):'')+label;
   b.onclick=()=>run(fn,label);actions.append(b);
 }
 state.textContent='В покое';
 return {destroy(){dead=true;clear();for(const ctrl of handles.reverse())ctrl.destroy()}};
}
