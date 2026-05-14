# Города и Реки — Сайт Ольги Монаенковой

**Премиум туристический портал с AI, мультиязычностью и визуальным конструктором**

> ⚠️ **ВАЖНО**: Это промежуточная версия проекта, переданная для доработки. 
> Сайт не заполнен контентом — Ольга добавит всё сама через админ-панель.

## Стек технологий

- **Next.js 15** (App Router, SSR)
- **TypeScript** — типобезопасность
- **Tailwind CSS** — стилизация
- **Prisma + PostgreSQL** — БД (Supabase)
- **Framer Motion** — анимации
- **i18next** — мультиязычность (RU/EN/ZH/DE)
- **Zod** — валидация
- **OpenAI / Vercel AI SDK** — AI-функции
- **shadcn/ui + Lucide** — UI-компоненты

## Структура проекта

```
olga-travel/
├── prisma/
│   └── schema.prisma          # Полная схема БД (21 модель)
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── layout.tsx         # Корневой лейаут с шрифтами
│   │   ├── page.tsx           # Главная страница (структура)
│   │   ├── [lang]/            # Мультиязычные страницы
│   │   │   ├── tours/page.tsx
│   │   │   ├── blog/page.tsx
│   │   │   ├── about/page.tsx
│   │   │   └── contacts/page.tsx
│   │   ├── api/               # REST API
│   │   │   ├── tours/route.ts
│   │   │   └── articles/route.ts
│   │   └── admin/             # Админ-панель
│   │       ├── layout.tsx
│   │       ├── page.tsx       # Дашборд
│   │       ├── login/page.tsx
│   │       ├── tours/page.tsx
│   │       ├── articles/page.tsx
│   │       ├── pages/page.tsx
│   │       ├── templates/page.tsx
│   │       ├── blocks/page.tsx
│   │       ├── media/page.tsx
│   │       ├── bookings/page.tsx
│   │       └── settings/page.tsx
│   ├── components/
│   │   ├── layout/            # Header, Footer
│   │   ├── home/              # HeroSection
│   │   ├── shared/            # Button, Card
│   │   ├── admin/             # AdminShell, DashboardWidgets, ToursList, BookingsTable
│   │   └── ai/                # ChatBot
│   ├── lib/
│   │   ├── db/prisma.ts       # Singleton Prisma client
│   │   ├── utils/cn.ts        # clsx + tailwind-merge
│   │   ├── templates/registry.ts   # 21 шаблон оформления
│   │   ├── blocks/registry.ts      # 27 типов блоков для конструктора
│   │   ├── validators/schemas/     # Zod схемы
│   │   ├── i18n/config.ts          # Конфиг мультиязычности
│   │   ├── ai/client.ts            # AI клиент (OpenAI)
│   │   ├── seo/metadata.ts         # Генератор SEO
│   │   └── auth/server.ts          # Сессии и JWT
│   ├── services/index.ts      # Все сервисы (CRUD)
│   ├── types/index.ts         # Все TypeScript типы
│   ├── config/app.config.ts   # Конфиг приложения
│   └── styles/globals.css     # Глобальные стили + CSS-переменные
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── .env.example
```

## Что уже реализовано

### Фронтенд
- [x] Корневой лейаут с шрифтами (Playfair Display, Inter, Cormorant Garamond)
- [x] Главная страница со структурой секций (Hero, направления, горящие туры, обо мне, статьи, отзывы, контакты)
- [x] Страницы: Туры, Блог, Обо мне, Контакты
- [x] Header (стеклянный эффект, мультиязычность, поиск, мобильное меню)
- [x] Footer (навигация, соцсети, подписка)
- [x] AI ChatBot (плавающая кнопка, FAQ, стриминг-заглушка)
- [x] Адаптивность (mobile-first)
- [x] Премиальные анимации (Framer Motion)

### Админ-панель
- [x] Лейаут с сайдбаром
- [x] Дашборд со статистикой
- [x] Страницы: Туры, Статьи, Страницы, Шаблоны, Блоки, Медиа, Заявки, Настройки
- [x] Система шаблонов (21 готовый шаблон: 6 страниц, 5 статей, 5 карточек туров, 5 hero)
- [x] Система блоков (27 типов для drag-and-drop конструктора)
- [x] Заглушки форм и UI

### Бэкенд
- [x] Полная схема Prisma (21 модель: User, Tour, Article, Page, Template, Booking, Review, SiteSettings и др.)
- [x] API routes для туров и статей (GET/POST с пагинацией и фильтрами)
- [x] Сервисный слой (CRUD для всех сущностей)
- [x] Zod валидация
- [x] AI клиент (чат, SEO-генерация, перевод, описания туров)
- [x] SEO helper (meta, OpenGraph, Schema.org, hreflang)
- [x] Auth (JWT сессии, 2FA заглушка)

## Что нужно доделать (приоритеты)

### Критично
1. **Аутентификация** — доделать API `/api/auth/login`, middleware защиты роутов
2. **Seed данных** — создать `prisma/seed/seed.ts` для дефолтных шаблонов, настроек, админ-пользователя
3. **WYSIWYG редактор** — интегрировать TipTap для статей и страниц
4. **Drag-and-drop конструктор** — реализовать `/admin/pages/[id]/builder` с @dnd-kit
5. **Загрузка медиа** — интеграция Supabase Storage / Cloudinary
6. **Формы** — подключить React Hook Form + Zod, отправка заявок в БД

### Важно
7. **Страница отдельного тура** — `/tours/[slug]` с программой, галереей, бронированием
8. **Страница отдельной статьи** — `/blog/[slug]` с рендером TipTap JSON
9. **Фильтры туров** — интерактивные фильтры на клиенте
10. **Карусели** — интеграция Swiper для отзывов и горящих туров
11. **Email уведомления** — Resend для заявок
12. **Telegram бот** — уведомления о новых заявках

### Оптимизация
13. **sitemap.xml + robots.txt** — динамическая генерация
14. **Google Analytics / Yandex.Metrika** — внедрить через next/script
15. **PWA** — манифест, service worker
16. **A/B тестирование** — middleware для разделения трафика

## Запуск проекта

```bash
# 1. Установка зависимостей
npm install

# 2. Настройка переменных окружения
cp .env.example .env.local
# Заполнить DATABASE_URL, SUPABASE_URL, OPENAI_API_KEY и др.

# 3. Генерация Prisma клиента
npm run db:generate

# 4. Миграции БД
npm run db:migrate

# 5. Сидирование (когда будет готово)
# npm run db:seed

# 6. Запуск dev-сервера
npm run dev
```

## Правила для следующего чата

1. **Контент не добавлять** — Ольга заполнит всё через админку
2. **Фото Ольги не использовать** — использовать только плейсхолдеры
3. **Сохранить премиальный стиль** — цвета, шрифты, анимации
4. **Писать код полностью** — не оставлять заглушки без реализации
5. **Следовать структуре** — использовать существующие папки и паттерны
6. **Типизация** — всё через TypeScript, типы в `@/types/index.ts`
7. **Стили** — Tailwind + CSS-переменные в `globals.css`

## Контакты

Проект: Ольга Монаенкова — «Города и Реки»
Дата: Май 2026
