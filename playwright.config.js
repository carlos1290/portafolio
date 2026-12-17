import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4173/portafolio/',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    // El preview sirve dist/: hay que compilar antes, porque en CI (y en
    // un clon limpio) dist/ no existe hasta que corre el build.
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173/portafolio/',
    reuseExistingServer: true,
  },
})
