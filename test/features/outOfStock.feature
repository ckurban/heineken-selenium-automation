Feature: Out of stock

  @uk @sk
  Scenario Outline: Product is out of stock for a specific warehouse
    Given a shipTo3 user is logged in
    When I search for a product <products> over product detail page
    Then the product is unavailable for purchase
    Examples:
      | products     |
      | outOfStock01 |
      | outOfStock03 |


