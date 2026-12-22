import { defineConfig, devices } from '@playwright/test';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  // Директория для тестов
  testDir: './tests',

  // Параллельный запуск тестов
  fullyParallel: true,

  // Количество повторов тестов
  retries: process.env.CI ? 2 : 0,

  // Репортер для вывода отчётов
  reporter: 'html',

  // Настройки по умолчанию для всех тестов
  use: {
    baseURL: 'https://alfabank.ru', // Базовый URL
    // Сертификат сайта выпущен Минцифры РФ, браузеры Playwright ему не доверяют.
    // Тесты открывают только публичную страницу и не вводят личные данные.
    ignoreHTTPSErrors: true,
    trace: 'on-first-retry', // Включение трассировки для повторных попыток
  },

  /* Configure projects for major browsers */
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

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
