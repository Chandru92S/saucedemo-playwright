# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> SauceDemo Login Suite >> @smoke Valid Login
- Location: tests\login.spec.ts:46:9

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Test source

```ts
  1  | 
  2  | import { expect } from '@playwright/test';
  3  | import { BasePage } from './BasePage';
  4  | 
  5  | export class LoginPage extends BasePage {
  6  | 
  7  |     username = this.page.locator('[data-test="username"]');
  8  |     password = this.page.locator('[data-test="password"]');
  9  |     loginButton = this.page.locator('[data-test="login-button"]');
  10 |     errorMessage = this.page.locator('[data-test="error"]');
  11 | 
  12 |     async login(username: string, password: string) {
  13 | 
  14 |         await this.username.fill(username);
> 15 |         await this.password.fill(password);
     |                             ^ Error: locator.fill: value: expected string, got undefined
  16 | 
  17 |         await this.loginButton.click();
  18 |     }
  19 | 
  20 |     async verifyLoginPage() {
  21 | 
  22 |         await expect(this.username).toBeVisible();
  23 |         await expect(this.password).toBeVisible();
  24 |         await expect(this.loginButton).toBeVisible();
  25 |     }
  26 | 
  27 |     async verifyLoginError() {
  28 | 
  29 |         await expect(this.errorMessage).toBeVisible();
  30 |     }
  31 | }
  32 | 
  33 | 
```