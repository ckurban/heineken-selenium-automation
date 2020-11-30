@uk @integration
Feature: Order Amend SAP integration

  Background:
    Given I place an order for UK
      | userType     | soldTo   |
      | amount       | 6        |
      | deliveryType | standard |
      | product      | PUK04    |
    And the order is confirmed from SAP
    And order history detail page is visited
    When I have placed an amended order
      | product | PUK03 |
    And the order is confirmed from SAP
    And order history detail page is visited

  @BTBEU-10191 @resetCartForSoldToUser
  Scenario: Amended orders will show a new label and order will be combined after order history/order submit has run
    Then I will see a new label on the newly added item
    When SAP order history interface has run for the amended order
      | product 1 | PUK04 |
      | product 2 | PUK03 |
    Then the order line items will be combined

  @BTBEU-10864 @resetCartForSoldToUser
  Scenario: Prices will display as zero when order history interface send zero prices
    When SAP sends zero prices via the order history interface
    And order history detail page is visited
    Then the prices will display as zero