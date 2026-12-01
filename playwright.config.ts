import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  // WebGL-heavy scenes are measured reliably in one browser worker.
  workers: 1,
  reporter: 'list',
  outputDir: 'test-results',
  use: {
    baseURL: 'http://localhost:5180',
    viewport: { width: 1250, height: 875 },
    browserName: 'chromium',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    reducedMotion: 'no-preference',
    actionTimeout: 10_000,
  },
  webServer: {
    command: 'npm run dev -- --port 5180 --strictPort',
    url: 'http://localhost:5180',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
