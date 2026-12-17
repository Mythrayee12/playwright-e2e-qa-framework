
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { users } from '../test-data/users';

test.describe('Checkout Module', () => {

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await login.navigate();
    await login.login(
      users.standard.username,
      users.standard.password
    );

    await inventory.addFirstProductToCart();
    await cart.openCart();
    await cart.checkout();
  });

  test('TC16 - Checkout with valid customer information', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.fillCustomerDetails('Mythrayee', 'Test', '600001');
    await checkout.continueCheckout();

    await expect(page).toHaveURL(/checkout-step-two/);
  });

  test('TC17 - Checkout with empty first name', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.fillCustomerDetails('', 'Test', '600001');
    await checkout.continueCheckout();

    await expect(checkout.errorMessage).toContainText('First Name is required');
  });

  test('TC18 - Checkout with empty last name', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.fillCustomerDetails('Mythrayee', '', '600001');
    await checkout.continueCheckout();

    await expect(checkout.errorMessage).toContainText('Last Name is required');
  });

  test('TC19 - Checkout with empty postal code', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.fillCustomerDetails('Mythrayee', 'Test', '');
    await checkout.continueCheckout();

    await expect(checkout.errorMessage).toContainText('Postal Code is required');
  });

  test('TC20 - Verify checkout order summary', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.fillCustomerDetails('Mythrayee', 'Test', '600001');
    await checkout.continueCheckout();

    await expect(page.locator('.title')).toHaveText('Checkout: Overview');
    await expect(page.locator('.cart_item')).toContainText('Sauce Labs Backpack');
    await expect(page.locator('.summary_total_label')).toBeVisible();
  });

  test('TC21 - Complete order successfully', async ({ page }) => {
    const checkout = new CheckoutPage(page);

    await checkout.fillCustomerDetails('Mythrayee', 'Test', '600001');
    await checkout.continueCheckout();
    await checkout.finishCheckout();

    await expect(page).toHaveURL(/checkout-complete/);
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

});

