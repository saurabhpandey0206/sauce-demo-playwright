# Test Design & Strategy — SauceDemo E-Commerce

## 1. Objective
Evaluate functional UI behavior, business-rule accuracy, and access control on [SauceDemo](https://www.saucedemo.com/) using Playwright and TypeScript.

## 2. Feature Scope
### In Scope
- **Login & Authentication:** Standard user authentication, locked-out user rejection, invalid credentials, and direct-URL route protection.
- **Product Catalogue:** Product listing, sorting by price/name, and add-to-cart state transitions.
- **Shopping Cart:** Cart badge counter accuracy, item listing, item price integrity, and item removal.
- **Checkout & Order Completion:** Customer information validation, dynamic subtotal/tax/total calculations, and order confirmation.
- **Logout:** Session termination and post-logout access restrictions.

### Out of Scope
- **Performance & Load Testing:** Public demo hosting introduces shared-infrastructure variance that distorts functional UI signals.
- **Payment Processing:** SauceDemo simulates checkout completion without a real payment gateway integration.
- **API / Backend Testing:** SauceDemo operates as a client-side SPA with no public REST/GraphQL endpoints.

## 3. Exploratory Findings Across Special Personas
- `standard_user`: Completes all happy-path flows cleanly.
- `locked_out_user`: Blocked at login with `Epic sadface: Sorry, this user has been locked out.` (automated in `TC-02`).
- `problem_user`: Displays broken product images, non-functional sorting, and Last Name input overwrite bugs on checkout.
- `performance_glitch_user`: Introduces an intentional ~5-second delay during login and navigation.
- `error_user`: Triggers unhandled exceptions on specific cart actions and checkout completion.

## 4. Risk-Based Prioritization Matrix
| Feature Area | Risk Scenario | Business Impact | Priority |
| :--- | :--- | :--- | :---: |
| Checkout Totals & Tax | Incorrect subtotal or 8% tax calculation | Customer charged the wrong amount; revenue and trust loss | **P1** |
| Authentication & Access | Locked-out user gains access or route guard fails | Unauthorized access to protected application functionality | **P1** |
| Cart & Item Integrity | Wrong items or prices carried into checkout | Order fulfillment errors and customer disputes | **P2** |
| Checkout Form Validation | Submitting empty customer shipping fields | Incomplete orders reaching downstream systems | **P2** |
| Catalogue Sorting | Sort order fails to reorder items | Minor friction; customer can still browse and search manually | **P3** |

## 5. Tool Rationale, Efficiency and Innovation
### Tool Rationale
- **Playwright + TypeScript:** Chosen for native auto-waiting, isolated browser contexts, built-in trace/video diagnostics, and compile-time type safety across Page Objects and helpers.

### Efficiency and Innovation
- **Custom Fixtures (`pages/fixtures.ts`):** Inject initialized Page Objects directly into tests so specs stay focused on business flows without repetitive `beforeEach` setup.
- **`test.step()` Mirroring Written Cases:** Every `test.step()` matches the exact step titles in `docs/test-cases.md` for 1:1 traceability in the HTML report and Trace Viewer.
- **Calculated Business-Rule Totals:** Instead of hard-coding `$43.18`, `TC-01` reads actual cart prices and computes expected subtotal, 8% tax, and final total (`utils/money.ts`), validating the financial rule even if prices change.
- **Selective Execution Tags (`@smoke`, `@p1`):** Enables fast, targeted smoke runs in CI (`npm run test:smoke`) without running the entire regression suite.
- **Centralized Test Data (`test-data/testData.ts`):** Stores users, products, customer info, tax rate, and expected messages in one `as const` module, eliminating magic strings and numbers.
- **Fail-Fast Currency Parsing (`utils/money.ts`):** `parseAmount()` validates numeric extraction and throws an explicit error (`Could not read amount from: "..."`) rather than failing silently with `NaN`.
- **Demo-Only `slowMo`:** Configured in `playwright.config.ts` (`400ms` locally, `0ms` in CI) purely to make browser steps readable on video without adding hardcoded waits (`waitForTimeout`).
## 6. Automation Selection
- **`TC-01` (End-to-End Purchase with Price Verification):** Selected because it represents the highest-risk revenue path and validates login, catalogue selection, cart state, checkout submission, and the 8% tax business rule in a single flow.
- **`TC-02` (Locked-Out User Cannot Log In):** Selected as a high-value negative security check to verify locked accounts are rejected at the login boundary with clear user feedback.
