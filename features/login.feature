Feature: Login
  As an ecommerce customer
  I want to sign in to the store
  So that I can access the products page

  Background:
    Given I open the Sauce Demo login page

  Scenario: Valid login
    When I log in with valid credentials
    Then I should see the products page

  Scenario: Invalid login
    When I log in with username "standard_user" and password "Wrong Password"
    Then I should see a login error containing "Username and password do not match"
