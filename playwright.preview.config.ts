import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  reporter: 'list',
  outputDir: 'test-results-preview',
  use: {
    baseURL: 'http://localhost:4180',
    viewport: { width: 1250, height: 875 },
    browserName: 'chromium',
    actionTimeout: 10_000,
  },
});
