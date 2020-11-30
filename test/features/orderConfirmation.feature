Feature: Order Confirmation

  @uk @BTBEU-8719
  Scenario: Order confirmation will display the total price for the order
    Given Hides prices is set to false
    When I place an order for UK
      | userType     | soldto1_manager |
      | amount       | 6               |
      | deliveryType | standard        |
      | hiddenPrices | false           |
    Then the order total will be displayed on the order confirmation page
    And order number should be displayed
    And delivery date will be displayed

  @uk @BTBEU-8719 @setHidePricesToFalse @BTBEU-10737
  Scenario: Order confirmation will not display the total price for the order
    Given Hide prices is set to true
    When I place an order for UK
      | userType     | soldto1_manager |
      | amount       | 6               |
      | deliveryType | standard        |
      | hiddenPrices | true            |
    Then I should not see prices on the order confirmation page

  @uk @BTBEU-10703 @resetCartForSoldToUser @integration
  Scenario: As a customer when my order is confirmed I see an order confirmation status
    Given I place an order for UK
      | userType     | soldTo   |
      | amount       | 6        |
      | deliveryType | standard |
    When the order is confirmed from SAP
    Then verify that the order status has changed to COMPLETED
    And order history detail page is visited
    And the order confirmed will be be displayed

  @uk @BTBEU-10318 @resetCartForSoldToUser
  Scenario: Amended order number will be the same as the original order and new label will be displayed for the new order
    Given I place an order for UK
      | userType     | soldTo   |
      | amount       | 6        |
      | deliveryType | standard |
    And the order is confirmed from SAP
    And order history detail page is visited
    When I have placed an amended order
      | product | PUK03 |
    Then the recently added products will be displayed with a new label
    And then the original order will be displayed separately
    And the order number will be the same as the original order number
