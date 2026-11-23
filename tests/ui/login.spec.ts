import { test, expect } from '../../pages/fixtures';
import { users, messages } from '../../test-data/testData';

test('TC-02: Locked-out user cannot log in @smoke @p1', async ({ page, loginPage }) => {
  await test.step('Step 1: Log in with locked_out_user', async () => {
    await loginPage.goto();
    await loginPage.login(users.lockedOut, users.password);
  });

  await test.step('Step 2: Verify error and that the user stays on the login page', async () => {
    await expect(loginPage.errorMessage).toHaveText(messages.lockedOut);
    await expect(loginPage.loginButton).toBeVisible();
    await expect(page).toHaveURL(/\/$/);
  });
});
