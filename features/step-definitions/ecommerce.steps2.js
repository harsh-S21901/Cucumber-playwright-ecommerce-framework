const { Given, When, Then, And } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");
const users = require("../../test-data/users.json");

// scenario 1
Given("I open the Sauce Demo login page", async function () {
  await this.page.goto("https://www.saucedemo.com/");
});

When("I log in with valid credentials", async function () {
  await this.loginPage.login(users[0].username, users[0].password);
});

Then("I save the authenticated browser state", async function () {
  await this.page.context().storageState({ path: "storageState.json" });
});

// scenario 2
Given("I am logged in as a standard user", async function () {
  await this.page.goto("https://www.saucedemo.com/");
  await this.loginPage.login(users[0].username, users[0].password);
  await expect(this.page.locator(".title")).toHaveText("Products");
});

When("I add {string} to the cart", async function (product) {
  await this.cartPage.addToCart(product);
});

When("I open the cart", async function () {
  await this.cartPage.openCart();
});

Then("I should see {string} in the cart", async function (product) {
  await this.cartPage.verifyProductInCart(product);
});

// scenario 3

Given("I am on the products page", async function () {
  await this.page.goto("https://www.saucedemo.com/inventory.html");
  await this.loginPage.login(users[0].username, users[0].password);
});
When("I start checkout", async function () {
  await this.checkoutPage.startCheckout();
});
When("I enter checkout details", async function (dataTable) {
  const { firstName, lastName, postalCode } = dataTable.hashes()[0];
  await this.checkoutPage.checkout(firstName, lastName, postalCode);
});
When("I finish the order", async function () {
  await this.checkoutPage.finishOrder();
});
Then("I should see the order confirmation", async function () {
  await this.checkoutPage.verifyOrderConfirmed();
});

// scenario 4
When(
  "I log in with username {string} and password {string}",
  async function (string, string2) {
    await this.loginPage.login(string, string2);
  }
);
Then("I should see the products page", async function () {
  await expect(this.page.locator(".title")).toHaveText("Products");
});
Then("I should see a login error containing {string}", async function (string) {
  await expect(this.page.getByText(string)).toBeVisible();
});
