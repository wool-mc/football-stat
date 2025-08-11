Football Stat
Football Stat — это современное React-приложение на TypeScript с использованием Vite, предназначенное для просмотра футбольных матчей и соревнований с возможностью фильтрации по датам.

Основные возможности
Просмотр списка футбольных лиг и команд

Отображение матчей с результатами и датами

Фильтрация матчей по выбранному диапазону дат с помощью календаря

Использование React Router для навигации по страницам

Интеграция с API для получения данных о матчах и лигах

Код с строгой типизацией на TypeScript

Настроенный ESLint и Prettier для качественного и единого стиля кода

Технологии
React 18

TypeScript

Vite

React Router v6

ESLint + Prettier

Axios (для API-запросов)

Запуск проекта
bash
Копировать
Редактировать
npm install
npm run dev
Откройте в браузере http://localhost:5173

Структура
src/components — UI-компоненты, включая MatchList, Calendar, MatchListItem и др.

src/hooks — пользовательские хуки, например useMatches, useCalendar

src/services — API вызовы

src/utils — утилиты (например, formatDate, обработка ошибок)

src/types — TypeScript типы и интерфейсы