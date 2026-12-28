# Nulla Glass 1.5.0-rc.1

Локальный кандидат независимого форка [Liquid Glass 1.4.1](https://github.com/millkivey/liquid-glass).
Эталон пресетов — тёмная тема Mono 23. Проверка этого кандидата на физических
телефонах ещё не завершена. Публикация отключена.

## Быстрый старт

Если зависимости уже установлены, достаточно `npm run build` и `npm run bench`.
После чистого клонирования используйте Node 22+, Git и `npm ci --ignore-scripts`.
Откройте [лабораторию](http://127.0.0.1:4174/lab) или
[стенд A/B с 1.4.1](http://127.0.0.1:4174/).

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
| `strip` | Лента width:max-content в родителе с overflow-x:auto и атрибутом data-glass-scroll. До захвата проходит 100 мс. |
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

Повторный вызов заменяет контроллер и возвращает новый дескриптор.
При удалении элемента из документа обработчики снимаются автоматически.
Для отключённых деревьев, Shadow DOM и ручного размонтирования используйте
`destroy()`. Переходы учитывают prefers-reduced-motion. Декларации находятся
в `dist/liquid-glass.d.ts`. В проекте нет зависимостей времени выполнения.

## Проверка

`npm test`, `npm run check -- --dry-run` и `npm run test:lab`.
Для браузерных тестов нужен уже установленный Playwright Core.
[Методика](bench/README.md) · [Аудит и ограничения](AUDIT.md) · [История](CHANGELOG.md).

Copyright (c) 2026 millkivey, [MIT](LICENSE). Часть оптики основана на
AndroidLiquidGlass, Copyright 2025 Kyant, [Apache 2.0](licenses/Apache-2.0.txt).
Сохраняйте [NOTICE](NOTICE), обе лицензии и баннеры сборок. Форк не связан
с Apple и не является официальной версией millkivey.
