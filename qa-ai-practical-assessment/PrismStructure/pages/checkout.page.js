class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.confirmButton = page.locator('button:has-text("Confirm")');
    this.invoiceLink = page.locator('a:has-text("My Invoices")');
  }

  async doubleConfirm() {
    await this.confirmButton.click();
    // small wait to allow state update
    await this.page.waitForTimeout(500);
    await this.confirmButton.click();
  }

  async invoiceIsAccessible() {
    await this.invoiceLink.click();
    await this.page.waitForURL(/invoices|invoice/, { timeout: 5000 });
  }
}

module.exports = CheckoutPage;
