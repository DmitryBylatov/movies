# Причал

Статический сайт с Android-приложениями Дмитрия Булатова: «Полка», «Морошка»
и «Моя мигрень». У каждого приложения — своя страница с презентацией,
changelog, характеристиками и прямой ссылкой на APK.

Сайт публикуется из репозитория `DmitryBylatov/movies` через GitHub Pages:
`https://dmitrybylatov.github.io/movies/`.

## Структура

```
index.html                     главная
apps/polka/index.html          страница Полки
apps/moroshka/index.html       страница Морошки
apps/moya-migren/index.html    страница Моей мигрени
privacy.html                   приватность
downloads/                     APK-файлы и version.json для проверки обновлений
assets/css/site.css            стили
assets/js/site.js              меню, появление секций
assets/fonts/                  Unbounded + Nunito
assets/img/                    иконки и скриншоты
```

Сборщика нет: это обычный HTML, CSS и JS. Достаточно открыть `index.html`
или запустить локальный сервер.

## Локальный просмотр

```powershell
python -m http.server 8080
```

Открыть `http://localhost:8080/`.

## Как обновить приложение

1. Положить новый APK в `downloads/` с именем `polka-X.Y.apk`,
   `moya-migren-X.Y.apk` или `moroshka-X.Y.apk`.
2. Обновить на странице приложения версию, дату, размер и ссылку на файл.
3. Добавить запись в блок «Обновления»: что добавлено, изменено и убрано.
4. Обновить историю версий и, если нужно, скриншоты в `assets/img/`.
5. Для приложений с проверкой обновлений обновить `downloads/*-version.json`.
6. Проверить, что кнопка скачивания ведёт на существующий файл.

## Проверка обновлений из приложения

«Полка» и «Моя мигрень» запрашивают JSON-манифест:

- `downloads/polka-version.json`
- `downloads/moya-migren-version.json`

Формат:

```json
{
  "version": "2.0",
  "versionCode": 14,
  "date": "2026-12-13",
  "url": "https://dmitrybylatov.github.io/movies/downloads/moya-migren-2.0.apk",
  "notes": ["Что нового"]
}
```

Приложение сравнивает `versionCode`, показывает changelog и ссылку на APK.

## Аналитика

Сайт использует GoatCounter:

- скрипт: `https://dmitryprichal.goatcounter.com/count`;
- dashboard: `https://dmitryprichal.goatcounter.com`;
- без cookie и без персональных идентификаторов;
- события скачивания: `download-polka-1.4`, `download-moroshka-2.1`,
  `download-moya-migren-2.0`;
- событие Telegram: `telegram`.

Счётчики по кликам, а не по завершённым скачиваниям APK.

## Публикация

GitHub Pages: ветка `main`, папка `/ (root)`. Файл `.nojekyll` уже добавлен,
чтобы GitHub не обрабатывал сайт через Jekyll.

После `git push` в `main` сайт обновляется автоматически. Настройка Pages:
Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`.

## Важно про APK

«Полка» и «Морошка» — debug-сборки. «Моя мигрень» — release-сборка с
постоянной подписью. Для обновления поверх старой версии нужна та же подпись.
Для Google Play нужен отдельный release-ключ и подписанный APK/AAB.

## Контакты

Telegram: [@dmitru_fairy](https://t.me/dmitru_fairy)
