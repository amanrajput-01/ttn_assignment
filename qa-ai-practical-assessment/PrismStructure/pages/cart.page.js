class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('[data-test="cart-item"]');
    this.checkoutButton = page.locator('button:has-text("Proceed to checkout")');
    this.updateQtyInput = (index) => page.locator('[data-test="cart-item"] >> nth=' + index + ' input[type="number"]');
  }

  async open() {
    await this.page.goto('/cart');
  }

  async updateQuantity(index, qty) {
    await this.updateQtyInput(index).fill(String(qty));
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = CartPage;
