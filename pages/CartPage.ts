import type { Locator, Page } from '@playwright/test';
import { parseAmount } from '../utils/money';

/** Encapsulates shopping cart item inspection and checkout navigation. */
export class CartPage {
  readonly page: Page;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.checkoutButton = page.getByTestId('checkout');
  }

  /** Reads all visible cart item price labels and parses them into numeric amounts. */
  async getItemPrices(): Promise<number[]> {
    const texts = await this.itemPrices.allTextContents();
    return texts.map((text) => parseAmount(text));
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}