// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html'],['allure-playwright',{outputFolder:'testreport'}]],

  /* Global test timeout (in ms) */
  timeout: 60 * 1000, // 1 minute per test

  expect: {
    /* Maximum time expect() should wait for condition to be met */
    timeout: 50000, // 5 seconds
  },

  use: {
    /* Base URL */
    // baseURL: 'http://localhost:3000',

    /* Action timeout (like click, fill, etc.) */
    actionTimeout: 10 * 10000, // 10 seconds

    /* Navigation timeout */
    navigationTimeout: 30 * 10000, // 30 seconds

    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
