import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/browser',
  timeout: 30000,
  fullyParallel: false,
  workers: 1,
  use: { baseURL: 'http://127.0.0.1:4173/portfolio/', channel: process.env.CI ? undefined : 'msedge', headless: true },
  webServer: { command: 'npm run preview -- --port 4173', url: 'http://127.0.0.1:4173/portfolio/', reuseExistingServer: !process.env.CI },
});
