
import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

    username = this.page.locator('[data-test="username"]');
    password = this.page.locator('[data-test="password"]');
    loginButton = this.page.locator('[data-test="login-button"]');
    errorMessage = this.page.locator('[data-test="error"]');

    async login(username: string, password: string) {

        await this.username.fill(username);
        await this.password.fill(password);

        await this.loginButton.click();
    }

    async verifyLoginPage() {

        await expect(this.username).toBeVisible();
        await expect(this.password).toBeVisible();
        await expect(this.loginButton).toBeVisible();
    }

    async verifyLoginError() {

        await expect(this.errorMessage).toBeVisible();
    }
     async verifyLoginError2() {

        await expect(this.errorMessage).toBeVisible();
        
    }
}

