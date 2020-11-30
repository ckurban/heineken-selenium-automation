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

    Examples: Group 5
      | id     | userType |
      | 488329 | fr       |
      | 488450 | fr       |
      | 488704 | fr       |
      | 488894 | fr       |
      | 488975 | fr       |
      | 489499 | fr       |
      | 489572 | fr       |
      | 490114 | fr       |
      | 490177 | fr       |
      | 490338 | fr       |
      | 490563 | fr       |
      | 490621 | fr       |
      | 490757 | fr       |
      | 490900 | fr       |
      | 491084 | fr       |
      | 491283 | fr       |
      | 491363 | fr       |
      | 491490 | fr       |
      | 491766 | fr       |
      | 491992 | fr       |
      | 492038 | fr       |
      | 492210 | fr       |
      | 492314 | fr       |
      | 492369 | fr       |
      | 492662 | fr       |
      | 492897 | fr       |
      | 492912 | fr       |
      | 492958 | fr       |
      | 493176 | fr       |
      | 493235 | fr       |
      | 493265 | fr       |
      | 493340 | fr       |
      | 493396 | fr       |
      | 493531 | fr       |

