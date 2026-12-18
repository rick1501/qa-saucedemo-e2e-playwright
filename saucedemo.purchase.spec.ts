import { test, expect, Page } from '@playwright/test';

const USER = { username: 'standard_user', password: 'secret_sauce' };
const PRODUCTS = ['sauce-labs-backpack', 'sauce-labs-bike-light'];
const BUYER = { firstName: 'Ricardo', lastName: 'Narvaez', postalCode: '050001' };

async function login(page: Page) {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill(USER.username);
  await page.locator('[data-test="password"]').fill(USER.password);
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/inventory\.html/);
}

test.describe('SauceDemo - flujo E2E de compra', () => {
  test('compra de dos productos hasta la confirmación', async ({ page }) => {
    await test.step('Autenticarse con standard_user', async () => {
      await login(page);
      await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    });

    await test.step('Agregar dos productos al carrito', async () => {
      for (const p of PRODUCTS) {
        await page.locator(`[data-test="add-to-cart-${p}"]`).click();
      }
      await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');
    });

    await test.step('Visualizar el carrito', async () => {
      await page.locator('[data-test="shopping-cart-link"]').click();
      await expect(page).toHaveURL(/cart\.html/);
      await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(2);
      await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
      ]);
    });

    await test.step('Completar el formulario de compra', async () => {
      await page.locator('[data-test="checkout"]').click();
      await page.locator('[data-test="firstName"]').fill(BUYER.firstName);
      await page.locator('[data-test="lastName"]').fill(BUYER.lastName);
      await page.locator('[data-test="postalCode"]').fill(BUYER.postalCode);
      await page.locator('[data-test="continue"]').click();
      await expect(page).toHaveURL(/checkout-step-two\.html/);
      await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(2);
    });

    await test.step('Finalizar la compra y validar confirmación', async () => {
      await page.locator('[data-test="finish"]').click();
      await expect(page).toHaveURL(/checkout-complete\.html/);
      // El texto en el DOM es "Thank you for your order!"; la UI lo muestra en mayúsculas por CSS.
      await expect(page.locator('[data-test="complete-header"]')).toHaveText(/thank you for your order/i);
      await page.screenshot({ path: 'test-results/confirmacion-compra.png', fullPage: true });
    });
  });
});
