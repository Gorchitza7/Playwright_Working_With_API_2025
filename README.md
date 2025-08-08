## Подготовка и старт проекта для автотестов на Playwright (API)

### Шаги перед запуском:

### Шаг 1 - Иницализация проекта с нуля

```bash
npm init playwright@latest 
```

Эта команда запускает **официальный установщик Playwright**, который создаёт локальную структуру проекта, добавляет зависимости и конфигурационные файлы для начала автоматизированного тестирования.

---

### ⚙️ В процессе установки выберите следующие параметры:

- **Do you want to use TypeScript or JavaScript?** → `TypeScript`  
  *(Выбор языка программирования)*

- **Where to put your end-to-end tests?** → `tests`  
  *(Папка, где будут храниться тесты)*

- **Add a GitHub Actions workflow? (y/N)** → `false`  
  *(Можно добавить позже вручную)*

- **Install Playwright browsers? (Y/n)** → `true`  
  *(Сразу устанавливаем все необходимые браузеры: Chromium, Firefox, WebKit)*

---

# 📘 Пояснение к мокам API в Playwright (mocking API)

## 🔄 Что делает `page.route(...)`?

`page.route()` — это способ **перехватить HTTP-запрос**, который делает браузер, и либо:

- отдать свой "мок" ответ: `route.fulfill()`
- изменить оригинальный запрос: `route.continue()`
- отменить запрос: `route.abort()`

---

## 🎯 Пример: перехват запроса к `/api/tags`

```ts
await page.route('*/**/api/tags', async route => {
  await route.fulfill({
    body: JSON.stringify(tags)
  })
})
