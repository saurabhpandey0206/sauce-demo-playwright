# Written Test Cases — SauceDemo UI Automation

## TC-01: End-to-end purchase with price verification
- **Priority:** P1 | **Type:** Positive | **Tags:** `@smoke @p1`
- **Precondition:** Application is open at `https://www.saucedemo.com/`; `standard_user` is active.
- **Test Data:**
  - User: `standard_user` / `secret_sauce`
  - Products: `Sauce Labs Backpack` (`sauce-labs-backpack`, `$29.99`), `Sauce Labs Bike Light` (`sauce-labs-bike-light`, `$9.99`)
  - Customer: `John`, `Doe`, `12345` | Tax Rate: `0.08` (8%)
- **Steps & Expected Results:**
  1. **Step 1: Log in as standard_user**
     - *Action:* Open `/` and log in with `standard_user` and `secret_sauce`.
     - *Expected Result:* User lands on `/inventory.html` (URL contains `inventory`).
  2. **Step 2: Add Backpack and Bike Light to cart**
     - *Action:* Click Add to cart for `sauce-labs-backpack` and `sauce-labs-bike-light`.
     - *Expected Result:* Both items are added to the cart.
  3. **Step 3: Verify cart badge shows 2**
     - *Action:* Inspect the shopping cart badge.
     - *Expected Result:* Cart badge displays text `2`.
  4. **Step 4: Open cart and verify items**
     - *Action:* Click the cart icon and read item names and prices.
     - *Expected Result:* Item names equal `['Sauce Labs Backpack', 'Sauce Labs Bike Light']` and prices equal `[29.99, 9.99]`.
  5. **Step 5: Enter customer info and continue**
     - *Action:* Click Checkout, enter `John`, `Doe`, `12345`, and click Continue.
     - *Expected Result:* Navigates to Checkout Overview (`/checkout-step-two.html`).
  6. **Step 6: Verify item total, tax and total**
     - *Action:* Read item total, tax, and final total; compare against calculated values (`subtotal * 0.08`).
     - *Expected Result:* Item total = `$39.98`, Tax = `$3.20`, Total = `$43.18` (within 2 decimal places).
  7. **Step 7: Finish order and verify confirmation**
     - *Action:* Click Finish.
     - *Expected Result:* Confirmation header displays `Thank you for your order!`.

---

## TC-02: Locked-out user cannot log in
- **Priority:** P1 | **Type:** Negative | **Tags:** `@smoke @p1`
- **Precondition:** User is on the login page (`/`).
- **Test Data:** `locked_out_user` / `secret_sauce`
- **Steps & Expected Results:**
  1. **Step 1: Log in with locked_out_user**
     - *Action:* Open `/` and submit `locked_out_user` and `secret_sauce`.
     - *Expected Result:* Login request is rejected.
  2. **Step 2: Verify error and that the user stays on the login page**
     - *Action:* Inspect the error banner and login button visibility.
     - *Expected Result:* Error banner displays `Epic sadface: Sorry, this user has been locked out.` and the Login button remains visible on `/`.

---

## Additional Candidate Test Cases (TC-03 to TC-18)

| ID | Title | Priority | Type | Steps & Expected / Actual Result |
| :--- | :--- | :---: | :---: | :--- |
| **TC-03** | Remove item from cart updates badge | P2 | Positive | Add 2 items → open cart → remove Bike Light → **Expected:** Badge updates to `1`. |
| **TC-04** | Login fails with invalid password | P1 | Negative | Enter `standard_user` + `wrong_pass` → **Expected:** `Username and password do not match` error shown. |
| **TC-05** | Login fails with empty username | P2 | Negative | Click Login with blank fields → **Expected:** `Epic sadface: Username is required`. |
| **TC-06** | Login fails with empty password | P2 | Negative | Enter username only → **Expected:** `Epic sadface: Password is required`. |
| **TC-07** | Direct `/inventory.html` access blocked when logged out | P1 | Negative | Visit `/inventory.html` without session → **Expected:** Redirected to `/` with access error. |
| **TC-08** | Direct `/checkout-step-one.html` access blocked when logged out | P1 | Negative | Visit `/checkout-step-one.html` without session → **Expected:** Redirected to `/` with access error. |
| **TC-09** | Checkout blocks empty First Name | P2 | Negative | Submit empty checkout form → **Expected:** `Error: First Name is required`. |
| **TC-10** | Checkout blocks empty Postal Code | P2 | Negative | Fill First & Last Name only → **Expected:** `Error: Postal Code is required`. |
| **TC-11** | Checkout with empty cart | P2 | Edge | Open `/cart.html` with 0 items → click Checkout → fill info → Finish. **Expected:** Checkout blocked when cart is empty. **Actual:** Checkout proceeds with `$0.00` total and completes an empty order → **Defect (`DEF-01`)**. |
| **TC-12** | Sort products by Price (low to high) | P3 | Positive | Select `lohi` → **Expected:** Onesie ($7.99) first; Fleece Jacket ($49.99) last. |
| **TC-13** | Sort products by Name (Z to A) | P3 | Positive | Select `za` → **Expected:** `Test.allTheThings() T-Shirt (Red)` first. |
| **TC-14** | Logout terminates session cleanly | P1 | Positive | Open menu → click Logout → **Expected:** Redirected to `/` with cleared inputs. |
| **TC-15** | Reset App State clears cart | P3 | Positive | Add items → menu → `Reset App State` → **Expected:** Cart badge disappears. |
| **TC-16** | International alphanumeric postal code accepted | P3 | Edge | Enter `SW1A 1AA` in Postal Code → **Expected:** Advances to Checkout Overview cleanly. |
| **TC-17** | Cart persists across browser reload | P2 | Edge | Add Backpack → `page.reload()` → **Expected:** Badge remains `1`. |
| **TC-18** | Browser back navigation after order completion | P3 | Edge | Complete order on `/checkout-complete.html` → click browser Back. **Expected:** Cart stays empty and duplicate order cannot be submitted. **Actual:** Browser navigates back to `/checkout-step-two.html` showing `$0.00` totals; clicking Finish re-opens `/checkout-complete.html` without items → **Defect (`DEF-02`)**. |

---

## Test Design Techniques Applied

| Technique | How It Was Applied | Test Cases | Findings / Value |
| :--- | :--- | :--- | :--- |
| **Equivalence Partitioning (EP)** | Grouped authentication and checkout inputs into valid vs. invalid partitions (valid user, locked-out user, wrong password, blank required fields). | `TC-01`, `TC-02`, `TC-04`–`TC-06`, `TC-09`, `TC-10` | Avoids redundant input combinations while covering every rejection rule. |
| **Boundary Value Analysis (BVA)** | Tested cart item count at the `0`-item lower boundary and checkout postal codes with international alphanumeric strings. | `TC-11`, `TC-16` | Exposed **`DEF-01`** (checkout succeeds with an empty `0`-item cart). |
| **Decision Table Testing** | Verified business-rule outcomes across cart state and pricing combinations (`Item total = sum of prices`, `Tax = 8% of subtotal`, `Total = subtotal + tax`). | `TC-01`, `TC-03` | Validates exact financial calculation rules rather than hardcoded UI strings. |
| **State Transition Testing** | Tested session and order lifecycle transitions (`Logged Out → Logged In → Cart Populated → Order Complete → Browser Back / Logout`). | `TC-01`, `TC-07`, `TC-08`, `TC-14`, `TC-17`, `TC-18` | Exposed **`DEF-02`** (browser Back from completed order reopens overview and allows duplicate `$0.00` submission). |

---

## Defects Found

### DEF-01: Checkout proceeds and completes an order when the shopping cart is empty
- **Related Test Case:** `TC-11`
- **Severity:** Medium (P2)
- **Steps to Reproduce:**
  1. Log in as `standard_user` with 0 items in the cart.
  2. Open `/cart.html` and click **Checkout**.
  3. Enter `John`, `Doe`, `12345` and click **Continue**.
  4. Click **Finish** on `/checkout-step-two.html`.
- **Expected Result:** The **Checkout** button should be disabled or blocked when the cart contains 0 items.
- **Actual Result:** The application allows completing checkout with `Item total: $0.00`, `Tax: $0.00`, `Total: $0.00` and displays `Thank you for your order!`.

### DEF-02: Browser Back button after order completion returns to Checkout Overview and allows re-submitting an empty order
- **Related Test Case:** `TC-18`
- **Severity:** Low (P3)
- **Steps to Reproduce:**
  1. Complete a valid purchase flow ending on `/checkout-complete.html`.
  2. Click the browser **Back** button.
  3. Click **Finish**.
- **Expected Result:** User should be prevented from navigating back into a completed checkout state or re-submitting an empty overview.
- **Actual Result:** Browser loads `/checkout-step-two.html` with `$0.00` totals and allows clicking **Finish** again.