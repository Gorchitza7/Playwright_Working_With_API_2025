// const authFile = '.auth/user.json'

// setup('authentication', async ({request}) => {
//  await page.goto('https://conduit.bondaracademy.com/')
//  await page.getByText('Sign in').click()
//  await page.getByRole('textbox', {name: 'Email'}).fill('mas@mas.com')
//  await page.getByRole('textbox', {name: 'Password'}).fill('7maza7697')
//  await page.getByRole('button', {name: 'Sign in'}).click()

//  await page.waitForResponse('https://conduit-api.bondaracademy.com/api/tags')

//  // Информация, связанная с аутентифицированным состоянием, сохраняется в JSON-файле, который является пользовательским точечным JSON-файлом 
//  await page.context().storageState({path: authFile})
// })