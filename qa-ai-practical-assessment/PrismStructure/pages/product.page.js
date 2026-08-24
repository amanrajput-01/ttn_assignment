class ProductPage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator('input[placeholder="Search"]');
    this.productList = page.locator('[data-test="product-item"]');
    this.firstProduct = page.locator('[data-test="product-item"] >> nth=0');
    this.addToCartButton = page.locator('button:has-text("Add to cart")');
  }

  async addFirstProductToCart() {
    await this.firstProduct.waitFor({ state: 'visible', timeout: 5000 });
    await this.firstProduct.locator('button:has-text("Add to cart")').click();
  }
}

module.exports = ProductPage;
