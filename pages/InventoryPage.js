class InventoryPage {
  constructor(page) {
    this.page = page;
    this.inventoryTitle = page.locator('[data-test="title"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  productCard(productName) {
    return this.page.locator('.inventory_item').filter({
      has: this.page.getByRole('link', { name: productName }),
    });
  }

  async getProductDetails(productName) {
    const productCard = this.productCard(productName);
    return {
      name: await productCard.locator('.inventory_item_name').textContent(),
      price: await productCard.locator('.inventory_item_price').textContent(),
    };
  }

  async addProductToCart(productName) {
    await this.productCard(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = { InventoryPage };