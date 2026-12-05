# STREET VAULT

Одностраничный сайт-витрина графіті-спорядження: маркери Molotov, сквізери Grog і Dripper, заправки Flow та стікери. Замовлення йде напряму в Telegram — без кошика та оплати на сайті.

**Стек:** HTML + CSS + vanilla JavaScript. Без сборки и зависимостей.

## Что внутри

- Тёмный acid-дизайн: Anton + Inter, акцент `#ccff00`.
- Каталог с фильтрами по категориям, поиск, избранное.
- Карточка товара с галереей, свайпом и deep-link `?p=<id>`.
- Мобильная версия: нижний dock, горизонтальные фильтры, bottom-sheet товара.
- Прямая кнопка «Замовити в Telegram» в карточке товара.
- Адаптив от 360 px, поддержка safe-area и `prefers-reduced-motion`.

## Структура

```text
street-vault/
├── index.html          # разметка страницы
├── styles.css          # стили и адаптив
├── app.js              # каталог, поиск, избранное, модалка
├── assets/
│   └── img/            # фото товаров и канала
├── .nojekyll           # нужно для GitHub Pages
├── .gitignore
└── README.md
```

## Локальный просмотр

Достаточно открыть `index.html` в браузере. Для корректной работы относительных путей и deep-link удобнее поднять простой сервер:

```powershell
cd street-vault
python -m http.server 8101
```

Затем открыть <http://127.0.0.1:8101/>.

Если Python не установлен, подойдёт расширение Live Server в VS Code.

## Публикация на GitHub

### Вариант 1 — через сайт GitHub (без Git)

1. Создай новый репозиторий на <https://github.com/new>.
2. Нажми **uploading an existing file**.
3. Перетащи содержимое папки `street-vault` (не саму папку): `index.html`, `styles.css`, `app.js`, `assets`, `README.md`, `.nojekyll`.
4. Закоммить изменения.

### Вариант 2 — через Git / GitHub CLI

Git и GitHub CLI уже установлены. В PowerShell:

```powershell
cd "C:\Users\Admin\Documents\Проект по умолчанию\street-vault"

# один раз: вход в GitHub
gh auth login

# создать публичный репозиторий и запушить текущую папку
gh repo create street-vault --public --source=. --remote=origin --push
```

Если репозиторий уже создан вручную:

```powershell
git remote add origin https://github.com/<username>/street-vault.git
git branch -M main
git push -u origin main
```

### GitHub Pages

После пуша:

1. Открой репозиторий → **Settings** → **Pages**.
2. В **Build and deployment** выбери **Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)`.
4. Сохрани — сайт будет доступен по адресу `https://<username>.github.io/street-vault/`.

Файл `.nojekyll` уже добавлен, чтобы GitHub Pages не обрабатывал статику через Jekyll.

## Контакты

- Менеджер: [@Turman4ik](https://t.me/Turman4ik)
- Telegram-канал: [@valt_street](https://t.me/valt_street)
