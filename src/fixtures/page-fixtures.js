import { test as base } from "@playwright/test"
import loginPage from "../pages/login-page"

export const test = base.extend({
  loginPageLocators: async ({ page }, use) => {
    const locators = loginPage(page)
    await use(locators)
  },
})

export { expect } from "@playwright/test"
