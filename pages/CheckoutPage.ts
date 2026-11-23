import type { Locator, Page } from '@playwright/test';
import { parseAmount } from '../utils/money';

/** Encapsulates checkout customer form, overview totals, and order completion. */
export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly itemTotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.itemTotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');
    this.completeHeader = page.getByTestId('complete-header');
  }

  async fillCustomerInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  async getItemTotal(): Promise<number> {
    return parseAmount(await this.itemTotalLabel.textContent());
  }

  async getTax(): Promise<number> {
    return parseAmount(await this.taxLabel.textContent());
  }

  async getTotal(): Promise<number> {
    return parseAmount(await this.totalLabel.textContent());
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }
}