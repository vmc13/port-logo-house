import { defineConfig, devices } from '@playwright/test';

// Edge (Chromium) é o canal disponível nesta máquina; o WebKit não está instalado (ver README).
export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  retries: 0,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4322', channel: 'msedge', trace: 'off' },
  webServer: {
    command: 'npx astro dev --port 4322',
    url: 'http://localhost:4322/',
    reuseExistingServer: true,
    env: { PUBLIC_DEMO_DATA: '1' },
    timeout: 60_000,
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'msedge' } },
  ],
});
