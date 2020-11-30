Feature: Delivery page
  As a customer user
  I want to see which days available for delivery
  So I can select an available day to get my products

  @sk @BTBEU-5287 @resetCartForCreditUser
  Scenario: Customer can choose between 2 Standard delivery dates only
    Given a credit user is logged in
    And I search and add a product01 with amount over results page
    And I select Cash payment type
    When I proceed to delivery page
    Then I should see only Standard Delivery Dates
    And The first date is selected by default
    And I can select one of them
    And I should not see Emergency delivery Dates
    And I should not see Off day delivery Dates
    And I should not see Non Delivery Dates

  @uk @includeDelivery @resetCartForSoldToUser
  Scenario Outline: Wholesale customers see Notification that Off-day/Same-day charges do not apply
    Given I am a customer who has been excluded from a delivery charge
    And a soldTo user is logged in
    When a product03 has been added to the cart
    And I proceed to delivery page
    Then I do not see any delivery fees for <days>
    Examples:
      | days    |
      | offday  |
      | sameday |