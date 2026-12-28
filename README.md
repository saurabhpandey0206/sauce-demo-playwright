# SauceDemo UI Automation – Playwright + TypeScript

Real Work Challenge submission for the **Senior QA Engineer** role at Sparkrock.

**Video walkthrough:** https://youtu.be/Mc3sh39mhvA

## Overview
UI test automation for [SauceDemo](https://www.saucedemo.com), covering test design, written test cases, and automated end-to-end tests built with Playwright and TypeScript.

## What's covered
| ID | Test case | Type | Priority |
| --- | --- | --- | --- |
| TC-01 | End-to-end purchase with price verification (item total, 8% tax, total) | Positive | P1 |
| TC-02 | Locked-out user cannot log in | Negative | P1 |

- Test design and strategy: [docs/test-design.md](docs/test-design.md)
- Test cases, design techniques and defects found: [docs/test-cases.md](docs/test-cases.md)

## Approach
- **Page Object Model** with locators kept only in page classes, using stable `data-test` attributes
- **Custom fixtures** that inject page objects, so tests contain only the business flow
- **`test.step()`** names that mirror the written test cases for 1:1 traceability in the report
- **Calculated business-rule assertions**: expected item total, tax and total are computed from cart prices, not hard-coded
- **Soft assertions with clear messages**, so every incorrect amount is reported in one run
- **Centralized test data** and a currency parser that fails with a clear error
- **Flaky-test controls**: web-first assertions (no hard waits), isolated tests, retries on CI only for traces, and `failOnFlakyTests` in CI

## Setup
    npm ci
    npx playwright install

## Run
    npm test              # run all tests
    npm run test:headed   # run with the browser visible
    npm run test:smoke    # run @smoke tests only
    npm run report        # open the HTML report

## Project structure
    .github/workflows/   CI pipeline (GitHub Actions)
    docs/                test design and test cases
    pages/               page objects and fixtures
    test-data/           users, products, tax rate, messages
    tests/ui/            test specs (TC-01, TC-02)
    utils/               money helpers
    playwright.config.ts

## Next steps
- Automate the remaining candidate cases from `docs/test-cases.md`
- Reuse a logged-in session (`storageState`) to speed up larger suites
- Enable cross-browser runs (Firefox, WebKit) through config

## Youtube link : Video: https://youtu.be/Mc3sh39mhvA
