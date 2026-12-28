// Display names only. Values and effects always come from the built fork.
export const sections=[
 ['Переходы','play',{page:'Смена экрана',content:'Вход содержимого',productEntry:'Вход товара',searchEntry:'Вход поиска',tabContent:'Смена вкладки',panelSwap:'Поворот панелей',resize:'Изменение высоты',actions:'Блок действий'}],
 ['Карточки','icon',{list:'Смена списка',removeCard:'Удаление карточки',favorite:'Избранное',feedback:'Отзывы',typing:'Появление текста',media:'Медиа',limit:'Предупреждение'}],
 ['Жесты','pulse',{surfacePress:'Нажатие',cardPress:'Нажатие карточки',offerPress:'Нажатие метки',cardTilt:'Наклон карточки',statTilt:'Наклон статистики',reviewTilt:'Наклон отзыва',sheetDrag:'Жест шторки'}],
 ['Прокрутка','strip',{rail:'Лента',tagRail:'Лента меток',tabRail:'Лента вкладок',scroll:'К сообщению',directoryScroll:'Переход к разделу'}],
 ['Чат','notice',{message:'Отправка',reply:'Ответ',quote:'К цитате',contextMenu:'Контекстное меню',chatPanel:'Панель чата'}],
 ['Меню и панели','burger',{menuList:'Вложенное меню',reviewMenu:'Меню отзыва',menuGlyph:'Значок меню',discussion:'Боковая панель',backdrop:'Затемнение',indexExtra:'Блок указателя',serviceSwitch:'Выбор сервиса'}],
 ['Загрузка и свет','image',{launch:'Запуск',homeGlow:'Свечение',searchShine:'Блик поиска'}],
 ['Ввод','input',{caret:'Каретка',searchCaret:'Каретка поиска',fieldState:'Цвет поля',fieldFocus:'Тень фокуса'}],
 ['Состояния','switch',{buttonState:'Состояние кнопки',activeFill:'Активная заливка',navigation:'Навигация',tabColor:'Цвет вкладки',tagFill:'Цвет метки',hoverFill:'Наведение',ledgerFill:'Строка истории',optionColor:'Цвет пункта',repeatIcon:'Значок повтора'}],
 ['Стекло','popup',{headerGlass:'Шапка',captionGlass:'Подпись обложки',badgeGlass:'Бейдж',mediaGlass:'Подпись медиа',messageGlass:'Поле сообщения',cardIcon:'Иконка карточки',toolButton:'Инструмент',mediaButton:'Кнопка медиа',chatButton:'Кнопка чата'}]
];
export const motionLabels={
 duration:'Длительность, мс',sectionMs:'Раздел, мс',underPercent:'Сдвиг фона, %',underOpacity:'Видимость фона',productScale:'Масштаб фона',
 x:'Сдвиг X, px',y:'Сдвиг Y, px',maxOffset:'Предел, px',fallbackOffset:'Без цели, px',scale:'Масштаб',exitMs:'Уход, мс',exitX:'Уход X, px',travelRatio:'Доля ширины',angle:'Угол, °',
 staggerMs:'Шаг, мс',maxDelay:'Пауза до, мс',moveMs:'Перенос, мс',maxShift:'Предел, px',beatMs:'Биение, мс',outlineMs:'Контур, мс',splitMs:'Разлом, мс',
 charMs:'На знак, мс',maxDuration:'Максимум, мс',fadeWidth:'Градиент, px',childMs:'Текст, мс',radius:'Радиус, px',highlightMs:'Подсветка, мс',holdMs:'Удержание, мс',
 anchorMs:'Источник, мс',fadeMs:'Затухание, мс',returnMs:'Возврат, мс',threshold:'Порог, px',flickDistance:'Рывок, px',flickSpeed:'Скорость, px/мс',
 travel:'Смещение, px',zoomRate:'Темп роста',holdDamping:'При удержании',pullDistance:'Сопротивление, px',enterMs:'Вход, мс',inset:'Отступ, px',perspective:'Глубина, px',
 nearEnd:'У края, px',jumpMs:'Прыжок, мс',baseMs:'База, мс',viewports:'Длина в экранах',dragMs:'Захват, мс',wheelMs:'Колесо, мс',coastMs:'Инерция, мс',
 tabMs:'К вкладке, мс',period:'Период, мс',width:'Ширина, px',height:'Высота, px',filterMs:'Фильтр, мс',hoverMs:'Наведение, мс',fillMs:'Заливка, мс',stepY:'Шаг, px'
};
// Slider spans are for fine tuning. Numeric input permits the full validated range.
export function motionRange(k,v){
 if(/Ms$|^duration$|^delay$|Duration$|Delay$|^period$/.test(k)){
  const lo=['dragMs','wheelMs','coastMs','tabMs','period'].includes(k)?1:0;
  return [lo,Math.max(300,v*3),1,60000];
 }
 if(k==='offsetY')return [-500,500,1];
 if(k==='underPercent'||k==='angle')return [0,100,1];
 if(['opacity','underOpacity','travelRatio'].includes(k))return [0,1,.01];
 if(['productScale','scale','gain','zoomRate','flickSpeed','viewports'].includes(k))return [k==='gain'?0:.01,5,.005];
 if(k.endsWith('Damping'))return [1,100,1];
 if(k==='stiffness')return [1,1400,1];
 if(k==='perspective')return [1,4000,1];
 return [['width','height','travel','pullDistance'].includes(k)?1:0,Math.min(500,Math.max(20,4*v)),k==='stepY'?.001:1,500];
}
