# Мои задачи (Smart Organizer)

Офлайн Android-органайзер формата local-first для ведения календаря с быстрой «кистью» категорий, локальными push-напоминаниями, заметками и drag-and-drop чек-листами.  
Все пользовательские данные хранятся локально на устройстве без регистрации и внешних серверов, с возможностью экспорта и импорта резервной копии в JSON.

## Production / Релиз

Приложение опубликовано и доступно в магазине приложений **RuStore**:  
🔗 [Скачать в RuStore](https://www.rustore.ru/catalog/app/ru.smartorganizer.app)

## Стек технологий

* **Frontend:** React 19 (JavaScript / JSX), React Router v7 (`HashRouter`)
* **Сборка и стили:** Vite 8, Tailwind CSS v4
* **UI и интерактив:** Lucide React, `@dnd-kit/core` + `@dnd-kit/sortable` (перетаскивание пунктов на touch-экранах)
* **Мобильная платформа:** Capacitor 8 (`@capacitor/android`)
* **Нативные модули:** `@capacitor/local-notifications`, `@capacitor/filesystem`, `@capacitor/share`
* **Хранилище:** LocalStorage (локальный CRUD-слой с каскадным удалением и JSON-бэкапами)

## Требования для сборки

* Node.js 20+ и npm
* JDK 17 / 21 и Android SDK (для сборки APK/AAB через Android Studio или Gradle)

## Установка и сборка

### 1. Локальный запуск (Web)

```bash
npm install
npm run dev
```

### 2. Сборка веб-бандла и синхронизация с Android

```bash
npm run build
npx cap sync android
```

### 3. Сборка Android APK / AAB

Откройте нативный проект в Android Studio для генерации подписанного релизного пакета (`Build -> Generate Signed Bundle / APK`):

```bash
npx cap open android
```

Либо соберите debug-версию через Gradle из директории `android/`:

```bash
cd android
./gradlew assembleDebug
```