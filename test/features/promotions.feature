@core @promotions
Feature: Promotions
  As a customer user
  I want to search a products
  So that I can buy them

  @uk @BTBEU-8881 @resetCartForSoldToUser @BTBEU-10766
  Scenario: Customer is able to add promotions to basket
    Given a soldTo user is logged in
    And I navigate to promotions page
    When I add items according to the promotion
    Then promotion product should be in the basket
    And I proceed to checkout with Standard delivery
    And I confirm the order
    And order confirmation page should be present
    And order number should be displayed