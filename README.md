# Playwright-E2E-Automation-Framework

![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=flat&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)

End-to-end test automation framework using Playwright & JavaScript | Page Object Model | Cross-browser

Tests the [SauceDemo](https://www.saucedemo.com/) e-commerce demo application.

## Setup

```bash
npm install
cp .env.example .env  # Edit with your credentials
```

## Run Tests

```bash
npm test              # All tests
npm run test:headed   # Visible browser
npm run test:debug    # Debug mode
```

## Project Structure

```
src/
├── config/
│   ├── config.js           # Environment variables
│   └── constants.js        # Constants
├── pages/
│   └── login-page.js       # Page Object
├── fixtures/
│   └── page-fixtures.js    # Custom fixtures
└── tests/
    └── login.spec.js     # Tests
```

## Page Object

```javascript
// src/pages/login-page.js
export default function loginPage(page) {
    const userName = page.getByPlaceholder('Username')
    const password = page.getByPlaceholder("Password")
    const loginButton = page.getByTestId('login-button')
    return { userName, password, loginButton }
}
```

## Custom Fixtures

```javascript
// src/fixtures/page-fixtures.js
import { test as base } from "@playwright/test"
import loginPage from "../pages/login-page"

export const test = base.extend({
  loginPageLocators: async ({ page }, use) => {
    const locators = loginPage(page)
    await use(locators)
  },
})

export { expect } from "@playwright/test"
```

## Test Example

```javascript
// src/tests/login.spec.js
import { test, expect } from "../fixtures/page-fixtures"
import { userName, password } from "../config/config"
import { loginPageTitle } from "../config/constants"

test('should login successfully with valid credentials', async ({ page, loginPageLocators }) => {
  await page.goto('')
  await expect(page).toHaveTitle(loginPageTitle)

  await loginPageLocators.userName.fill(userName)
  await loginPageLocators.password.fill(password)
  await loginPageLocators.loginButton.click()
})
```

## Naming

- **Files:** kebab-case (`login-page.js`)
- **Code:** camelCase (`loginPage()`, `baseUrl`)

## Config

- **timeout:** 50s | **actionTimeout:** 10s | **navigationTimeout:** 15s
- **browsers:** Chromium, Firefox, WebKit
- **reporter:** HTML

## CI/CD

This framework is configured for Jenkins pipeline execution. See the deployment configuration:

**[Playwright-E2E-Automation-deployment](https://github.com/chopparla-balaji/Playwright-E2E-Automation-deployment)**
