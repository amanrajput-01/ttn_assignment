const { defineConfig, devices } = require('@playwright/test');
const path = require('path');

module.exports = defineConfig({
  testDir: path.join(__dirname, 'tests'),
  fullyParallel: false,
  forbidOnly: true,
  retries: 1,
  workers: 1,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  outputDir: path.join(__dirname, 'test-results'),
  reporter: [
    ['list'],
    ['html', { outputFolder: path.join(__dirname, 'reports', 'html'), open: 'never' }],
    ['junit', { outputFile: path.join(__dirname, 'reports', 'results.xml') }],
  ],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'ui',
      testDir: path.join(__dirname, 'tests', 'ui'),
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.UI_BASE_URL || 'https://practicesoftwaretesting.com',
      },
    },
    {
      name: 'api',
      testDir: path.join(__dirname, 'tests', 'api'),
      use: {
        baseURL:
          process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com',
        extraHTTPHeaders: { Accept: 'application/json' },
      },
    },
  ],
});
