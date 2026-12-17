import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

    testDir: './tests',

    fullyParallel: true,

    //workers: 2,

    retries: 1,

    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    use: {

        baseURL: 'https://www.saucedemo.com',

        browserName: 'chromium',

        channel: 'chrome',

        headless: false,

        screenshot: 'only-on-failure',

        trace: 'retain-on-failure',

        video: 'retain-on-failure',

        viewport: {
            width: 1280,
            height: 720
        }
    }

});