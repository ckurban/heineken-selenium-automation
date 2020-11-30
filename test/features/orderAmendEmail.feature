@uk @integration
Feature: Order Amend email

  @BTBEU-9373 @resetCartForSoldToUser @BTBEU-10320 @BTBEU-10597
  Scenario: Customer receives an email up on order confirmation to inform of the amendment deadline
    Given I place an order for UK
      | userType     | soldTo   |
      | amount       | 6        |
      | deliveryType | standard |
      | product      | PUK04    |
    And the order is confirmed from SAP
    Then an email is received by the customer informing them of the amend deadline
    And order history detail page is visited
    When I have placed an amended order
      | product | PUK03 |
    Then an email will be received for received status
    And the order is confirmed from SAP
    Then an email will be received for confirmation status
