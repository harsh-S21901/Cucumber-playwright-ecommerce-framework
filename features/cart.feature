Feature: Cart
  As an ecommerce customer
  I want to add products to my cart
  So that I can review them before checkout

  Scenario: User can add product to cart and verify it in cart
    Given I am logged in as a standard user
    When I add "Sauce Labs Bike Light" to the cart
    And I open the cart
    Then I should see "Sauce Labs Bike Light" in the cart
