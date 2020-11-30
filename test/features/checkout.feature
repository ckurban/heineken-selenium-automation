@core @checkout
Feature:Checkout
  As a new user
  I want to add and buy some products
  So that I can buy them

  @uk @fr @BTBEU-8719 @resetCartForShipToUser @smoke
  Scenario: Buy a product and go to a checkout as a HNK user
    Given a shipTo user is logged in
    When a product03 has been added to the cart
    And I proceed to checkout with standard delivery
    And I confirm the order
    Then order confirmation page should be present
    And order number should be displayed
    And I can confirm an email has been received

  @spb
  Scenario: Buy a product and go to checkout as SPB user
    Given a spb user is logged in
    When a product03 has been added to the cart
    And I proceed to checkout with standard delivery
    And I confirm the order
    Then order confirmation page should be present
    And order number should be displayed
    And I can confirm an email has been received

  @sk @BTBEU-5280 @BTBEU-5665 @BTBEU-6499 @resetCartForCreditUser
  Scenario Outline: Add products without RPM
    Given a credit user is logged in
    When I search for a product <productType1> over product detail page
    And I add a product with amount <quantity1> over product detail page
    And I click on Continue shopping button on pop up window
    And I search for a product <productType2> over product detail page
    And I add a product with amount <quantity2> over product detail page
    And I click on Go to basket button on pop up window
    Then I should see Subtotal value
    And I should see Total without RPM value
    And I should see Total with RPM value
    And I should see Total with RPM value is equal to Total without RPM value
    And I select Invoice payment type
    And I proceed to checkout with standard delivery
    And I confirm the order
    And order number should be displayed
    And I can confirm an email has been received
    Examples:
      | productType1 | quantity1 | productType2 | quantity2 |
      | product01    | 3         | product02    | 4         |

  @sk @BTBEU-5280 @BTBEU-5665 @resetCartForCreditUser
  Scenario Outline: Add Empty Crates
    Given a credit user is logged in
    When I search for a product <productType1> over product detail page
    And I add a product with amount <quantity1> over product detail page
    And I click on Continue shopping button on pop up window
    And I search for a product <productType2> over product detail page
    And I add a product with amount <quantity2> over product detail page
    And I click on Go to basket button on pop up window
    Then I should see Subtotal value
    And I should see Total without RPM value
    And I should see Total with RPM value
    And I should see Total with RPM value is equal to Total without RPM value
    And I select Invoice payment type
    And I proceed to checkout with standard delivery
    And I confirm the order
    Examples:
      | productType1 | quantity1 | productType2 | quantity2 |
      | crate01      | 1         | crate02      | 2         |

  @sk @BTBEU-5280 @BTBEU-5665 @resetCartForCreditUser
  Scenario Outline: Add products with RPM
    Given a credit user is logged in
    When I search for a product <productType1> over product detail page
    And I add a product with amount <quantity1> over product detail page
    And I click on Continue shopping button on pop up window
    And I search for a product <productType2> over product detail page
    And I add a product with amount <quantity2> over product detail page
    And I click on Go to basket button on pop up window
    Then I should see Subtotal value
    And I should see Total without RPM value
    And I should see Total with RPM value
    And I should see Total with RPM value is greater than Total without RPM value
    And I select Invoice payment type
    And I proceed to checkout with standard delivery
    And I confirm the order
    Examples:
      | productType1 | quantity1 | productType2 | quantity2 |
      | product03    | 5         | product04    | 6         |

  @sk @BTBEU-5280 @BTBEU-5665 @resetCartForCreditUser
  Scenario Outline: Add Mixed Products
    Given a credit user is logged in
    When I search for a product <productType1> over product detail page
    And I add a product with amount <quantity1> over product detail page
    And I click on Continue shopping button on pop up window
    And I search for a product <productType2> over product detail page
    And I add a product with amount <quantity2> over product detail page
    And I click on Continue shopping button on pop up window
    When I search for a product <productType3> over product detail page
    And I add a product with amount <quantity3> over product detail page
    And I click on Continue shopping button on pop up window
    And I search for a product <productType4> over product detail page
    And I add a product with amount <quantity4> over product detail page
    And I click on Continue shopping button on pop up window
    When I search for a product <productType5> over product detail page
    And I add a product with amount <quantity5> over product detail page
    And I click on Continue shopping button on pop up window
    And I search for a product <productType6> over product detail page
    And I add a product with amount <quantity6> over product detail page
    And I click on Go to basket button on pop up window
    Then I should see Subtotal value
#    And I should see VAT value greater than zero
    And I should see Total without RPM value
    And I should see Total with RPM value
    And I should see Total with RPM value is greater than Total without RPM value
    And I select Invoice payment type
    And I proceed to checkout with standard delivery
    And I confirm the order
    Examples:
      | productType1 | quantity1 | productType2 | quantity2 | productType3 | quantity3 | productType4 | quantity4 | productType5 | quantity5 | productType6 | quantity6 |
      | product01    | 3         | product02    | 3         | product03    | 3         | product04    | 3         | crate01      | 3         | crate02      | 3         |

  @sk @BTBEU-5611 @BTBEU-6500 @resetCartForShipToUser
  Scenario: I am returning empty packaging
    Given a shipTo user is logged in
    When I search and add a product01 with amount over results page
    And I select Invoice payment type
    And I proceed to checkout with Standard delivery
    And The default quantity of empty kegs quantity spinner should be zero
    And The default quantity of crates quantity spinner should be zero
    And I enter 5 returning items of empty kegs
    And I enter 3 returning items of crates
    And I confirm the order
    Then order confirmation page should be present
    And order number should be displayed

  @sk @BTBEU-5611 @BTBEU-6500 @resetCartForShipToUser
  Scenario: I am NOT returning empty packaging
    Given a shipTo user is logged in
    When I search and add a product01 with amount over results page
    And I select Invoice payment type
    And I proceed to checkout with Standard delivery
    And The default quantity of empty kegs quantity spinner should be zero
    And The default quantity of crates quantity spinner should be zero
    And I confirm the order
    Then order confirmation page should be present
    And order number should be displayed

  @uk @BTBEU-7431 @BTBEU-8335 @defect @BTBEU-9024
  Scenario Outline: Prices in back office will include emergency price
    Given emergency cutoff time set to future date
    And a shipTo user is logged in
    When I search and add a product01 with amount over results page
    And I proceed to checkout with <deliveryType> delivery
    And I confirm the order
    Then order confirmation page should be present
    And order number should be displayed
    And the emergency <deliveryCost> will be added to the <total> cost
    Examples:
      | deliveryType | deliveryCost | total |
      | emergency    | 100.0        | 249.7 |