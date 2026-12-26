# Nulla Glass

Независимый экспериментальный форк [Liquid Glass 1.4.1](https://github.com/millkivey/liquid-glass)
для Android WebView и Telegram Mini Apps. Проект не связан с Apple и не
является официальной версией millkivey. Публикация отключена.

Сохранены глобальный LiquidGlass, модули, типы, пути импорта и атрибуты
data-glass. Имя и версия в package.json оставлены для совместимости с базой.
Для локальной проверки используйте файлы из dist этого репозитория.
Инструкции по CDN в [исходном руководстве](UPSTREAM.ru.md) относятся к оригиналу.

Node 22+, npm, Git и tar. Выполните npm ci --ignore-scripts, npm run build,
npm test, npm run check и npm audit. [Сравнительный стенд](bench/README.md)
запускается командой npm run bench. См. [аудит](AUDIT.md) и [изменения](CHANGELOG.md).

Copyright (c) 2026 millkivey, [MIT](LICENSE). Часть оптики основана на
AndroidLiquidGlass, Copyright 2025 Kyant, [Apache 2.0](licenses/Apache-2.0.txt).
Сохраняйте [NOTICE](NOTICE) и обе лицензии. Демо upstream исключено из поставки.
