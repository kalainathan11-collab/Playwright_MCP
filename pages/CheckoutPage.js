class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
  }

  overviewItem(productName) {
    return this.page.locator('.cart_item').filter({
      has: this.page.getByText(productName, { exact: true }),
    });
  }

  async enterCustomerDetails({ firstName, lastName, postalCode }) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continue() {
    await this.continueButton.click();
  }

  async getOverviewProductDetails(productName) {
    const overviewItem = this.overviewItem(productName);
    return {
      name: await overviewItem.locator('.inventory_item_name').textContent(),
      price: await overviewItem.locator('.inventory_item_price').textContent(),
    };
  }

  async finish() {
    await this.finishButton.click();
  }
}

module.exports = { CheckoutPage };