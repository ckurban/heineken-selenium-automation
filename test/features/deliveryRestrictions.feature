@uk
Feature: Delivery Restrictions

  @disableDeliveryRestriction @resetCartForSoldTo
  Scenario: Product delivery restriction
    Given product delivery restriction is enabled
    And a soldToUser user is logged in
    When a deliveryRestriction01 has been added to the cart
    And I proceed to delivery page
    Then standard delivery will disabled
    When I disable the product delivery restriction mode
    Then standard delivery will be enabled

  @BTBEU-6827 @resetCartForSoldToUser @reloadSession
  Scenario Outline: Emergency delivery will be disabled for mixed Spirits, 22 gallon kegs, mixed case wine
    Given a soldTo user is logged in
    And a <product> has been added to the cart
    And change the quantity <amount>
    When I proceed to delivery page
    Then emergency delivery will disabled
    Examples:
      | product   | amount |
      | product09 | 6      |