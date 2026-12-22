# calculate-benefits-ui-web-tests

[English](#english) | [Русский](#русский)

## English

UI tests and manual test documentation for the "Рассчитайте выгоду" ("Calculate your benefit") calculator on the [Alfa-Bank](https://alfabank.ru) home page.
This was a test assignment for Alfa-Bank, completed in March 2026.

**Stack:** TypeScript, Playwright, Page Object pattern, custom fixtures, GitHub Actions

### What is inside

| Part | Contents |
|------|----------|
| [Manual test cases](docs/test-cases/README.md) (in Russian) | 14 test cases with screenshots for four tabs: deposit, account, loan, mortgage |
| [Bug report](docs/bug-reports/mortgage-down-payment-slider.md) (in Russian) | a defect found in the mortgage calculator |
| [UI tests](tests) | 57 tests, run in Chromium, Firefox and WebKit |

The deposit tab is automated: smoke checks plus all 5 manual cases, except opening the PDF with detailed terms. For the other tabs only opening the tab is automated.

### Project status

The tests were written for the March 2026 version of the site and are kept as an example of my work. Many of them fail today:

- the site has changed, for example the default deposit amount is now 1,000,000 ₽ instead of 300,000 ₽;
- the site blocks frequent automated requests with a "Forbidden" page.

This is how the run looked in March 2026, 53 of 54 tests passed:

![Test run in Playwright UI mode, 53 of 54 passed](docs/images/test-run.png)

### How to run

```bash
git clone https://github.com/Svellpy/calculate-benefits-ui-web-tests.git
cd calculate-benefits-ui-web-tests
npm run install:all
npm test -- --project=chromium
```

| Command | What it does |
|---------|--------------|
| `npm test` | run all tests in three browsers |
| `npm run test:ui` | run in Playwright UI mode |
| `npm run report` | open the last HTML report |
| `npm run typecheck` | check TypeScript types |
| `npm run codegen` | record actions with Playwright codegen |

On every push GitHub Actions only checks types and the test list. The UI tests are started there manually.

### Project structure

```
├── components/     # Page Objects for the tabs and each calculator form
├── pages/          # Page Objects for whole pages
├── fixtures/       # Playwright fixtures that create Page Objects for tests
├── config/         # base URL and shared settings
├── docs/           # manual test cases and bug report
└── tests/
    ├── deposit/
    │   ├── smoke/  # all elements are visible
    │   └── e2e/    # tests based on the manual test cases
    ├── account.spec.ts
    ├── credit.spec.ts
    └── mortgage.spec.ts
```

---

## Русский

UI-тесты и ручная тестовая документация для калькулятора «Рассчитайте выгоду» на главной странице [Альфа-Банка](https://alfabank.ru).
Это тестовое задание для Альфа-Банка, выполненное в марте 2026 года.

**Стек:** TypeScript, Playwright, паттерн Page Object, собственные фикстуры, GitHub Actions

### Что внутри

| Часть | Содержание |
|-------|------------|
| [Ручные тест-кейсы](docs/test-cases/README.md) | 14 тест-кейсов со скриншотами для четырёх вкладок: вклад, счёт, кредит, ипотека |
| [Баг-репорт](docs/bug-reports/mortgage-down-payment-slider.md) | дефект, найденный в калькуляторе ипотеки |
| [UI-тесты](tests) | 57 тестов, запускаются в Chromium, Firefox и WebKit |

Автоматизирована вкладка «Вклад»: smoke-проверки и все 5 ручных тест-кейсов, кроме открытия PDF с подробными условиями. Для остальных вкладок автоматизировано только открытие вкладки.

### Состояние проекта

Тесты написаны под версию сайта на март 2026 года и сохранены как пример работы. Сейчас многие из них падают:

- сайт изменился: например, сумма вклада по умолчанию теперь 1 000 000 ₽ вместо 300 000 ₽;
- сайт блокирует частые автоматические запросы страницей «Forbidden».

Так выглядел прогон в марте 2026 года, прошли 53 теста из 54:

![Прогон тестов в UI-режиме Playwright, прошли 53 из 54](docs/images/test-run.png)

### Как запустить

```bash
git clone https://github.com/Svellpy/calculate-benefits-ui-web-tests.git
cd calculate-benefits-ui-web-tests
npm run install:all
npm test -- --project=chromium
```

| Команда | Что делает |
|---------|------------|
| `npm test` | запускает все тесты в трёх браузерах |
| `npm run test:ui` | запускает тесты в UI-режиме Playwright |
| `npm run report` | открывает последний HTML-отчёт |
| `npm run typecheck` | проверяет типы TypeScript |
| `npm run codegen` | записывает действия через Playwright codegen |

При каждом push GitHub Actions проверяет только типы и список тестов. Сами UI-тесты запускаются там вручную.

### Структура проекта

```
├── components/     # Page Object для табов и форм калькулятора
├── pages/          # Page Object для страниц целиком
├── fixtures/       # фикстуры Playwright, которые создают Page Object для тестов
├── config/         # базовый URL и общие настройки
├── docs/           # ручные тест-кейсы и баг-репорт
└── tests/
    ├── deposit/
    │   ├── smoke/  # все элементы видны
    │   └── e2e/    # тесты по ручным тест-кейсам
    ├── account.spec.ts
    ├── credit.spec.ts
    └── mortgage.spec.ts
```
