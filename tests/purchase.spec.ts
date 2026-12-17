import { test, expect } from '../fixtures/test-fixtures';

test.describe('SauceDemo Purchase Suite', () => {

    test.beforeAll(async () => {

        console.log('========== PURCHASE SUITE START ==========');

    });

    test.beforeEach(async ({ loginPage }) => {

        console.log('---------- LOGIN BEFORE EACH ----------');

        await loginPage.open('/');

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

    });

    test.afterEach(async ({ page }, testInfo) => {

        console.log('---------- PURCHASE AFTER EACH ----------');

        console.log(`Completed: ${testInfo.title}`);

        if (testInfo.status !== testInfo.expectedStatus) {

            await page.screenshot({
                path: `screenshots/${testInfo.title}.png`,
                fullPage: true
            });

        }

    });

    test.afterAll(async () => {

        console.log('========== PURCHASE SUITE END ==========');

    });


    test('Inspect Products and Add to Cart', async ({
        homePage,
        cartPage
    }) => {

        // Product 1
        await homePage.verifyBackpack();

        // Product 2
        await homePage.verifyBikeLight();

        // Add Backpack
        await homePage.addBackpack();

        // Add Bike Light
        await homePage.addBikeLight();

        // Verify cart badge
        await homePage.verifyCartCount('2');

        // Open cart
        await homePage.openCart();

        // Verify products in cart
        await cartPage.verifyBackpackInCart();
        await cartPage.verifyBikeLightInCart();

        // Verify number of products
        await cartPage.verifyNumberOfItems(2);

    });


    test('Complete Purchase', async ({
        homePage,
        cartPage,
        checkoutPage
    }) => {

        // Verify products
        await homePage.verifyBackpack();
        await homePage.verifyBikeLight();

        // Add products
        await homePage.addBackpack();
        //page.pause();
        await homePage.addBikeLight();

        // Cart should show 2
        await homePage.verifyCartCount('2');

        // Open cart
        await homePage.openCart();

        // Verify cart products
        await cartPage.verifyBackpackInCart();
        await cartPage.verifyBikeLightInCart();

        // Verify cart contains 2 products
        await cartPage.verifyNumberOfItems(2);

        // Checkout
        await cartPage.clickCheckout();

        // Verify checkout
        await checkoutPage.verifyCheckoutPage();

        // Customer information
        await checkoutPage.enterCustomerDetails(
            'Chandru',
            'Tester',
            '600001'
        );

        await checkoutPage.clickContinue();

        await checkoutPage.clickFinish();

        // Verify order completion
        await checkoutPage.verifyOrderComplete();

    });


    test.skip('Skip Purchase Test', async ({
        homePage
    }) => {

        await homePage.verifyBackpack();

    });

});