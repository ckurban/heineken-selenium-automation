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

    Examples: Group 6
      | id     | userType |
      | 497738 | fr       |
      | 499652 | fr       |
      | 499807 | fr       |
      | 499873 | fr       |
      | 499993 | fr       |
      | 850024 | fr       |
      | 850175 | fr       |
      | 850292 | fr       |
      | 850428 | fr       |
      | 850570 | fr       |
      | 850615 | fr       |
      | 850643 | fr       |
      | 850739 | fr       |
      | 850840 | fr       |
      | 850966 | fr       |
      | 851004 | fr       |
      | 851245 | fr       |
      | 851876 | fr       |
      | 851940 | fr       |
      | 852093 | fr       |
      | 852373 | fr       |
      | 852509 | fr       |
      | 852850 | fr       |
      | 852903 | fr       |
      | 852987 | fr       |
      | 853116 | fr       |
      | 853157 | fr       |
      | 853278 | fr       |
      | 853390 | fr       |
      | 853476 | fr       |
      | 853547 | fr       |
      | 853647 | fr       |
      | 853785 | fr       |
      | 854102 | fr       |


