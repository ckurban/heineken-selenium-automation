@basket @core
Feature:Basket
  As a new user
  I want to add products to my basket
  So that I can buy them

  @uk @resetCartForShipToUser
  Scenario: Add products to the cart over the category page
    Given a shipTo user is logged in
    When I navigate to product category page
    And I add first product to cart over the product category page
    And I go to the basket from product category page
    Then the product should be in the cart

  @uk @resetCartForShipToUser
  Scenario: Add products to cart over product detail page
    Given a shipTo user is logged in
    When I search and add product01 product over product detail page
    Then the product should be in the cart

  @resetCartForShipToUser @uk
  Scenario: Add products to cart over search overlay
    Given a shipTo user is logged in
    When I search and add product01 product over product detail page
    Then the product should be in the cart with right product code

  @resetCartForShipToUser
  Scenario Outline: Quick add from order review page
    Given a shipTo user is logged in
    And I search and add a product01 with amount over results page
    When I search for product <ProductCode> over Quick Add and attempt to add to basket
    Then the products should be in the cart with the correct product codes
  @uk
    Examples:
      | ProductCode |
      | PUK03       |
  @sk
    Examples:
      | ProductCode |
      | PSK03       |

  @sk @BTBEU-5543 @resetCartForCreditUser @reloadSession
  Scenario: Add Empty Crate to cart over search overlay
    Given a credit user is logged in
    When I search for product emptyCrate over search overlay
    And I attempt to add to the basket
    Then the product should be in the cart with right product code

  @sk @BTBEU-5543 @resetCartForCreditUser
  Scenario: Add Empty Crate to cart over product detail page
    Given a credit user is logged in
    When I search for a product emptyCrate over product detail page
    And I add a product with amount 5 over product detail page
    And I click on Go to basket button on pop up window
    Then the product should be in the cart with right product code
    And the product should be in the cart with right product amount 5

  @sk @BTBEU-5543 @resetCartForCreditUser
  Scenario: Add Empty Crate to cart over search results page
    Given a credit user is logged in
    When I search for a product emptyCrate over search results page
    And I add a product with amount 5 over search results page
    And I click on Go to basket button on pop up window
    Then the product should be in the cart with right product code
    And the product should be in the cart with right product amount 5

  @sk @BTBEU-5288 @BTBEU-6359 @resetCartForCreditUser
  Scenario: Credit customer = true should be able to choose with Cash or Invoice
    Given a credit user is logged in
    When I search for a product emptyCrate over product detail page
    And I add a product with amount 5 over product detail page
    And I click on Go to basket button on pop up window
    Then I should see Cash and Invoice payment types
    And The Cash button has a tool tip
    And Continue button is disabled
    And I select Cash payment type
    And I select Invoice payment type
    And I logout over logout button

  @sk @BTBEU-5288 @resetCartForNonCreditUser @reloadSession
  Scenario: Credit customer = false (Cash customer) should NOT be able to pay on basket page
    Given a nonCredit user is logged in
    When I search for a product emptyCrate over product detail page
    And I add a product with amount 5 over product detail page
    And I click on Go to basket button on pop up window
    Then I should not see any payment types
    And Continue button is enabled


