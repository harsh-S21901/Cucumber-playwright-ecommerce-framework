Feature: Authentication state
  I want to save an authenticated browser state
  So that selected scenarios can skip repeated UI login

  Scenario: Login and save state
    Given I open the Sauce Demo login page
    When I log in with valid credentials
    Then I save the authenticated browser state
