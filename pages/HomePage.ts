import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

    backpack = this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    bikeLight = this.page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');

    backpackTitle = this.page.locator('[data-test="item-4-title-link"]');
    bikeLightTitle = this.page.locator('[data-test="item-0-title-link"]');

    backpackPrice = this.page.getByText('$29.99');
    bikeLightPrice = this.page.getByText('$9.99');

    cart = this.page.locator('[data-test="shopping-cart-link"]');
    cartBadge = this.page.locator('[data-test="shopping-cart-badge"]');

    async verifyBackpack() {

        await expect(this.backpackTitle).toBeVisible();
        await expect(this.backpackPrice).toBeVisible();
    }

    async verifyBikeLight() {

        await expect(this.bikeLightTitle).toBeVisible();
        await expect(this.bikeLightPrice).toBeVisible();
    }

    async addBackpack() {

        await this.backpack.click();
    }

    async addBikeLight() {

        await this.bikeLight.click();
    }

    async verifyCartCount(count: string) {

        await expect(this.cartBadge).toHaveText(count);
    }

    async openCart() {

        await this.cart.click();
    }
    async openCart2() {

        await this.cart.click();
    }
}
