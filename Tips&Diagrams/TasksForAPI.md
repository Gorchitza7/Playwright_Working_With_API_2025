# Задание 1: Мокаем ответ API и проверяем изменения на UI

**Цель** — подменить данные от API (мок) и убедиться, что они отображаются в интерфейсе.

1. **Импортируй модули**:
   - `test`, `expect` из `@playwright/test`
   - `request`, если понадобится API client
   - `tags` из локального JSON: `../test-date/tags.json`

2. **Открой describe-блок или test**:
   - Назови его: `mocking api - create MOCK article`

3. **Используй `test.beforeEach()`**:
   - Перехвати запрос к `**/api/tags`, замени ответ на содержимое `tags.json`
   - Перейди по адресу: `https://conduit.bondaracademy.com/`
   - Кликни по **Sign in**
   - Введи email: `mas@mas.com`
   - Введи password: `7maza7697`
   - Кликни по кнопке входа

4. **Внутри теста снова перехвати API**:
   - Отлови `**/api/articles*`
   - Получи оригинальный ответ через `route.fetch()`
   - Распарсь JSON через `await response.json()`
   - Замени:
     - `article[0].title` → `This is a MOCK test title`
     - `article[0].description` → `This is a MOCK description`
   - Отдай замоканный ответ через `route.fulfill()`

5. **Кликни по пункту "Global Feed"**

6. **Проверь, что отображаются подменённые данные**:
   - Навбар содержит текст `conduit`
   - В блоке тегов есть текст `Silent Hill`
   - Заголовок статьи содержит `This is a MOCK test title`
   - Описание статьи содержит `This is a MOCK description`

✅ **Готово!** Убедись, что тест проходит без ошибок.


---

# Задание 2: Создание и удаление статьи через API и проверка в UI

**Цель** — создать статью напрямую через API, проверить её появление в UI, удалить через UI, и убедиться, что она исчезла.

1. **Авторизация по API**:
   - POST → `https://conduit-api.bondaracademy.com/api/users/login`
   - Тело запроса:
     ```json
     {
       "user": {
         "email": "mas@mas.com",
         "password": "7maza7697"
       }
     }
     ```
   - Сохрани токен: `responseBody.user.token`

2. **Создание статьи через API**:
   - POST → `https://conduit-api.bondaracademy.com/api/articles/`
   - Заголовки: `Authorization: Token <твой токен>`
   - Тело запроса:
     ```json
     {
       "article": {
         "title": "This is a test title",
         "description": "This is a test description",
         "body": "This is a test body",
         "tagList": []
       }
     }
     ```
   - Убедись, что код ответа = **201**

3. **Проверка в UI**:
   - Кликни по **Global Feed**
   - Кликни по статье `This is a test title`

4. **Удаление статьи через UI**:
   - Нажми **Delete Article**
   - Вернись в **Global Feed**

5. **Убедись, что статьи нет**:
   - Статья `This is a test title` отсутствует в списке

✅ **Готово!** Тест проверяет интеграцию UI и API.


---

# Задание 3: Создание статьи через UI, перехват API-ответа и удаление статьи через API

## Часть 1 — Базовый тест (создание через UI)
1. Открой главную страницу приложения.
2. Перейди на **New Article**.
3. Заполни форму:
   - Заголовок: `Playwright is awesome`
   - Подзаголовок: `About the Playwright`
   - Текст: `We like to use playwright for automation`
4. Нажми **Publish Article**.
5. Проверь, что `.article-page h1` содержит `Playwright is awesome`.
6. Перейди в **Home → Global Feed**.
7. Проверь, что в списке статей есть `Playwright is awesome`.

## Часть 2 — Улучшенный тест (перехват API и удаление)
1. Оставь код создания статьи, но закомментируй UI-проверки.
2. После клика по **Publish Article**:
   - Жди ответ API:  
     ```js
     const response = await page.waitForResponse('https://conduit-api.bondaracademy.com/api/articles/');
     ```
   - Преобразуй ответ в JSON
   - Получи `slug`: `articleResponseBody.article.slug`
3. Авторизуйся по API (как в задании 2).
4. Удали статью через API:
   - DELETE → `https://conduit-api.bondaracademy.com/api/articles/${slug}`
   - Заголовки: `Authorization: Token <твой токен>`
   - Код ответа = **204**

---

