@BTBEU-9414 @pricing
Feature: Pricing
  As a customer user
  I want to search a products
  So that I can product price

  @sk @BTBEU-6327 @BTBEU-5674
  Scenario Outline: Discount Label over Order Template Search
    Given a licensed user is logged in
    And I am on the order template overview page
    When I create order template page
    Then I should be redirected to the newly created order template page
    When I add product <Product> to the order template
    And I should see <DiscountType> label on the product
    And The label <DiscountType> should be clickable
    And I am on the order template overview page
    And I delete order template page

    Examples:
      | Product             | DiscountType  |
      | specialOfferProduct | special offer |
      | myDiscountProduct   | my discount   |
      | leafletProduct      | leaflet       |