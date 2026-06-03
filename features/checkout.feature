Feature: Checkout
  As an ecommerce customer
  I want to complete checkout
  So that I can place an order

  @authenticated
  Scenario: User can checkout
    Given I am on the products page
    When I add "Sauce Labs Bike Light" to the cart
    And I open the cart
    Then I should see "Sauce Labs Bike Light" in the cart
    When I start checkout
    And I enter checkout details
      | firstName | lastName | postalCode |
      | test      | test     | 1111       |
    And I finish the order
    Then I should see the order confirmation
