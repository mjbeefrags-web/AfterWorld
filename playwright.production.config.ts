import { defineConfig } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'https://ffe3414d.afterworld-et7.pages.dev';

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  reporter: 'list',
  outputDir: 'test-results-production',
  use: {
    baseURL,
    viewport: { width: 1250, height: 875 },
    browserName: 'chromium',
    actionTimeout: 10_000,
  },
});
