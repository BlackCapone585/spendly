# Spendly — считай деньги умно 💰

**Траты • Кредиты • Ипотека • 100+ функций** — 3 сайта и система уже в GitHub

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-live-brightgreen)](https://BlackCapone585.github.io/spendly/) [![Release](https://img.shields.io/github/v/release/BlackCapone585/spendly)](https://github.com/BlackCapone585/spendly/releases/tag/v3.0.0) [![main](https://img.shields.io/github/last-commit/BlackCapone585/spendly/main)](https://github.com/BlackCapone585/spendly)

Современная веб-платформа для учета личных и семейных финансов. Включены **3 сайта в одном проекте**: ознакомительный лендинг, кабинет для счета и страница скачивания, плюс регистрация/авторизация.

**🌐 Сайты в GitHub (ветка `gh-pages` уже собрана):**
- **Live (после включения Pages):** https://BlackCapone585.github.io/spendly/ — ознакомительный
- **Live:** https://BlackCapone585.github.io/spendly/app — сайт для счета (кабинет)
- **Live:** https://BlackCapone585.github.io/spendly/download — сайт для скачивания
> Включи Pages: **Settings → Pages → Branch: gh-pages / (root) → Save** (см. `DEPLOY.md`). Сборка уже в `gh-pages`, деплой займет 1-2 мин.

**Локально:** `npm run dev` → http://localhost:5173
- `/` — **Ознакомительный сайт** (лендинг: геро-блок, 100+ функций, калькулятор ипотеки, тарифы, FAQ)
- `/app` — **Сайт для счета** (полноценный кабинет: баланс, транзакции, счета, бюджет, кредиты/ипотека, цели, аналитика, подписки, долги, календарь)
- `/download` — **Сайт для скачивания** (PWA, iOS/Android, Windows/macOS/Linux, Telegram бот, расширения)

**📦 Система в GitHub:**
- `main` — исходники (PR #1 merged)
- `arena/019fe781-spendly` — ветка разработки
- `gh-pages` — собранные сайты (`GITHUB_ACTIONS=true npm run build` → `dist`)
- `v3.0.0` — релиз https://github.com/BlackCapone585/spendly/releases/tag/v3.0.0

## ✨ 105 функций (реализовано в UI)

Учет доходов/расходов, категории/тэги, кошельки/карты/вклады, кредиты (аннуитет/дифференцированный), ипотека с графиком и досрочкой, рефинансирование, бюджет месяц/год, лимиты, цели/копилки, импорт/экспорт CSV/XLS/PDF, OCR чеков (заглушка), регулярные платежи, подписки, календарь, графики, тепловая карта, аналитика, кэшбэк, долги, мультивалютность, курсы ЦБ, инвестиции (акции/облигации/крипта), дивиденды, налоговый вычет, авто-категоризация, правила, поиск, шаблоны, split, переводы, семейный доступ, роли, уведомления, темная тема, PWA/оффлайн, биометрия/2FA, резерв/синхронизация, виджеты, голосовой ввод, Telegram, интеграция банков (заглушка), СБП/QR, AI-рекомендации, прогноз баланса, скор финздоровья и т.д. — смотри полный список на лендинге с поиском.

## 🔐 Регистрация и вход

Локальная демо-авторизация (localStorage): 
- `spendly_users` — список пользователей
- `spendly_user` — текущая сессия
- Вход/выход, защита кабинета `/app`, приветствие по имени.

## 🧮 Калькулятор ипотеки/кредита

Точный аннуитет: `P = S * r(1+r)^n / ((1+r)^n -1)`, график платежей, проценты/тело, остаток, досрочка, экономия, экспорт. Сохранение как кредит.

## 🛠 Стек

React 19 + Vite 8 + React Router 7 + Tailwind 4 + Recharts + Lucide

## 🚀 Запуск

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production
npm run preview
```

## 📁 Структура

```
src/
  pages/Landing.jsx      # ознакомительный сайт
  pages/Download.jsx     # сайт для скачивания
  pages/AppDashboard.jsx # сайт для счета (кабинет)
  context/AuthContext.jsx
  context/DataContext.jsx
  utils/calc.js
```

## 🔗 Навигация между сайтами

В шапке: **Обзор** (/) → **Приложение** (/app) → **Скачать** (/download). В кабинете — быстрый возврат на лендинг/скачивание. Футер лендинга явно перечисляет 3 сайта.

Сделано для демо — все данные локально, без бэкенда. Легко подключить API/БД.

© 2026 Spendly
