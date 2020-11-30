@core @creditLimit @uk
Feature: Credit Limit
  As a Group user
  I want to set credit limit
  So that soldTo customer got warning displayed

  Scenario: The group user sets credit limit to soldTo customer
    Given I am logged in as Group user
    And I approve all existing orders if any exist
    And I am on My credit limits page
    And I delete credit limit if any exist for a soldTo
    When I set a credit limit per order for a soldTo
    Then I should receive a success notification
    And I should see newly created credit limit in My credit limits page
    And I logout over logout button

  @resetCartForSoldToUser
  Scenario: SoldTo customer makes an order that exceeds credit limit
    Given a soldTo user is logged in
    When I search and add a product01 with amountOverCreditLimit over results page
    And I proceed to checkout with standard delivery
    And I confirm the order
    Then order confirmation page should be present
    And order number should be displayed
    And info message informing me that the order submitted needs approval from approver should be displayed
    And I click on Back to dashboard button
    And I logout over logout button

  @resetCartForSoldToUser @BTBEU-10840 @BTBEU-10370
  Scenario Outline: The group user approves/rejects the order that exceeded credit limit
    Given a soldTo user is logged in
    When I search and add a product01 with amountOverCreditLimit over results page
    And I proceed to checkout with standard delivery
    And I confirm the order
    Then order confirmation page should be present
    And order number should be displayed
    And an email should be received confirming successful Sent for Approval
    And an email should be received confirming successful awaiting approval
    And I navigate to the accountSummary page
    And I logout over logout button
    And I am logged in as Group user
    And I navigate to My Order Approvals Page
    Then Order is on My Order Approvals list
    And I <approvalOption> my order
    And I logout over logout button
#    And verify that the order status has changed to <status>
    And an email should be received confirming successful <status>
    Examples:
      | approvalOption | status   |
      | approve        | APPROVED |
      | reject         | REJECTED |

  @resetCartForSoldToUser
  Scenario: SoldTo customer makes and order that does not exceed credit limit
    Given a soldTo user is logged in
    When a product03 has been added to the cart
    And I proceed to checkout with standard delivery
    And I confirm the order
    Then order confirmation page should be present
    And order number should be displayed
    And info message informing me that the order submitted needs approval from approver should not be displayed
    And I can confirm an email has been received
    And I click on Back to dashboard button
    And I logout over logout button

  Scenario: The group user does not see the order that is under credit limit on the My Order Approvals list
    Given I am logged in as Group user
    When I navigate to My Order Approvals Page
    Then Order is not on My Order Approvals list

  Scenario: The group user deletes credit limit
    Given I am logged in as Group user
    When I am on My credit limits page
    Then I should be able to delete newly created credit limit