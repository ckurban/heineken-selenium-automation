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

    Examples: Group 3
      | id     | userType |
      | 480187 | fr       |
      | 480039 | fr       |
      | 480568 | fr       |
      | 480921 | fr       |
      | 481145 | fr       |
      | 481287 | fr       |
      | 481499 | fr       |
      | 481642 | fr       |
      | 481647 | fr       |
      | 481747 | fr       |
      | 481770 | fr       |
      | 481907 | fr       |
      | 481937 | fr       |
      | 481981 | fr       |
      | 482276 | fr       |
      | 482517 | fr       |
      | 482800 | fr       |
      | 482880 | fr       |
      | 483053 | fr       |
      | 483210 | fr       |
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
      | 484764 | fr       |
      | 485008 | fr       |
      | 485215 | fr       |
      | 485388 | fr       |


