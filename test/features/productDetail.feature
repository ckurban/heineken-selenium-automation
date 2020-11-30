Feature: Product Detail
  As a customer user
  I want to do check product detail
  So that I can see product details and purchase a product

  @sk @BTBEU-5545 @crossSell @mock
  Scenario: Customer should see cross sell product on product detail page
    Given a credit user is logged in
    When I search for a product product02 over product detail page
    Then I should see cross selling product on product detail page

  @sk @BTBEU-6606 @BTBEU-6608 @upSell
  Scenario: Customer should see up sell product on product detail page
    Given a credit user is logged in
    When I search for a product product01 over product detail page
    Then I should see up selling product on product detail page

  @sk @BTBEU-6606 @BTBEU-6608 @upSell
  Scenario: Customer should NOT see up sell product on product detail page
    Given a credit user is logged in
    When I search for a product product09 over product detail page
    Then I should not see up selling product on product detail page
    And I logout over logout button

  @sk @BTBEU-6380 @relatedProduct
  Scenario: Customer should see RELATED product on product detail page
    Given a licensed user is logged in
    When I search for a product myDiscountProduct over product detail page
    Then I should see related product on product detail page
    And The label leaflet should be clickable on product detail page
    And I logout over logout button

  @sk @BTBEU-6380 @relatedProduct
  Scenario: Customer should NOT see RELATED product on product detail page
    Given a credit user is logged in
    When I search for a product Product 1 over product detail page
    Then I should not see related product on product detail page
    And I logout over logout button
