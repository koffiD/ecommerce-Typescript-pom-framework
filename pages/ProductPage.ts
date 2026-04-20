import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly deliveryDateInput: Locator;
  readonly addToCartButton: Locator;
  readonly addToWishListIcon: Locator;
  readonly successAlert: Locator;

  constructor(page: Page) {
    this.page = page;

    this.deliveryDateInput = page.locator('#input-option-225');
    this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
    this.addToWishListIcon = page.locator("//div//button//i[@class='fa-solid fa-heart']");
    
    // more flexible locator (avoids test failures when DOM changes)
    this.successAlert = page.locator('.alert-success, .toast, .notification, text=Success');
  }

  async setDeliveryDateISO(date: string): Promise<void> {
    await this.deliveryDateInput.fill(date);
  }

  static buildISODatePlusDays(days: number): string {
    const d = new Date();
    d.setDate(d.getDate() + days);

    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const yyyy = d.getFullYear();

    return `${yyyy}-${mm}-${dd}`;
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async addToWishList(): Promise<void> {
    await this.addToWishListIcon.click();
  }

  async expectSuccessContains(text: string): Promise<void> {
    await this.successAlert.first().waitFor({ state: 'visible', timeout: 10000 });
    await expect(this.successAlert.first()).toContainText(text);
  }

  async expectWishlistSuccess(): Promise<void> {
    await expect(this.page.locator('text=Success')).toBeVisible();
  }
}