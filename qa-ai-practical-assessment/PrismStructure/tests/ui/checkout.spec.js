const { test, expect } = require('@playwright/test');
const ProductPage = require('../pages/product.page');
const CartPage = require('../pages/cart.page');
const CheckoutPage = require('../pages/checkout.page');

test.describe('UI Checkout and Invoice', ()=>{
  test('UI-003 End-to-end purchase + invoice double confirm', async ({ page, baseURL })=>{
    await page.goto(baseURL || 'https://practicesoftwaretesting.com');
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    // add product
    await product.addFirstProductToCart();
    // open cart
    await page.goto((baseURL || 'https://practicesoftwaretesting.com') + '/cart');
    // proceed
    await cart.proceedToCheckout();
    // double confirm
    await checkout.doubleConfirm();
    // verify invoices
    await checkout.invoiceIsAccessible();

    // Check invoice list contains an invoice entry and the invoice number format
    const invoiceItem = page.locator('[data-test="invoice-item"], text=Invoice').first();
    await expect(invoiceItem).toBeVisible({ timeout: 5000 });

    // If there is an invoice id element, validate pattern like INV-12345
    const invoiceIdLocator = invoiceItem.locator('.invoice-number, .invoice-id, text=/INV-/');
    if (await invoiceIdLocator.count() > 0) {
      await expect(invoiceIdLocator).toHaveText(/INV-\d{3,}/);
    }

    // Verify total amount exists on invoice page
    const totalLocator = invoiceItem.locator('text=Total, .total-amount, [data-test="invoice-total"]');
    if (await totalLocator.count() > 0) {
      await expect(totalLocator).toBeVisible();
    }
  });
});
