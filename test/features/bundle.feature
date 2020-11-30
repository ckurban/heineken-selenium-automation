@core @bundle
Feature: Bundles
  A customer is able to use functionality of bundle products

  @uk @resetCartForSoldToUser
  Scenario Outline: Customer orders bundle products
    Given a soldTo user is logged in
    And I go to the bundles products category by clicking on bundle products on search results page
    When I add first bundle product to cart over the product category page
    Then bundles notification message should be displayed
    And I proceed to checkout by selecting <deliveryType> delivery with 102 product items
    And I confirm the order
    And order confirmation page should be present
    And order number should be displayed
    Examples:
      | deliveryType |
      | standard     |
