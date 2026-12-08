# RENFT — адаптивный лендинг

Учебный проект по макету Renft / Adidas Sneakers 2.

## Демо

- Сайт: https://vladykov05.github.io/renft-landing/
- Репозиторий: https://github.com/VladykoV05/renft-landing

## Figma

- Файл: https://www.figma.com/design/NpruMZsRvWpoggZKoa93rk/Adidas-Sneakers-2
- PC-прототип: экран `Renft · Главная · Desktop · Light` (`node-id=2124-6016`)
- Mobile-прототип: экран `Renft · Главная · Mobile · Light` (`node-id=2125-6088`)

Переходы в прототипах настроены из шапки, мобильного меню, футера, карточек и кнопок.

## Страницы

- `index.html` — главная (лендинг из 5 блоков)
- `catalog.html` — каталог с фильтрами и сортировкой
- `product.html` — карточка товара: размеры 36–45, количество, таблица размеров, похожие модели
- `blog.html` — блог
- `login.html` — вход с валидацией
- `cart.html` — корзина с оформлением заказа

## Технологии

- HTML5
- CSS3: Grid, Flexbox, CSS-переменные, media queries
- Vanilla JavaScript: слайдер, фильтры, корзина, оформление заказа с валидацией, выбор размера, маска телефона +375, тема, меню, FAQ, валидация входа
- Google Fonts: Urbanist

Без сборки и зависимостей — открывается как статический сайт.

## Адаптив

- Desktop: ≥ 1280 px, контент 1200 px, 12 колонок, margins 120 px
- Tablet: 768–1279 px, контент 688 px, 8 колонок, margins 40 px
- Mobile: < 768 px, контент 361 px, 4 колонки, margins 16 px
- Phone landscape: `@media (orientation: landscape) and (max-height: 520px)`

Дополнительно: тёмная тема, мобильное меню, уменьшенная анимация при `prefers-reduced-motion`.

## Локальный запуск

```bash
cd renft-landing
python3 -m http.server 8000
```

Открыть `http://127.0.0.1:8000/`.

## Деплой

GitHub Pages из ветки `main`, корень репозитория:

```bash
git add .
git commit -m "update"
git push
```
