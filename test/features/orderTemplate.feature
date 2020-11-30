@core @orderTemplate
Feature: Order Template
  As a customer
  I want to create edit and delete order templates
  So that I can use them

  @uk @fr @sk @deleteTemplate @smoke @resetCartForSoldToUser
  Scenario: Create Order Template and add product to template
    Given a soldTo user is logged in
    And I am on the order template overview page
    When I create order template page
    Then I should be redirected to the newly created order template page
    And The order template is persisted to the database
    When I add a random product to the order template
    Then The product should be shown on the order template detail page
    And The product should be shown on the order template detail page
    When I remove a random product from the order template
    Then The product should not be shown on the order template detail page
    And The product's order template entry should be removed from the database
    And I add a random product to the order template
    And The product should be shown on the order template detail page
    And I reset all quantities for products
    And I increase the quantity of the first product by 5
    And I proceed to the basket page
    Then The selected product with quantity 5 should be within the basket

  @uk @BTBEU-9013 @sk @deleteTemplate @reloadSession
  Scenario: Add product to order template from product ad container
    Given a shipTo user is logged in
    When I add a product from a product ad container to the order template
    Then The product appears on the selected order template details page

  @uk @sk @deleteTemplate
  Scenario: Copy order template
    Given a shipTo user is logged in
    And I have created an order template and am on the order template detail page
    And I add a random product to the order template
    When I copy order template page
    Then The product appears on the selected order template details page

  @uk @sk @fr
  Scenario: Delete Order Template
    Given a shipTo user is logged in
    And I have created an order template and am on the order template overview page
    When I delete order template page
    Then The order template should not be displayed on the template overview page
    And The order template has been removed from the database

  @uk @sk @fr
  Scenario: Rename Order Template
    Given a shipTo user is logged in
    And I have created an order template and am on the order template overview page
    When I rename order template page
    Then the name will be changed on the order template overview page
    And The order template is persisted to the database

