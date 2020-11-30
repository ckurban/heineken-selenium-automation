@uk @BTBEU-10750
Feature: Credit Limit for Amending orders

  Background:
    Given I am logged in as Group user
    And I approve all existing orders if any exist
    And I am on My credit limits page
    And I delete credit limit if any exist for a soldTo
    When I set a credit limit per order for a soldTo
    Then I should receive a success notification
    And I should see newly created credit limit in My credit limits page
    And I logout over logout button
    Given I place an order for UK
      | userType     | soldTo   |
      | amount       | 1        |
      | deliveryType | standard |
      | product      | PUK04    |
    And the order is confirmed from SAP
    And order history detail page is visited
    When I have placed an amended order
      | product | PUK03 |
      | amount  | 12    |
    And order history detail page is visited
    Then I will see a new label on the newly added item
    And I logout over logout button
    And I am logged in as Group user
    And I navigate to My Order Approvals Page
    Then Order is on My Order Approvals list

  @reloadSession @resetCartForSoldToUser
  Scenario: Group user accepts amendment order
    When I APPROVED my order
    And the order is confirmed from SAP
    And I logout over logout button
    And SAP order history interface has run for the amended order
      | product 1 | PUK04 |
      | product 2 | PUK03 |
    And I am logged in as soldTo user
    And order history detail page is visited
    Then the order line items will be combined

  @reloadSession @resetCartForSoldToUser
  Scenario: Group user rejects amendment order
    And I REJECTED my order
    And the order is confirmed from SAP
    And I logout over logout button
    When SAP order history interface has run for the amended order
      | product 1 | PUK04 |
    And I am logged in as soldTo user
    And order history detail page is visited
    Then the amended item PUK03 will be removed
