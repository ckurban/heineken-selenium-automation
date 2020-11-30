@uk @deleteOrder @resetCartForSoldToUser
Feature: Order Amend

  Background:
    Given I place an order for UK
      | userType     | soldTo   |
      | amount       | 6        |
      | deliveryType | standard |
    When order history detail page is visited
    And the order status has changed to order amended
    Then I can click on the add to order button
    Then I am prompted with an option to make changes to the order
      | Do you want to make changes to your order? |
    When I click yes
    Then I will be redirected to basket page
    And I see the orange notification with 'Cancel changes' button at top of the page
    And I will see my existing item
    When I add a new item PUK03 to my basket
    Then the new item will be added to the basket

  @uk @deleteOrder @BTBEU-9371 @resetCartForSoldToUser @BTBEU-10763
  Scenario: verify total value of newly added product of amending my order
    And I see new section text as Your recently added products - 1 items
    And I increase the quantity of the newly added product by 12
    And the product should be in the cart with right product amount 12
    And the order total will only reflect the newly added item
    And the existing basket item will be disabled
   

  @uk @BTBEU-9371 @deleteOrder @resetCartForSoldToUser
  Scenario: customer removes new added products from the order review page
    When I proceed to checkout
    Then I am on order review page
    And I removed newly added items from order review page
    Then I will be redirected to basket page
    And My basket is empty
    And I will see my existing item
    And I don't see continue button on the basket page


  @uk @BTBEU-9362 @deleteOrder @resetCartForSoldToUser
  Scenario: verify Kegs component removed from order review page
    When I proceed to checkout
    And I am on order review page
    Then I don't see kegs component


  @uk @BTBEU-9906 @deleteOrder @BTBEU-9356 @resetCartForSoldToUser
  Scenario: delivery page will be skipped for order amend
    And I proceed to checkout
    And The delivery calendar is skipped
    And I am on order review page
    And I should see the delivery date same as Original Order's delivery date


  @uk @BTBEU-9356 @deleteOrder @resetCartForSoldToUser
  Scenario: progressive bar does not include delivery
    Then I should see progress bar
    And I proceed to checkout
    Then I should see progress bar
    And I confirm the amend order
    Then I should see progress bar


  @uk @BTBEU-9356  @BTBEU-9358 @deleteOrder @resetCartForSoldToUser
  Scenario: Cancel from the Order history detail Page
    When order history detail page is visited
    Then I see a Cancel button instead of add to order button
    When I click on the Cancel button from order history detail page
    Then I see a pop up with the text 'Cancel changes to your order'
      | Are you sure you want to cancel changes to this order? |
    And I see Yes And No buttons


  @uk @BTBEU-9358 @deleteOrder @resetCartForSoldToUser
  Scenario: customer select YES from the cancel button - Orange Notification
    When I click on the 'Cancel changes' button from orange notification
    Then I see a pop up with the text 'Cancel changes to your order'
      | Are you sure you want to cancel changes to this order? |
    And I see Yes And No buttons
    When I click yes
    Then I am directed to the order history detail page of the order I was amending
    And I do not have any items on the basket anymore
    And My basket is empty


  @uk @BTBEU-9358 @deleteOrder @resetCartForSoldToUser
  Scenario: customer select NO from the cancel button - Orange Notification
    When I click on the 'Cancel changes' button from orange notification
    Then I see a pop up with the text 'Cancel changes to your order'
      | Are you sure you want to cancel changes to this order? |
    And I see Yes And No buttons
    When I click No
    Then I continue to add products from the page I clicked on the cancel button


  @uk @BTBEU-9358 @deleteOrder @resetCartForSoldToUser
  Scenario: verify Cancel Changes notification & delivery date & time
    And The Orange notification persistent across the user journey at the top of the page
    And The notification includes order number, delivery date ,cut off time and cut off date








