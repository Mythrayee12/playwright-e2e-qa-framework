
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { users } from '../test-data/users';

test.describe('Inventory Module', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(
      users.standard.username,
      users.standard.password
    );
  });

  test('TC05 - Verify inventory page', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await expect(inventory.pageTitle).toHaveText('Products');
    await expect(inventory.productItems.first()).toBeVisible();
  });

  test('TC06 - Verify product count', async ({ page }) => {
    const inventory = new InventoryPage(page);

    expect(await inventory.getProductCount()).toBe(6);
  });

  test('TC07 - Add product to cart', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addFirstProductToCart();

    await expect(inventory.cartBadge).toHaveText('1');
  });

  test('TC08 - Remove product from cart', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.addFirstProductToCart();
    await inventory.removeFirstProductFromCart();

    await expect(inventory.cartBadge).toHaveCount(0);
  });

  test('TC09 - Sort products low to high', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.sortProducts('lohi');

    const prices = await page.locator('.inventory_item_price').allTextContents();
    const numericPrices = prices.map(price => Number(price.replace('$', '')));

    expect(numericPrices).toEqual([...numericPrices].sort((a, b) => a - b));
  });

  test('TC10 - Sort products high to low', async ({ page }) => {
    const inventory = new InventoryPage(page);

    await inventory.sortProducts('hilo');

    const prices = await page.locator('.inventory_item_price').allTextContents();
    const numericPrices = prices.map(price => Number(price.replace('$', '')));

    expect(numericPrices).toEqual([...numericPrices].sort((a, b) => b - a));
  });

});
