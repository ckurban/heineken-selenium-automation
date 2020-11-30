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

    Examples: Group 9
      | id     | userType |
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
      | 487964 | fr       |
      | 488158 | fr       |
      | 493785 | fr       |
      | 493903 | fr       |
      | 494003 | fr       |
      | 494052 | fr       |
      | 494161 | fr       |
      | 494300 | fr       |
      | 494468 | fr       |
      | 494668 | fr       |
      | 494722 | fr       |
      | 494789 | fr       |
      | 494881 | fr       |
      | 494932 | fr       |
      | 494960 | fr       |
      | 495062 | fr       |
      | 495109 | fr       |
      | 495214 | fr       |
      | 495879 | fr       |
      | 495965 | fr       |