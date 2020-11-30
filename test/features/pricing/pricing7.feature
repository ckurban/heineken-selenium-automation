@BTBEU-9414 @pricing
Feature: Pricing
  As a customer user
  I want to search a products
  So that I can product price

  @sk @BTBEU-5673
  Scenario Outline: No Discounts label on Product Detail Page (PDP)
    Given a nonLicensed user is logged in
    When I search for a product <Product> over product detail page
    And I should not see special offer label on the product
    And I should not see my discount label on the product
    And I should not see leaflet label on the product
    And I logout over logout button

    Examples:
      | Product      |
      | automation01 |
      | automation02 |
      | automation03 |