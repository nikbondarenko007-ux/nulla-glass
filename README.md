# Nulla Glass 1.5.0-rc.2

Локальный кандидат независимого форка [Liquid Glass 1.4.1](https://github.com/millkivey/liquid-glass).
Эталон пресетов — тёмная тема Mono 23. Проверка этого кандидата на физических
телефонах ещё не завершена. Публикация отключена.

Для интеграции с NullaDonate 385ae30 используйте `dist/liquid-glass.donate.min.js`
вместе с `dist/liquid-glass-warm.js`. [Порядок проверки и подключения](DONATE.md).
Обычные входы ESM и classic не содержат селекторов магазина.

## Быстрый старт

Если зависимости уже установлены, достаточно `npm run build` и `npm run bench`.
После чистого клонирования используйте Node 22+, Git и `npm ci --ignore-scripts`.
Откройте [лабораторию](http://127.0.0.1:4174/lab) или
[стенд A/B с 1.4.1](http://127.0.0.1:4174/). Все 77 пресетов доступны
в лаборатории. [Проверка с телефона в сети Wi-Fi](bench/README.md#проверка-по-wi-fi).

Для локального подключения возьмите `dist/` целиком вместе с уведомлениями
и лицензиями. Для сборщика используйте ESM. Имена входов пакета и глобальное
имя LiquidGlass оставлены для совместимости. Установка опубликованного
пакета upstream не даст пресетов этого форка.

```html
<button id="buy">Продолжить</button>
<div id="modes" role="tablist" aria-label="Режим">
  <button role="tab" aria-selected="true">День</button>
  <button role="tab" aria-selected="false">Неделя</button>
</div>
<style>
  #buy, #modes { color: #e3e3e3; height: 43px; border-radius: 12px; border: 1px solid transparent }
  #modes { display: flex; width: 100%; box-sizing: border-box; padding: 3px; overflow: hidden }
  #modes button { flex: 1; color: inherit; border: 0; border-radius: 8px }
</style>
<script type="module">
  import { applyPreset } from './dist/liquid-glass.mjs';
  const button = applyPreset(document.querySelector('#buy'), 'primary');
  const tabs = applyPreset(document.querySelector('#modes'), 'tabs');
  // tabs.controller.select(1)
  // button.destroy()
</script>
```

Для обычного script подключите `dist/liquid-glass.min.js`, затем вызовите
`LiquidGlass.applyPreset(element, 'button')`. Прежние `glass()`, `auto()`,
`data-glass`, `glass.rim(buttonController, width, height, radius)` и
`tabs.controller.clear()` доступны. Не совмещайте автоматический и ручной
монтаж на одном узле. Для движка copy задайте фоновый элемент через
`config.source` или `data-glass-source` по [инструкции](UPSTREAM.ru.md).

## Пресеты

| Имя | На какой элемент ставить |
| --- | --- |
| `button`, `primary`, `icon` | Нативная кнопка. Клавиатура, мышь и касание используют одну пружину. |
| `tabs` | Панель с кнопками. Для стрелок нужны role=tablist и role=tab. Геометрия Mono 23 рассчитана на border-box. |
| `strip` | Лента width:max-content в родителе с overflow-x:auto и атрибутом data-glass-scroll. Линза и пружина как у tabs, без общей подложки, тени и рамки. До захвата проходит 100 мс. При выборе лента плавно выводит кнопку из зоны затухания. Полностью видимая кнопка остаётся на месте. |
| `switch`, `slider` | Обёртка с input type=checkbox или type=range. Состояние остаётся в input. |
| `burger` | Контейнер с двумя детьми, кнопкой и списком кнопок или ссылок. |
| `dropdown`, `notice` | Поверхность с содержимым. Добавьте hidden для старта в закрытом состоянии. Уведомление скрывается через 2600 мс, visibleMs=0 отключает таймер. |
| `sheet`, `popup` | Внутренняя панель. Переносится движение, оформление, backdrop и жизненный цикл dialog задаёт приложение. |
| `input` | Обёртка с границей и нативным input или textarea. Для сложного контура доступна переменная --glass-field-light. |

Выбор вкладки вызывает `glass:change`. Метод `clear()` снимает линзу.
Если выбор контролирует приложение, снимите также активные атрибуты
в своей модели. Раскрываемые элементы имеют `open()`, `close()`, `toggle()`
и события начала `glass:open` и `glass:close`. За размещение, aria-связи,
фокус модального окна, блокировку прокрутки и действия отвечают потребители.
Формы и маршруты библиотеки не касаются.

```js
import { applyPreset, preset, parsePreset, presets, ranges } from './dist/liquid-glass.mjs';

const tuned = preset('dropdown', {closeMs: 120});
const json = JSON.stringify(tuned);
const menu = applyPreset(element, parsePreset(json));
trigger.addEventListener('click', () => menu.toggle());
// menu.cancel() или menu.destroy()
```

Вместо JSON можно передать `applyPreset(element, 'button', {gain: 1.1})`.
Схема v1 хранит version, name и values. Неизвестные поля и версии,
некорректные типы, цвета вне #RRGGBB и числа вне диапазона вызывают ошибку
до замены работающего пресета. Исходные значения лежат в `presets`,
границы и шаги интерфейса в `ranges`. Продолжительность задаётся в мс,
угловая скорость пружины в рад/с, затухание пружины безразмерно.
`interrupt` позволяет продолжить движение, погасить скорость для пружины
или начать временную анимацию заново.

На узле могут работать один контроллер стекла и отдельные эффекты движения.
Замена того же эффекта освобождает его прежний дескриптор.
При удалении элемента из документа обработчики снимаются автоматически.
Для отключённых деревьев, Shadow DOM и ручного размонтирования используйте
`destroy()`. Переходы учитывают prefers-reduced-motion. Декларации находятся
в `dist/liquid-glass.d.ts`. В проекте нет зависимостей времени выполнения.

## Переходы и эффекты Mono 23

В приложении нужен только модуль из dist. Лаборатория и сервер стенда
не участвуют в работе эффектов. Библиотека не загружает данные и изображения.
Приложение передаёт собственные элементы и обновляет их в синхронном `update`.

```js
import {applyPreset, motionPresets, surfacePresets, preset, parsePreset} from './dist/liquid-glass.mjs';

// root сохраняется при смене экрана.
const page = applyPreset(root, 'page');
await page.play({kind: 'product-in', update() { root.replaceChildren(productView) }});
await page.play({kind: 'product-out', update() { root.replaceChildren(listView) }});

// Для двух панелей в одной ячейке grid. Изначально у второй стоит inert.
const panels = applyPreset(stage, 'tabContent');
await panels.play({from: first, to: second, direction: 1});
await panels.play({from: second, to: first, direction: -1});

// Стекло и движение значка на одной кнопке с двумя изображениями.
const icon = applyPreset(saveButton, 'cardIcon');
const heart = applyPreset(saveButton, 'favorite');
saveButton.addEventListener('click', () => {
  heart.play({active: saveButton.getAttribute('aria-pressed') !== 'true'});
});

// JSON содержит только параметры. Узлы и обработчики передаются при запуске.
const json = JSON.stringify(preset('reply'));
const reply = applyPreset(preview, parsePreset(json));
await reply.play({open: true, scroller: historyPane});
await reply.play({open: false, scroller: historyPane});
```

В `motionPresets` лежат исходные настройки движения, в `surfacePresets` дополнительные
профили стекла. Меняйте локальные значения через третий аргумент
`applyPreset(el, 'reply', {openMs: 170, childMs: 40})`. Для возврата к эталону
повторите вызов без поправок. Обычная анимация возвращает из `play()` обещание
с результатом `true` при завершении и `false` при отмене. Новый запуск прерывает
предыдущий в том же эффекте. Горизонтальная прокрутка меняет цель на ходу.
Для жестов, каретки и переходов CSS достаточно одного вызова `applyPreset`.
`cancel()` останавливает текущую операцию, `destroy()` снимает обработчики.
Состояния приложения и содержимое, записанные через `update`, остаются у приложения.

| Пресет | Подключение и исходные значения |
| --- | --- |
| `page` | `play({kind, update})`. Для `forward` и `back` сдвиг нижнего экрана 12%, для `product-in` и `product-out` масштаб 0,98. В обоих случаях 360 мс. Для `section` 290 мс. `search` и `search-close` обновляют экран синхронно. При выходе из чата, открытом диалоге или необходимости немедленного фокуса передайте `capture:false`. Возврат из update может задать новые `{header,content,target}`. |
| `content`, `productEntry`, `searchEntry` | Вход содержимого за 300 мс, направление −1, 0 или 1. Карточка товара поднимается на 32 px за 340 мс. Для поиска передайте `sourceTop`, `target` и `content`. |
| `tabContent`, `panelSwap` | `play({from,to,direction})`. Вкладки входят за 300 мс с паузой 24 мс и выходят за 112 мс. Альтернативный поворот на 12° со сменой высоты длится 260 мс. |
| `resize`, `actions` | `play({update})` измеряет высоту до и после замены за 170 мс. Новая секция действий входит за 175 мс. |
| `list`, `removeCard`, `feedback` | На позиционированном списке вызовите `play({update})` с ключами data-key на детях либо функциями `items()` и `key(el)`. Вход 340 мс с шагом 20 до 60 мс, перемещение 260 мс, уход прежнего списка 160 мс. Отдельная карточка скрывается через 3000 + 160 мс, для возврата до удаления вызовите `cancel()`. Вход отзывов 230 мс. |
| `favorite` | Два img или svg в одной ячейке grid. Контур и сердце можно передать как `outline` и `heart`. Биение 1250 мс, исчезновение контура 150 мс, при снятии два этапа по 410 мс. |
| `typing` | Текстовый узел или `play({cards,labels: card => [...card.querySelectorAll('span')], search:true})`. Маска по строкам, 15 мс на знак до 200 мс, шаг 45 мс. |
| `message`, `reply`, `quote` | Отправка 330 мс. У ответа начальное состояние hidden, появление 170 мс, текст и крестик с первого кадра за 40 мс, закрытие 180 мс. Для цитаты на прокручиваемой области вызовите `play({target,obstacle})`. Центрирование 240 мс, подсветка 1150 мс. |
| `chatPanel`, `contextMenu` | Панель на grid с первой обёрткой и data-lg-content, опционально data-lg-spacer. `play({open,keepSpace,overlap})`. Перемещение 260 мс, прозрачность 210 мс. Меню рядом с элементом открывается через `play({anchor,point})` либо по aria-controls, удержанию 420 мс и Shift+F10. Вход 170 мс, выход 120 мс. |
| `media`, `limit`, `discussion`, `backdrop` | Появление медиа 300 мс и предупреждения 460 мс. Для бокового диалога и отдельного элемента фона используйте `play({open})`. Сдвиг 360/240 мс, затемнение 260/220 мс. |
| `menuList`, `reviewMenu`, `menuGlyph`, `indexExtra` | `play({open,up})` для меню и дополнительного блока указателя. На details сохраняется нативное раскрытие, высота анимируется при поддержке ::details-content. Два значка меню реагируют на aria-expanded. |
| `surfacePress`, `cardPress`, `offerPress` | Упругое нажатие для поверхностей без стеклянной кнопки. Удержание 170 мс, шаг интегратора до 1/240 с. data-lg-art сохраняет яркость обложки. |
| `cardTilt`, `statTilt`, `reviewTilt` | Установите на неподвижную обёртку. Наклоняется data-lg-face или первый дочерний элемент. Вход 300 мс, возврат 470 мс. |
| `sheetDrag` | На той же панели, что и `sheet`, с ручкой data-lg-grip. Порог 55 px либо быстрый жест от 18 px со скоростью выше 0,65 px/мс. Событие glass:dismiss допускает preventDefault. |
| `rail`, `tagRail`, `tabRail` | На контейнере overflow-x:auto. Мышь, колесо, инерция и нативные свайпы. `play({target})` показывает выбранный элемент. |
| `scroll`, `directoryScroll` | Переход к `target` с учётом `obstacle` или `play({end:true,update})` в чате. Указатель длинного списка принимает `{target,top,fade}`, дальний переход 390 мс. |
| `caret`, `searchCaret`, `fieldState`, `fieldFocus` | На input или textarea. Каретка 2 px, период 1000 мс. Для паролей и контрастного режима остаётся нативной. Цвета поля 170 мс, тень фокуса 140 мс. |
| `launch`, `homeGlow`, `searchShine` | Для загрузки нужен отдельный полноэкранный canvas, `play()` гасит его за 320 мс, `play({open:true})` возобновляет. Подсветка на отдельном слое за 1350 мс, смещение доступно в --lg-glow-offset. Блик поиска за 800 мс после 110 мс на кнопке без стекла. |
| `buttonState`, `activeFill`, `navigation`, `tabColor`, `tagFill`, `hoverFill`, `ledgerFill`, `optionColor`, `repeatIcon` | Назначают исходные переходы цветов, тени, фильтра и прозрачности. Конечные состояния задают классы приложения. Выберите один профиль CSS-переходов на узел. |
| `serviceSwitch` | Контейнер с кнопками, двумя иконками и aria-pressed. Маркер data-lg-marker, подсказка data-lg-hint. Перемещение по клику или `play({index})` за 170 мс, шаг 56,333 px. |

Дополнительное стекло для панелей доступно как `headerGlass`, `captionGlass`,
`badgeGlass`, `mediaGlass`, `messageGlass`. На шапке маска применяется
к слою фильтра. Размеры и отступы задаёт приложение. Для кнопок есть
`cardIcon`, `toolButton`, `mediaButton`, `chatButton`. В длинных списках
`cardIcon` готовит стекло за 200 px до появления и освобождает за 700 px
от видимой области. Пока кнопка далеко от экрана, `controller` может быть null.

## Проверка

`npm test`, `npm run check -- --dry-run`, `npm run test:lab`, `npm run test:catalog`, `npm run test:motion` и
`node bench/motion-frames.mjs`.
Для браузерных тестов нужен уже установленный Playwright Core.
[Методика](bench/README.md) · [Аудит и ограничения](AUDIT.md) · [История](CHANGELOG.md).

Copyright (c) 2026 millkivey, [MIT](LICENSE). Часть оптики основана на
AndroidLiquidGlass, Copyright 2025 Kyant, [Apache 2.0](licenses/Apache-2.0.txt).
Сохраняйте [NOTICE](NOTICE), обе лицензии и баннеры сборок. Форк не связан
с Apple и не является официальной версией millkivey.
