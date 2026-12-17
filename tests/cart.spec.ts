
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { users } from '../test-data/users';

test.describe('Cart Module', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(
      users.standard.username,
      users.standard.password
    );
  });

  test('TC11 - Open cart page', async ({ page }) => {
    const cart = new CartPage(page);

    await cart.openCart();

    await expect(cart.cartTitle).toHaveText('Your Cart');
  });

  test('TC12 - Verify selected product in cart', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await inventory.addFirstProductToCart();
    await cart.openCart();

    await expect(cart.cartItems).toHaveCount(1);
    await expect(cart.cartItems.first()).toContainText('Sauce Labs Backpack');
  });

  test('TC13 - Continue shopping', async ({ page }) => {
    const cart = new CartPage(page);

    await cart.openCart();
    await cart.continueShopping();

    await expect(page).toHaveURL(/inventory/);
  });

  test('TC14 - Remove item from cart page', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await inventory.addFirstProductToCart();
    await cart.openCart();

    await cart.removeFirstItem();

    await expect(cart.cartItems).toHaveCount(0);
  });

  test('TC15 - Verify checkout navigation', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await inventory.addFirstProductToCart();
    await cart.openCart();
    await cart.checkout();

    await expect(page).toHaveURL(/checkout-step-one/);
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information');
  });

});
