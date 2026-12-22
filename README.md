# Чат (Slack)

[![hexlet-check](https://github.com/Khasashin/react-urfu-project-12/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/Khasashin/react-urfu-project-12/actions)

Напишите real-time приложение на React, используя AJAX, REST, websockets, React (с хуками) + Zustand + TanStack Query + @mantine/form

Учебный проект Хекслета: https://ru.hexlet.io/
Как это должно работать: https://files.hexlet.app/a/ose685
Демо: https://react-urfu-project-12-7mvu.onrender.com

## Стек

- React, Vite, React Router
- Mantine, @mantine/form, @mantine/notifications
- Zustand, TanStack Query, i18next, leo-profanity, Sentry
- Socket.IO, @hexlet/chat-server
- oxlint / oxfmt, Vitest

## Установка

```bash
git clone https://github.com/Khasashin/react-urfu-project-12.git
cd react-urfu-project-12
npm ci
```

Для отправки ошибок в Sentry задайте переменную окружения `VITE_SENTRY_DSN` (см. `.env.example`) при сборке.

## Использование

```bash
make build
make start
```

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
