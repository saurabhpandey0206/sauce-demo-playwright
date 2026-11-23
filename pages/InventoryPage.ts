import type { Locator, Page } from '@playwright/test';

/** Encapsulates product catalogue actions and shopping cart badge locators. */
export class InventoryPage {
  readonly page: Page;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  /** Builds the dynamic `add-to-cart-<productId>` locator so one method works for any product. */
  async addProductToCart(productId: string): Promise<void> {
    await this.page.getByTestId(`add-to-cart-${productId}`).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}