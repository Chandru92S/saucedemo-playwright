
import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {

    firstName = this.page.locator('[data-test="firstName"]');
    lastName = this.page.locator('[data-test="lastName"]');
    postalCode = this.page.locator('[data-test="postalCode"]');

    continueButton = this.page.locator('[data-test="continue"]');
    finishButton = this.page.locator('[data-test="finish"]');

    pageTitle = this.page.locator('[data-test="title"]');
    completeMessage = this.page.locator('[data-test="complete-header"]');

    async enterCustomerDetails(
        firstName: string,
        lastName: string,
        postalCode: string
    ) {

        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
    }

    async clickContinue() {

        await this.continueButton.click();
    }

    async clickFinish() {

        await this.finishButton.click();
    }

    async verifyCheckoutPage() {

        await expect(this.pageTitle).toHaveText('Checkout: Your Information');
    }

    async verifyOrderComplete() {

        await expect(this.completeMessage).toHaveText(
            'Thank you for your order!'
        );
    }
}