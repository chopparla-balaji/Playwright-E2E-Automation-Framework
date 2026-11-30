import { test, expect } from "../fixtures/page-fixtures"
import { baseUrl, userName, password } from "../config/config"
import { loginPageTitle } from "../config/constants"

test('should login successfully with valid credentials', async ({ page, loginPageLocators }) => {
  await page.goto(baseUrl)
  await expect(page).toHaveTitle(loginPageTitle)

  await loginPageLocators.userName.fill(userName)
  await loginPageLocators.password.fill(password)
  await loginPageLocators.loginButton.click()
})
