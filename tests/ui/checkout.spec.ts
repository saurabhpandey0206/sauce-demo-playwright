import { test, expect } from '../../pages/fixtures';
import { users, products, customer, TAX_RATE, messages } from '../../test-data/testData';
import { roundToCents } from '../../utils/money';

test('TC-01: End-to-end purchase with price verification @smoke @p1', async ({
  page,
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
}) => {
  let cartPrices: number[] = [];

  await test.step('Step 1: Log in as standard_user', async () => {
    await loginPage.goto();
    await loginPage.login(users.standard, users.password);
    await expect(page).toHaveURL(/inventory/);
  });

  await test.step('Step 2: Add Backpack and Bike Light to cart', async () => {
    await inventoryPage.addProductToCart(products.backpack.id);
    await inventoryPage.addProductToCart(products.bikeLight.id);
  });

  await test.step('Step 3: Verify cart badge shows 2', async () => {
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  await test.step('Step 4: Open cart and verify items', async () => {
    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText([products.backpack.name, products.bikeLight.name]);
    cartPrices = await cartPage.getItemPrices();
    expect(cartPrices).toEqual([products.backpack.price, products.bikeLight.price]);
  });

  await test.step('Step 5: Enter customer info and continue', async () => {
    await cartPage.checkout();
    await checkoutPage.fillCustomerInfo(customer.firstName, customer.lastName, customer.postalCode);
    await expect(page).toHaveURL(/checkout-step-two\.html/);
  });

  // Business rule: subtotal = sum of cart prices, tax = 8% of subtotal, total = subtotal + tax
  await test.step('Step 6: Verify item total, tax and total', async () => {
    const expectedItemTotal = roundToCents(cartPrices.reduce((sum, price) => sum + price, 0));
    const expectedTax = roundToCents(expectedItemTotal * TAX_RATE);
    const expectedTotal = roundToCents(expectedItemTotal + expectedTax);

    expect.soft(await checkoutPage.getItemTotal(), 'Item total should equal sum of cart prices').toBeCloseTo(
      expectedItemTotal,
      2
    );
    expect.soft(await checkoutPage.getTax(), 'Tax should be 8% of item total').toBeCloseTo(expectedTax, 2);
    expect.soft(await checkoutPage.getTotal(), 'Final total should equal item total plus tax').toBeCloseTo(
      expectedTotal,
      2
    );
  });

  await test.step('Step 7: Finish order and verify confirmation', async () => {
    await checkoutPage.finishOrder();
    await expect(checkoutPage.completeHeader).toHaveText(messages.orderComplete);
  });
});

