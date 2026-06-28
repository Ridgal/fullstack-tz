# Внутренние заявки

Веб-приложение для учёта внутренних заявок: создание, просмотр, фильтрация, смена статуса и удаление (для администратора).

## Стек

| Часть | Технологии |
|-------|------------|
| Backend | Python, FastAPI, SQLAlchemy, SQLite, JWT |
| Frontend | React, TypeScript, Vite, Redux Toolkit, Ant Design, Axios |

## Возможности

- Создание заявок с заголовком, описанием и приоритетом
- Список заявок с фильтрами по статусу и приоритету, поиском и сортировкой
- Пагинация (3 заявки на страницу)
- Смена статуса заявки (`new` → `in_progress` → `done`)
- Вход администратора для удаления заявок
- Заявки в статусе `done` нельзя редактировать или удалять
- Даты хранятся в UTC и отображаются в локальном часовом поясе

## Структура проекта

```
fullstack-test/
├── backend/
│   ├── app/
│   │   ├── api/v1/       # REST-эндпоинты
│   │   ├── core/         # конфигурация, JWT
│   │   ├── db/           # подключение к БД
│   │   ├── models/       # SQLAlchemy-модели
│   │   ├── schemas/      # Pydantic-схемы
│   │   ├── services/     # бизнес-логика
│   │   └── main.py
│   └── requirements.txt
└── frontend/
    └── src/
        ├── app/          # корневой компонент, стили
        ├── entities/     # сущности (request, session)
        ├── features/     # формы и действия
        ├── pages/        # страницы
        ├── shared/       # API-клиент, утилиты
        ├── store/        # Redux store
        └── widgets/      # таблица заявок
```

## Требования

- **Python** 3.11+
- **Node.js** 20+
- **npm**

## Быстрый старт

Для работы приложения нужно запустить **backend** и **frontend** в двух отдельных терминалах.

### 1. Backend

```bash
cd backend

# Создать и активировать виртуальное окружение (рекомендуется)
python -m venv .venv

# Windows (PowerShell)
.venv\Scripts\Activate.ps1

# macOS / Linux
source .venv/bin/activate

# Установить зависимости
pip install -r requirements.txt

# Запустить API-сервер
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Альтернатива — запуск из корня репозитория:

```bash
python -m uvicorn app.main:app --reload --app-dir backend --host 127.0.0.1 --port 8000
```

После запуска:

- API: http://127.0.0.1:8000
- Swagger UI: http://127.0.0.1:8000/docs

При первом старте SQLite-база `backend/database.db` создаётся автоматически.

### 2. Frontend

```bash
cd frontend

# Установить зависимости
npm install

# Запустить dev-сервер
npm run dev
```

Приложение откроется по адресу: http://localhost:5173

Vite проксирует запросы `/api/*` на backend (`http://127.0.0.1:8000`), поэтому отдельная настройка CORS на frontend не нужна.

## Полезные команды

### Backend

| Команда | Описание |
|---------|----------|
| `python -m uvicorn app.main:app --reload` | Запуск с hot-reload |
| `python -m compileall app` | Проверка синтаксиса Python-модулей |

### Frontend

| Команда | Описание |
|---------|----------|
| `npm run dev` | Dev-сервер (Vite) |
| `npm run build` | Production-сборка |
| `npm run preview` | Просмотр production-сборки |
| `npm run lint` | ESLint |

## Переменные окружения (backend)

| Переменная | По умолчанию | Описание |
|------------|--------------|----------|
| `DATABASE_URL` | `sqlite:///./database.db` | URL базы данных |
| `ADMIN_USERNAME` | `admin` | Логин администратора |
| `ADMIN_PASSWORD` | `admin` | Пароль администратора |
| `SECRET_KEY` | `dev-secret-key` | Секрет для JWT |
| `JWT_ALGORITHM` | `HS256` | Алгоритм JWT |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `60` | Время жизни токена (мин) |
| `BACKEND_CORS_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Разрешённые CORS-источники |
| `APP_TITLE` | `Internal Requests API` | Заголовок в Swagger |

## Переменные окружения (frontend)

| Переменная | По умолчанию | Описание |
|------------|--------------|----------|
| `VITE_API_URL` | `/api` | Базовый URL API (через Vite proxy в dev) |

## Авторизация

- Логин: `admin`
- Пароль: `admin`

Вход доступен в интерфейсе приложения. После авторизации администратор может удалять заявки. Удаление через API требует заголовок `Authorization: Bearer <token>`.

## API (кратко)

| Метод | Путь | Описание |
|-------|------|----------|
| `POST` | `/auth/login` | Получить JWT-токен |
| `GET` | `/requests` | Список заявок (фильтры, поиск, сортировка, пагинация) |
| `POST` | `/requests` | Создать заявку |
| `GET` | `/requests/{id}` | Получить заявку |
| `PATCH` | `/requests/{id}` | Обновить заявку |
| `DELETE` | `/requests/{id}` | Удалить заявку (только admin) |

Параметры списка: `status`, `priority`, `q`, `sort_by`, `sort_order`, `page`, `page_size`.

Подробная документация — в Swagger: http://127.0.0.1:8000/docs
