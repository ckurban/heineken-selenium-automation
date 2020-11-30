# Deprecated scenarios should all go in here

Feature: Deprecated Scenarios

  # order template scenarios

  @it
  Scenario: Customer should see the Customer Specific Price in the order template details page
    Given I am Heineken customer on Heineken login site
    And Cart is empty for direct user
    And I am on the order template overview page
    When I create order template page
    Then I should be redirected to the newly created order template page
    And I add product D0414 to the order template for Customer Specific Price
    Then I should see Customer Specific Price icon

  @it
  Scenario: Customer should see the Sales Org Specific in the order template details page
    Given I am Heineken customer on Heineken login site
    And Cart is empty for direct user
    And I am on the order template overview page
    When I create order template page
    Then I should be redirected to the newly created order template page
    And I add product H940 to the order template for Customer Specific Price
    Then I should not see Customer Specific Price icon

#    Basket scenarios

  @it
  Scenario Outline: Customer should see the Customer Specific Price in the basket
    Given Cart is empty for direct user
    When I search for product <ProductCode> over search overlay with uppercase productcode
    And I attempt to add to the basket
    Then I should see Customer Specific Price icon

    Examples:
      | ProductCode |
      | D0414       |

  @it
  Scenario Outline: Customer should see the Sales Org. Specific Price in the basket
    Given Cart is empty for direct user
    When I search for product <ProductCode> over search overlay with uppercase productcode
    And I attempt to add to the basket
    Then I should not see Customer Specific Price icon

    Examples:
      | ProductCode |
      | H940       |

  @it
  Scenario Outline: Disable VAT price line feature on Cart page
    Given I am <userType> customer on Heineken login site
    When I want to set the feature config <key> property to <value> for store <store>

    Examples:
      | userType | key                    | value | store |
      | direct   | order.cart.vat.enabled | false | hit   |

  @it
  Scenario: Customer does not see VAT price line on Cart if this is disabled
    Given Cart is empty for ship to customer user
    When I search for a product customer specific over product detail page
    And I add a product with amount 1 over product detail page
    And I click on Go to basket button on pop up window
    Then I should not see the Prezzo con IVA price line on the cart page


  @it
  Scenario Outline: Enable VAT price line feature on Cart page
    Given I am <userType> customer on Heineken login site
    When I want to set the feature config <key> property to <value> for store <store>

    Examples:
      | userType | key                    | value | store |
      | direct   | order.cart.vat.enabled | true  | hit   |

  @it
  Scenario: Customer sees VAT price line on Cart if this is enabled
    Given Cart is empty for ship to customer user
    When I search for a product customer specific over product detail page
    And I add a product with amount 1 over product detail page
    And I click on Go to basket button on pop up window
    Then I should see the Prezzo con IVA price line on the cart page


  @it
  Scenario Outline: Disable Subtotal price line feature on Cart page
    Given I am <userType> customer on Heineken login site
    When I want to set the feature config <key> property to <value> for store <store>

    Examples:
      | userType | key                         | value | store |
      | direct   | order.cart.subtotal.enabled | false | hit   |

  @it
  Scenario: Customer does not see Subtotal price line on Cart if this is disabled
    Given Cart is empty for ship to customer user
    When I search for a product customer specific over product detail page
    And I add a product with amount 1 over product detail page
    And I click on Go to basket button on pop up window
    Then I should not see the Totale parziale price line on the cart page


  @it
  Scenario Outline: Enable Subtotal price line feature on Cart page
    Given I am <userType> customer on Heineken login site
    When I want to set the feature config <key> property to <value> for store <store>

    Examples:
      | userType | key                         | value | store |
      | direct   | order.cart.subtotal.enabled | true  | hit   |

  @it
  Scenario: Customer sees Subtotal price line on Cart if this is enabled
    Given Cart is empty for ship to customer user
    When I search for a product customer specific over product detail page
    And I add a product with amount 1 over product detail page
    And I click on Go to basket button on pop up window
    Then I should see the Totale parziale price line on the cart page

  @it
  Scenario Outline: Reset Default Price Lines for store
    Given I am <userType> customer on Heineken login site
    And I want to reset all price line feature configurations to default for <store> store

    Examples:
      | store |
      | hit   |


# Dashboard


  @it
  Scenario: Customer sees Customer specific Price icon for D0414 in the Product Ad Container
    Given I am Heineken customer on Heineken login site
    When I enter direct customer username password
    Then I should be logged in on Dashboard page
    Then I should see Customer Specific Price icon in the Product Ad container for it

  @it
  Scenario: Customer sees Sales Org Specific Price for H940 in the Product Ad Container
    Given I am Heineken customer on Heineken login site
    When I enter direct customer username password
    Then I should be logged in on Dashboard page
    Then I should not see Customer Specific Price icon in the Product Ad container for it

# Get in touch

  Scenario Outline: Customer enters an CORRECT phone number in the contact us form
    Given I am logged in as Customer user
    And I am on the Contact Us page
    And I have filled in all the other required information
    When I have selected Phone as Preferred Method of Contact
    And I enter a <phone number>
    And I click Submit button
    Then I should see success message on contact us page

  @it @BTBEU-4670
    Examples: CORRECT phone numbers IT
      | phone number   |
      | 12345678       |
      | 12345678901234 |
      | 00395678       |
      | 0039567890123  |
      | 1234567890123  |
      | 0039 567 890   |
      | 12 34 56 78    |

  Scenario Outline: Customer enters an INCORRECT phone number in the contact us form
    Given I am logged in as Customer user
    And I am on the Contact Us page
    And I have filled in all the other required information
    When I have selected Phone as Preferred Method of Contact
    And I enter a <phone number>
    And I click Submit button
    Then I should see error message on contact us page

  @it @BTBEU-4670
    Examples: INCORRECT phone numbers for IT
      | phone number   |
      | 1234567        |
      | 12345678901234 |
      | 00395678901234 |
      | +3945678       |
      | 12+45678       |
      | 12ANDI789      |
      | 1234567A       |


# Order Review

  @it
  Scenario: Customer should see the Customer Specific Price in the Order Review page
    Given I am Heineken customer on Heineken login site
    Given Cart is empty for direct user
    When I search and add a products.salesOrgSpecific with amount over results page
    Then I proceed to checkout with Standard delivery only with total
    Then I should not see Customer Specific Price icon for Order Review Page
  @it
  Scenario: Customer should see the Customer Specific Price in the Order Review page
    Given I am Heineken customer on Heineken login site
    Given Cart is empty for direct user
    When I search and add a products.customerSpecific with amount over results page
    Then I proceed to checkout with Standard delivery only with total
    Then I should see Customer Specific Price icon for Order Review Page


# Order Review VAT

  Scenario Outline: Configure feature configuration properties for Neither VAT feature or VAT Details Scenario
    Given I am <userType> customer on Heineken login site
    When I want to set the feature config <key> property to <value> for store <store>

    Examples:
      | userType | key                              | value | store |
      | direct   | order.review.vat.details.enabled | false | hit   |
      | direct   | order.review.vat.enabled         | false | hit   |


  Scenario: Neither VAT feature or VAT Details feature are enabled
    Given Cart is empty for direct user
    When I search and add a products.customerSpecific with amount over results page
    Then I proceed to checkout with Standard delivery only with total
    And I should see the Totale (Netto IVA) price line on the order review page
    And I should not see the Totale price line on the order review page
    And I should not see VAT divided by percentage


  Scenario Outline: Configure feature configuration properties for VAT Details enabled Scenario
    Given I am <userType> customer on Heineken login site
    When I want to set the feature config <key> property to <value> for store <store>

    Examples:
      | userType | key                              | value | store |
      | direct   | order.review.vat.details.enabled | true  | hit   |
      | direct   | order.review.vat.enabled         | false | hit   |


  Scenario: VAT Details enabled
    Given Cart is empty for direct user
    When I search and add a products.customerSpecific with amount over results page
    Then I proceed to checkout with Standard delivery only with total
    And I should see the Totale price line on the order review page
    And I should not see the Totale (Netto IVA) price line on the order review page
    And I should see VAT divided by percentage


  Scenario Outline: Configure feature configuration properties for VAT feature enabled Scenario
    Given I am <userType> customer on Heineken login site
    When I want to set the feature config <key> property to <value> for store <store>

    Examples:
      | userType | key                              | value | store |
      | direct   | order.review.vat.details.enabled | false | hit   |
      | direct   | order.review.vat.enabled         | true  | hit   |


  Scenario: VAT feature enabled
    Given Cart is empty for direct user
    When I search and add a products.customerSpecific with amount over results page
    Then I proceed to checkout with Standard delivery only with total
    And I should see the Totale price line on the order review page
    And I should not see the Totale (Netto IVA) price line on the order review page
    And I should not see VAT divided by percentage


  Scenario Outline: Reset Default Price Lines for store
    Given I am <userType> customer on Heineken login site
    And I want to reset all price line feature configurations to default for <store> store

    Examples:
      | store |
      | hit   |


# Product category

  @it
  Scenario: Customer sees products Customer Specific Price icon in Category page
    Given I am Heineken customer on Heineken login site
    And Cart is empty for direct user
    When I navigate to Category 1 PLP
    Then I should see Customer Specific Price icon
  @it
  Scenario: Customer sees Sales org Specific Price products in Category page
    Given I am Heineken customer on Heineken login site
    And Cart is empty for direct user
    When I navigate to Category 2 PLP
    Then I should not see Customer Specific Price icon

# PDP

  @it
  Scenario: Customer sees Customer Specific Price icon for such a price on PDP
    Given I am Heineken customer on Heineken login site
    And Cart is empty for direct user
    When I search for a product D0414 over product detail page with uppercase productcode
    Then I should see Customer Specific Price icon


  @it
  Scenario: Customer sees Sales Org. Price and no icon for such a price on PDP
    Given I am Heineken customer on Heineken login site
    And Cart is empty for direct user
    When I search for a product H940 over product detail page with uppercase productcode
    Then I should not see Customer Specific Price icon


# Promotions


  @it
  Scenario: Customer sees their Customer Specific Price on the promotions detail page
    Given I am Heineken customer on Heineken login site
    And Cart is empty for direct user
    When I navigate to Promotion 1 promotion page
    Then I should see Customer Specific Price icon

  @it
  Scenario: Customer sees their Sales Org Specific Price on the promotions detail page
    Given I am Heineken customer on Heineken login site
    When  I navigate to Promotion 2 promotion page
    Then I should not see Customer Specific Price icon


# Search

  @it
  Scenario Outline: Customer sees Customer Specific Price product in the search overlay section
    Given Cart is empty for direct user
    When I search for product <ProductCode> over search overlay with uppercase productcode
    And I click Search button
    Then I should see Customer Specific Price icon

    Examples:
      | ProductCode |
      | D0414       |

  @it
  Scenario Outline: Customer sees Sales Org Specific Price product in the search overlay section
    Given Cart is empty for direct user
    When I search for product <ProductCode> over search overlay with uppercase productcode
    And I click Search button
    Then I should not see Customer Specific Price icon

    Examples:
      | ProductCode |
      | H940        |

  @it
  Scenario: Customer sees Customer Specific price product added via Quick Add
    Given I am Heineken customer on Heineken login site
    And Cart is empty for direct user
    When I search for product D0414 over search overlay with uppercase productcode
    And I click Search button
    When I search for product D0414 over Quick Add with uppercase productcode
    And I click Search button
    Then I should see Customer Specific Price icon

  @it
  Scenario: Customer sees Sales Org Specific Price product added via Quick Add
    Given I am Heineken customer on Heineken login site
    And Cart is empty for direct user
    When I search for product H940 over search overlay with uppercase productcode
    And I click Search button
    When I search for product H940 over Quick Add with uppercase productcode
    And I click Search button
    Then I should not see Customer Specific Price icon

  Scenario Outline: Add products to the cart over the category page
    Given Cart is empty for <userType> user
    When I navigate to product category page
    And I add first product to cart over the product category page
    And I go to the basket from product category page
    Then the product should be in the cart

  @it
    Examples:
      | userType |
      | direct   |

  Scenario Outline: Add products to cart over product detail page
    Given Cart is empty for <userType> user
    When I search and add a product over product detail page
    Then the product should be in the cart

  @it
    Examples:
      | userType |
      | direct   |
