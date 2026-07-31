class CartPage {
  constructor(page) {
    this.page = page;
    this.cartTitle = page.locator('[data-test="title"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  cartItem(productName) {
    return this.page.locator('.cart_item').filter({
      has: this.page.getByText(productName, { exact: true }),
    });
  }

  async getProductDetails(productName) {
    const cartItem = this.cartItem(productName);
    return {
      name: await cartItem.locator('.inventory_item_name').textContent(),
      price: await cartItem.locator('.inventory_item_price').textContent(),
      //test1
      //test2
    };
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };