import { Page, expect } from '@playwright/test';

export class BasePage {

    constructor(protected page: Page) {
    }

    async open(url: string) {
        await this.page.goto(url);
    }

    async verifyTitle(title: string) {
        await expect(this.page).toHaveTitle(title);
    }

    async takeScreenshot(name: string) {
        await this.page.screenshot({
            path: `screenshots/${name}.png`,
            fullPage: true
        });
    }
}