@BTBEU-9414 @pricing
Feature: Pricing
  As a customer user
  I want to search a products
  So that I can product price

  @sk @BTBEU-5672 @BTBEU-5674
  Scenario Outline: Discounts label on Products List Page (PLP)
    Given a licensed user is logged in
    When I search for a product <Product> over search results page
    And I should see <DiscountType> label on the product
    And The label <DiscountType> should be clickable
    And I logout over logout button

    Examples:
      | Product             | DiscountType  |
      | specialOfferProduct | special offer |
      | myDiscountProduct   | my discount   |
      | leafletProduct      | leaflet       |


