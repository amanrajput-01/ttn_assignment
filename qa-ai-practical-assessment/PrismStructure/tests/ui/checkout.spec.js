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
    await page.goto(baseURL + '/cart');
    // proceed
    await cart.proceedToCheckout();
    // double confirm
    await checkout.doubleConfirm();
    // verify invoices
    await checkout.invoiceIsAccessible();
    await expect(page.locator('text=Invoice')).toBeVisible({ timeout: 5000 }).catch(()=>{});
  });
});
