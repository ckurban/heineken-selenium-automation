Feature: Order Review
  As a customer user
  I want to buy a product and check if there
  So that I can see product details and purchase a product

  @sk @resetCartForCreditUser @wip
  Scenario: Customer should see cross sell product on product detail page
    Given a credit user is logged in
    When I search and add a product02 with amount over results page
    And I select Invoice payment type
    And I proceed to checkout with Standard delivery
    Then I should see alternative product on order review page

  @uk @BTBEU-9149 @resetCartForCashOnCardCustomer
  Scenario: Pay Using Debit/Credit Card option is displayed
    Given a cashOnCardCustomer user is logged in
    When a product03 has been added to the cart
    And I proceed to checkout with standard delivery
    Then I see a Pay Using Debit/Credit Card button instead of Confirm Order Button

  @uk @BTBEU-10172 @resetCartForSoldToUser
  Scenario: As a customer I want to see more options on the empty kegs so I can submit the correct empty kegs on my order
    Given a soldTo user is logged in
    And a keg01 has been added to the cart
    And I proceed to checkout with standard delivery
    When a value is entered for the keglines
    And I confirm the order
    Then the kegline values will persist in the backoffice

