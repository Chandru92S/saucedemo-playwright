import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

    backpack = this.page.locator('[data-test="item-4-title-link"]');
    bikeLight = this.page.locator('[data-test="item-0-title-link"]');

    checkoutButton = this.page.locator('[data-test="checkout"]');
    continueShoppingButton = this.page.locator('[data-test="continue-shopping"]');

    async verifyBackpackInCart() {

        await expect(this.backpack).toBeVisible();
    }

    async verifyBikeLightInCart() {

        await expect(this.bikeLight).toBeVisible();
    }

    async verifyNumberOfItems(count: number) {

        const items = this.page.locator('.cart_item');

        await expect(items).toHaveCount(count);
    }

    async clickCheckout() {

        await this.checkoutButton.click();
    }
}