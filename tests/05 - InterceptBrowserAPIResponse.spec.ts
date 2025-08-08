import { test, expect, request } from '@playwright/test'
import tags from '../test-date/tags.json'

test.beforeEach(async ({ page }) => {
	await page.route('*/**/api/tags', async route => {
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

test('create article', async ({page, request}) => {
	await page.getByText('New Article ').click()
	await page.getByRole('textbox', {name: 'Article Title'}).fill('Playwright is awesome')
	await page.getByRole('textbox', {name: 'What\'s this article about?'}).fill('About the Playwright')
	await page.getByRole('textbox', {name: 'Write your article (in markdown)'}).fill('We like to use playwright for automation')
	await page.getByRole('button', {name: ' Publish Article'}).click()

	const articleResponse = await page.waitForResponse('https://conduit-api.bondaracademy.com/api/articles/')
	const articleResponseBody = await articleResponse.json()
	const slugId = articleResponseBody.article.slug

	await expect(page.locator('.article-page h1')).toHaveText('Playwright is awesome')
	await page.getByText('Home').click()
	await page.getByText('Global Feed').click()
	await expect(page.locator('app-article-list h1').first()).toContainText('Playwright is awesome')

	const response = await request.post('https://conduit-api.bondaracademy.com/api/users/login', {
		data: {
			"user":{"email":"mas@mas.com","password":"7maza7697"}
		}
	})
	const responseBody = await response.json()
	const accessToken = responseBody.user.token

	const deleteArticleResponse = await request.delete(`https://conduit-api.bondaracademy.com/api/articles/${slugId}`, {
		headers: {
			Authorization: `Token ${accessToken}`
		}
	})
	expect(deleteArticleResponse.status()).toEqual(204)
})