@core @search
Feature: Search
  As a customer user
  I want to search a products
  So that I can buy them

  @uk @fr @sk @smoke
  Scenario: Search for a product
    Given a soldTo user is logged in
    When I search for product Heineken over search overlay
    Then I should see list of products on dashboard page

  @uk
  Scenario: Search for a product by clicking the Search button
    Given a soldTo user is logged in
    When I search for product product03 over search overlay
    And I click Search button
    Then I should see the product product03 on dashboard page

  @uk
  Scenario: Search boosts
    Given a soldTo user is logged in
    When I search for product Heineken over search overlay
    Then I should only see search results pertaining to heineken