Feature: Order History

  @uk @BTBEU-9320 @resetCartForSoldToUser
  Scenario Outline: As a user when I am on the Order History Detail Page I see details about my previous order
    Given I place an order for UK
      | userType     | soldTo   |
      | amount       | <qty>    |
      | deliveryType | standard |
    When order history detail page is visited
    Then the order date will be displayed
    And the delivery date will be displayed
    And the order number will be de displayed
    And the <status> will be be displayed
    And the <product> will be displayed with the <qty> ordered
    And the <total> amount will be displayed
    When the order status has changed to order amended
    And I can click on the add to order button
    Then I am prompted with an option to make changes to the order
      | Do you want to make changes to your order? |
    Examples:
      | status         | product | qty | total |
      | order received | PUK01   | 6   | 32.33 |


  @uk @deleteOrder @BTBEU-9906 @resetCartForSoldToUser
  Scenario Outline: Customer can see amended orders from order history component on Dashboard,Order History Overview,Account Summary
    Given I place an order for UK
      | userType     | soldTo   |
      | amount       | 6        |
      | deliveryType | standard |
    When order history detail page is visited
    And the order status has changed to order amended
    Then I can see order amended content with cutoff date and time
    And I navigated to the <page> page
    Then I can see order amended notification including cutoff date and time
    Examples:
      | page                  |
      | dashBoard             |
      | orderHistory Overview |
      | MyAccount             |


  @uk @BTBEU-9898 @integration
  Scenario: As a customer I want to see on my order history detail page if an item is being rejected
    Given I place an order for UK
      | userType     | soldTo   |
      | amount       | 6        |
      | deliveryType | standard |
    When SAP have rejected the order
    And order history detail page is visited
    Then the order item will display Rejected


  @uk @BTBEU-10765 @resetCartForSoldToUser @deleteOrder @integration
  Scenario Outline: Items added offline from SAP
    Given I place an order for UK
      | userType     | soldTo   |
      | amount       | 6        |
      | deliveryType | standard |
    When SAP send an offline update to the order
    And order history detail page is visited
    Then the order history detail page updated with <new_item> item
    And <new_item> item displayed with quantity <qty>, price <entry_price>, name <product_name>
    Then I see a link to product detail page
    And I see total amount as <total_value> updated
    Examples:
      | new_item | qty | total_value| entry_price | product_name|
      | PUK06    |  6  |  £14.00    | £6.49       | UK RED WINE |

  @uk @BTBEU-10749 @resetCartForSoldToUser @integration
  Scenario: As Hybris I receive I receive updates from order history interface regarding the delivery dates
    Given I place an order for UK
      | userType     | soldTo   |
      | amount       | 6        |
      | deliveryType | standard |
    When SAP send a modified deliveryType via the orderHistoryInterface
    And order history detail page is visited
    And I see the updated delivery price as £30.00
    And the order delivery type will be updated to emergency-huk







