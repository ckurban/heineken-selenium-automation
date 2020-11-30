@BTBEU-9414 @pricing
Feature: Pricing
  As a customer user
  I want to search a products
  So that I can product price

  @sk @BTBEU-6327 @BTBEU-5674
  Scenario Outline: Product with discount label for customer in search results
    Given a licensed user is logged in
    When I search for product <Product> over search overlay
    And I should see <DiscountType> label on the product
    And The label <DiscountType> should be clickable

    Examples:
      | Product             | DiscountType  |
      | specialOfferProduct | special offer |
      | myDiscountProduct   | my discount   |
      | leafletProduct      | leaflet       |