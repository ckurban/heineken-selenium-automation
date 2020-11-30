@core @payments @uk
Feature: Payments
  As a customer user
  I want to do payment for the products I want to buy
  So that I can get them

  Background:
    Given I am logged in as Sold To Customer user

  Scenario: The customer can make a payment over the trade summary
    When I make a payment over the trade summary
    Then I should see success message on your account summary page

  Scenario: The customer can make a payment over selected account
    When I make a payment over the selected trade account
    Then I should see success message on your account summary page

  @resetCartForCashOnCardCustomer
  Scenario: Successful payment confirmation for cash on customer
    And I logout over logout button
    And Cart is empty for cashOnCardCustomer user
    And a cashOnCardCustomer user is logged in
    When a product03 has been added to the cart
    And I proceed to checkout with standard delivery
    And I confirm the order
    Then I am directed to the Ingenico Portal
    And can make a payment
    Then order confirmation page should be present
