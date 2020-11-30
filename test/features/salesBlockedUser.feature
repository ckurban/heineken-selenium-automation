@core @salesBlocked
Feature: Sales blocked customer
  As a sales blocked user
  I want to try to add and purchase some products
  So that I can try to check if I have restriction

  @uk
  Scenario: A sales blocked customer has special restrictions
    Given I am logged in as Blocked user
    When I search for product Heineken over search overlay
    And I attempt to add to the basket
    Then I should see warning message

  @fr
  Scenario: A sales blocked customer has special restrictions
    When I am logged in as Blocked user
    Then I should see warning message

  @fr
  Scenario: A sales blocked customer has special restrictions
    Given I am logged in as Blocked user
    When I search for product Heineken over search overlay
    And I attempt to add to the basket
    Then I should see prompt with warning message

