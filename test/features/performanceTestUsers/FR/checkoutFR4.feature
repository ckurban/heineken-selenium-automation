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

    Examples: Group 4
      | id     | userType |
      | 487964 | fr       |
      | 488158 | fr       |
      | 488329 | fr       |
      | 497747 | fr       |
      | 497757 | fr       |
      | 497806 | fr       |
      | 497827 | fr       |
      | 497878 | fr       |
      | 497966 | fr       |
      | 497976 | fr       |
      | 498064 | fr       |
      | 498375 | fr       |
      | 498535 | fr       |
      | 498653 | fr       |
      | 498745 | fr       |
      | 498835 | fr       |
      | 498867 | fr       |
      | 498989 | fr       |
      | 499032 | fr       |
      | 499148 | fr       |
      | 499202 | fr       |
      | 499334 | fr       |
      | 499431 | fr       |
      | 499459 | fr       |
      | 483223 | fr       |
      | 483275 | fr       |
      | 483540 | fr       |
      | 483557 | fr       |
      | 483791 | fr       |
      | 483852 | fr       |
      | 483999 | fr       |
      | 484040 | fr       |
      | 484503 | fr       |
      | 484699 | fr       |


