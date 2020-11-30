@performanceFr
Feature: THIS TEMPORARY FEATURE TO IDENTIFY VALID USERS FOR PERFORMANCE TESTING
  As a new user
  I want to add and buy some products
  So that I can buy them

  Scenario Outline: Buy a product and go to a checkout
    Given I unblock the blocked IP
    And I am <userType> customer on Heineken login site
    And I enter customer <id> and password 12341234 on FR
    And Cart is empty for <id> user
    When I search and add a available product with 1 over results page
    And I proceed to checkout with standard delivery
    And I confirm the order
    Then order confirmation page should be present
    And order number should be displayed

    Examples: Group 8
      | id     | userType |
      | 478796 | fr       |
      | 479094 | fr       |
      | 479205 | fr       |
      | 479209 | fr       |
      | 479379 | fr       |
      | 479634 | fr       |
      | 479723 | fr       |
      | 479856 | fr       |
      | 485533 | fr       |
      | 485604 | fr       |
      | 485854 | fr       |
      | 486004 | fr       |
      | 486134 | fr       |
      | 486177 | fr       |
      | 486371 | fr       |
      | 486508 | fr       |
      | 486690 | fr       |
      | 486971 | fr       |
      | 487011 | fr       |
      | 487214 | fr       |
      | 487272 | fr       |
      | 487299 | fr       |
      | 487555 | fr       |
      | 487746 | fr       |
      | 487894 | fr       |
      | 487970 | fr       |
      | 484764 | fr       |
      | 485008 | fr       |
      | 485215 | fr       |
      | 485388 | fr       |
      | 485533 | fr       |
      | 485604 | fr       |
      | 485854 | fr       |
      | 486004 | fr       |