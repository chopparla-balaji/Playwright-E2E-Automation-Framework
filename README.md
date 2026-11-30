# LMS Playwright Automation

![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=flat&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088F0?style=flat&logo=github-actions&logoColor=white)

E2E test automation framework for LMS using Playwright & JavaScript with POM pattern.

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
    └── example.spec.js     # Tests
```

## Page Object

```javascript
// src/pages/login-page.js
export default function loginPage(page) {
    return {
        userName: page.getByRole("textbox", { name: 'user-name' }),
        password: page.getByRole("textbox", { name: 'password' }),
        loginButton: page.getByRole("textbox", { name: 'login-button' })
    }
}
```

## Custom Fixtures

```javascript
// src/fixtures/page-fixtures.js
import { test as base } from "@playwright/test"
import loginPage from "../pages/login-page"

export const test = base.extend({
  loginPageLocators: async ({ page }, use) => {
    await use(loginPage(page))
  },
})

export { expect } from "@playwright/test"
```

## Test Example

```javascript
// src/tests/example.spec.js
import { test, expect } from "../fixtures/page-fixtures"
import { baseUrl, userName, password } from "../config/config"
import { loginPageTitle } from "../config/constants"

test('should login successfully', async ({ page, loginPageLocators }) => {
  await page.goto(baseUrl)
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

- **timeout:** 30s | **actionTimeout:** 10s | **navigationTimeout:** 15s
- **browsers:** Chromium, Firefox, WebKit
- **reporter:** HTML
