/**
 * Задание: Мокаем ответ API и проверяем изменения на UI
 *
 * Цель — подменить данные от API (мок) и убедиться, что они отображаются в интерфейсе.
 * 
 * 1) Импортируй модули:
 *    - test, expect из '@playwright/test'
 *    - request, если понадобится API client
 *    - tags из локального JSON: '../test-date/tags.json'
 * 
 * 2) Открой describe-блок или test:
 *    - Назови его: 'mocking api - create MOCK article'
 * 
 * 3) Используй `test.beforeEach()`:
 *    - Перехвати запрос к `**api/tags`, замени ответ на содержимое `tags.json`
 *    - Перейди по адресу: https://conduit.bondaracademy.com/
 *    - Кликни по "Sign in"
 *    - Введи email: mas@mas.com
 *    - Введи password: 7maza7697
 *    - Кликни по кнопке входа
 *
 * 4) Внутри теста снова перехвати API:
 *    - Отлови `**api/articles*`
 *    - Получи оригинальный ответ через `route.fetch()`
 *    - Распарсь JSON через `await response.json()`
 *    - Замени заголовок статьи `article[0].title` на `'This is a MOCK test title'`
 *    - Замени описание `article[0].description` на `'This is a MOCK description'`
 *    - Отдай замоканный ответ через `route.fulfill()`
 * 
 * 5) Кликни по пункту "Global Feed"
 * 
 * 6) Проверь, что отображаются подменённые данные:
 *    - Навбар содержит текст `conduit`
 *    - В блоке тегов есть текст `Silent Hill`
 *    - В заголовке статьи есть `'This is a MOCK test title'`
 *    - В описании статьи есть `'This is a MOCK description'`
 *
 */

import { test, expect, request } from '@playwright/test'
import tags from '../test-date/tags.json'

test.beforeEach(async ({page}) => {
	await page.route('**/api/tags', async route => {
		await route.fulfill({
			body: JSON.stringify(tags)
		})
	})
	await page.goto('https://conduit.bondaracademy.com/')
	await page.getByText('Sign in').click()
	await page.getByRole('textbox', {name: 'Email'}).fill('mas@mas.com')
	await page.getByRole('textbox', {name: 'Password'}).fill('7maza7697')
	await page.getByRole('button', {name: 'Sign in'}).click()
})

test('mocking api - create MOCK article', async ({page}) => {
	await page.route('**/api/articles*', async route => {
		const response = await route.fetch()
		const responseBody = await response.json()
		responseBody.articles[0].title = 'This is a MOCK test title'
		responseBody.articles[0].description = 'This is a MOCK description'

		await route.fulfill({
			body: JSON.stringify(responseBody)
		})
	})
	await page.getByText('Global Feed').click()

	await expect(page.locator('.navbar-brand')).toHaveText('conduit')
	await expect(page.locator('.col-md-3 .tag-list')).toContainText('Silent Hill')
	await expect(page.locator('app-article-list h1').first()).toHaveText('This is a MOCK test title')
	await expect(page.locator('app-article-list p').first()).toHaveText('This is a MOCK description')
})

