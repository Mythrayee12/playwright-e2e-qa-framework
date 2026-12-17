
import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly productItems: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.productItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async getProductCount() {
    return await this.productItems.count();
  }

  async addFirstProductToCart() {
    await this.productItems.first().locator('button').click();
  }

  async removeFirstProductFromCart() {
    await this.productItems.first().locator('button').click();
  }

  async sortProducts(option: string) {
    await this.sortDropdown.selectOption(option);
  }
}
