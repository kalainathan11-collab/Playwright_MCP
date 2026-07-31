const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { loginCredentials, product, customer } = require('../test-data/checkoutData');

test('complete a Sauce Demo purchase using POM', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Open Sauce Demo and sign in using the standard user account.
  console.log('Action: Opening Sauce Demo login page');
  await loginPage.goto();
  console.log('Action: Logging in as standard_user');
  await loginPage.login(loginCredentials.username, loginCredentials.password);

  // Confirm the user reaches the inventory page.
  console.log('Validation: Confirming the Inventory page is displayed');
  await expect(inventoryPage.inventoryTitle).toHaveText('Products');

  // Capture and print the selected product information from the inventory page.
  console.log(`Action: Capturing details for ${product.name}`);
  const selectedProduct = await inventoryPage.getProductDetails(product.name);
  expect(selectedProduct.name).toBe(product.name);
  expect(selectedProduct.price).toMatch(/^\$\d+\.\d{2}$/);
  console.log(`Product name: ${selectedProduct.name}`);
  console.log(`Product price: ${selectedProduct.price}`);

  // Add the selected product to the cart and open the cart page.
  console.log(`Action: Adding ${product.name} to the cart`);
  await inventoryPage.addProductToCart(product.name);
  console.log('Validation: Confirming the product was added to the cart');
  await expect(inventoryPage.productCard(product.name).getByRole('button', { name: 'Remove' })).toBeVisible();
  console.log('Action: Opening the cart');
  await inventoryPage.openCart();
  console.log("Test")

  // Verify the cart preserves the selected product name and price.
  console.log('Validation: Confirming the cart page is displayed');
  await expect(cartPage.cartTitle).toHaveText('Your Cart');
  const cartProduct = await cartPage.getProductDetails(product.name);
  console.log('Validation: Comparing the cart product name and price');
  expect(cartProduct.name).toBe(selectedProduct.name);
  expect(cartProduct.price).toBe(selectedProduct.price);

  // Start checkout and provide the customer information.
  console.log('Action: Starting checkout');
  await cartPage.checkout();
  console.log('Validation: Confirming the checkout information form is displayed');
  await expect(checkoutPage.firstNameInput).toBeVisible();
  console.log('Action: Entering checkout details');
  await checkoutPage.enterCustomerDetails(customer);
  console.log('Action: Continuing to the checkout overview');
  await checkoutPage.continue();

  // Verify the checkout overview contains the original product details.
  console.log('Validation: Comparing the checkout overview product name and price');
  const overviewProduct = await checkoutPage.getOverviewProductDetails(product.name);
  expect(overviewProduct.name).toBe(selectedProduct.name);
  expect(overviewProduct.price).toBe(selectedProduct.price);

  // Finish the purchase and validate the order confirmation message.
  console.log('Action: Finishing the order');
  await checkoutPage.finish();
  console.log('Validation: Confirming successful order completion');
  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  console.log('Result: Order completed successfully');
});