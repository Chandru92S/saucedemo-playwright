import { test, expect } from '../fixtures/test-fixtures';
import users from '../testdata/users.json';
test.describe('SauceDemo Login Suite', () => {

    test.beforeAll(async () => {

        console.log('========== BEFORE ALL ==========');
        console.log('Login test suite started');

    });

    test.beforeEach(async ({ loginPage }) => {

        console.log('---------- BEFORE EACH ----------');

        await loginPage.open('/');

    });

    test.afterEach(async ({ page }, testInfo) => {

        console.log('---------- AFTER EACH ----------');

        console.log(`Test completed: ${testInfo.title}`);
        console.log(`Status: ${testInfo.status}`);

        if (testInfo.status !== testInfo.expectedStatus) {

            await page.screenshot({
                path: `screenshots/${testInfo.title}.png`,
                fullPage: true
            });

        }

    });

    test.afterAll(async () => {

        console.log('========== AFTER ALL ==========');
        console.log('Login test suite completed');

    });


    test('@smoke Valid Login', async ({ loginPage, homePage }) => {
        for(const user of users){
        await loginPage.login(
            user.user,
            user.Pa
        );
    }
        await expect(homePage.backpackTitle).toBeVisible();

    });


    test('Invalid Login', async ({ loginPage }) => {

        await loginPage.login(
            'wrong_user',
            'wrong_password'
        );

        await loginPage.verifyLoginError();

    });


    test.skip('Skip Login Test', async ({ loginPage }) => {

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

    });

});