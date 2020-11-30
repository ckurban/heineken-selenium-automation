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

    Examples: Group 2
      | id     | userType |
      | 470971 | fr       |
      | 471099 | fr       |
      | 471193 | fr       |
      | 471290 | fr       |
      | 471590 | fr       |
      | 471635 | fr       |
      | 472079 | fr       |
      | 472228 | fr       |
      | 473006 | fr       |
      | 473066 | fr       |
      | 473098 | fr       |
      | 473262 | fr       |
      | 473412 | fr       |
      | 468402 | fr       |
      | 469162 | fr       |
      | 469271 | fr       |
      | 469326 | fr       |
      | 469504 | fr       |
      | 469692 | fr       |
      | 469860 | fr       |
      | 470095 | fr       |
      | 470169 | fr       |
      | 470677 | fr       |
      | 470971 | fr       |
      | 471099 | fr       |
      | 471290 | fr       |
      | 471635 | fr       |
      | 472221 | fr       |
      | 473006 | fr       |
      | 473098 | fr       |
      | 473262 | fr       |
      | 473412 | fr       |
      | 473683 | fr       |
      | 474172 | fr       |


