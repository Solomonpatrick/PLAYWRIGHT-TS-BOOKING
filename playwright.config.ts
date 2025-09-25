import { defineConfig } from '@playwright/test';

// Base URL can be overridden via BASE_URL environment variable.  For CI the
// workflow will provide the correct value.  Locally it defaults to the
// automationintesting.online demo site.
const baseURL = process.env.BASE_URL || 'https://automationintesting.online';

export default defineConfig({
  testDir: './src/tests',
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  // Retry flaky tests twice in CI to minimise transient failures.
  retries: process.env.CI ? 2 : 0,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  use: {
    baseURL,
    headless: true,
    // Capture a screenshot, video and trace on the first retry of a failed test.
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    // Playwright now defaults to enable UI actions auto‑wait.  Set a
    // conservative navigation timeout.
    navigationTimeout: 20_000,
    actionTimeout: 10_000,
  },
  projects: [
    { name: 'Chromium', use: { browserName: 'chromium' } },
    { name: 'Firefox', use: { browserName: 'firefox' } },
    { name: 'WebKit', use: { browserName: 'webkit' } },
  ],
  // Instruct Playwright to collect test artefacts into the reports directory.
  outputDir: './reports/playwright',
});