import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './',testMatch: ['tests/**/*.spec.ts', 'api-tests/**/*.spec.ts'],
  fullyParallel: true,
  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    testIdAttribute: 'data-test',
    ...devices['Desktop Chrome']
  }
});
