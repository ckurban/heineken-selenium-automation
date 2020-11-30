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

    Examples: Group 10
      | id     | userType |
      | 496120 | fr       |
      | 496128 | fr       |
      | 496171 | fr       |
      | 496557 | fr       |
      | 496641 | fr       |
      | 496717 | fr       |
      | 496840 | fr       |
      | 497004 | fr       |
      | 497200 | fr       |
      | 497295 | fr       |
      | 497424 | fr       |
      | 497529 | fr       |
      | 854136 | fr       |
      | 854424 | fr       |
      | 854522 | fr       |
      | 854582 | fr       |
      | 854810 | fr       |
      | 854849 | fr       |
      | 854955 | fr       |
      | 855153 | fr       |
      | 855169 | fr       |
      | 855221 | fr       |
      | 855399 | fr       |
      | 855600 | fr       |
      | 855654 | fr       |
      | 855710 | fr       |
      | 855794 | fr       |
      | 855854 | fr       |
      | 855867 | fr       |
      | 856116 | fr       |
      | 856198 | fr       |
      | 101920 | fr       |