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

    Examples: Group 7
      | id     | userType |
      | 469146 | fr       |
      | 469162 | fr       |
      | 469271 | fr       |
      | 469326 | fr       |
      | 469504 | fr       |
      | 469637 | fr       |
      | 469760 | fr       |
      | 469860 | fr       |
      | 469862 | fr       |
      | 470095 | fr       |
      | 470125 | fr       |
      | 470169 | fr       |
      | 470473 | fr       |
      | 470677 | fr       |
      | 470893 | fr       |
      | 474301 | fr       |
      | 474454 | fr       |
      | 474806 | fr       |
      | 475051 | fr       |
      | 475294 | fr       |
      | 475775 | fr       |
      | 475802 | fr       |
      | 475849 | fr       |
      | 476105 | fr       |
      | 476209 | fr       |
      | 476463 | fr       |
      | 476771 | fr       |
      | 476956 | fr       |
      | 477038 | fr       |
      | 477140 | fr       |
      | 477350 | fr       |
      | 477718 | fr       |
      | 477750 | fr       |
      | 478511 | fr       |