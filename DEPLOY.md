# Деплой Spendly на GitHub Pages — инструкция

## ✅ Что уже сделано автоматически
- Весь код Spendly запушен в `main` и `arena/019fe781-spendly`
- Готовая сборка сайта уже запушена в ветку `gh-pages` (7 файлов: `index.html`, `404.html`, `assets/*`)
- Сборка учитывает `base: /spendly/` → будет работать на `https://BlackCapone585.github.io/spendly/`

## 🌐 3 сайта в проекте
- `https://BlackCapone585.github.io/spendly/` — ознакомительный лендинг
- `https://BlackCapone585.github.io/spendly/app` — кабинет для счета (транзакции, кредиты/ипотека)
- `https://BlackCapone585.github.io/spendly/download` — скачивание (PWA, iOS/Android, Desktop)

## 🔧 Включить Pages вручную (2 клика, т.к. токен Arena не имеет права `pages:write`)

1. Открой https://github.com/BlackCapone585/spendly/settings/pages
2. В разделе **Build and deployment** выбери:
   - **Source**: `Deploy from a branch`
   - **Branch**: `gh-pages` / `(root)`  →  **Save**
3. Подожди 1-2 мин → сайт появится на `https://BlackCapone585.github.io/spendly/`

Проверь: открой ссылку, перейди в `/app` и `/download` — маршруты работают через `404.html` fallback.

## 🤖 Автодеплой через GitHub Actions (опционально)

Файл `.github/workflows/deploy.yml` уже подготовлен локально (см. ниже). Чтобы он работал:

1. В Arena нажми **Reconnect GitHub** и дай разрешение `Workflow` (галочка `workflows`)
2. Или добавь файл вручную в GitHub UI: `Add file → Create new file` → путь `.github/workflows/deploy.yml` → вставь содержимое → `Commit`

```yaml
name: Deploy Spendly to GitHub Pages
on:
  push:
    branches: ["main", "arena/019fe781-spendly"]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: "pages"
  cancel-in-progress: false
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run build
      - run: cp dist/index.html dist/404.html && touch dist/.nojekyll
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
  deploy:
    environment: { name: github-pages, url: ${{ steps.deployment.outputs.page_url }} }
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

После этого каждый `git push` в `main` будет автоматически пересобирать и деплоить.

## 📦 Локальный деплой вручную (без GitHub UI)

```bash
GITHUB_ACTIONS=true npm run build
cp dist/index.html dist/404.html
touch dist/.nojekyll
# запушь dist в ветку gh-pages (как сделано в этом релизе)
```

## 🔐 Система
- Код на `main` — вся система: React + Vite + Tailwind, Auth/Data Context, 105 функций
- Регистрация/вход — `src/context/AuthContext.jsx` (localStorage)
- GitHub хранит всё: исходники на `main`, собранные сайты на `gh-pages`

Если нужен кастомный домен — Settings → Pages → Custom domain.
