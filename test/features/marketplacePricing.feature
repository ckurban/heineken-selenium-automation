@fr
Feature: Marketplace Products Price
  As a customer user
  I want to search for marketplace product
  So that I can see the correct product price

  @BTBEU-7412
  Scenario Outline: Verify Marketplace product price on the product detail page
    Given I am logged in as Customer user
    When I navigate to my <marketplaceProductType> product detail page
    Then I should see the best offer price <bestOfferProductPrice> on product detail page

    Examples:
      | marketplaceProductType  | bestOfferProductPrice |
      | marketplace1            |          50           |
      | marketplace2            |          92           |

  Scenario: Create Order Template
    Given I am on the order template overview page
    When I create order template page
    Then I should be redirected to the newly created order template page

  @BTBEU-7594
  Scenario Outline: Verify Marketplace product price when adding product to the template
    Given I am on the order template detail page
    When I search for <marketplaceProductType> over the search overlay
    Then I should see the best offer price <bestOfferProductPrice> on the order template search overlay

    Examples:
      | marketplaceProductType | bestOfferProductPrice |
      | marketplace1           |         50            |
      | marketplace2           |         92            |

  @BTBEU-7412
  Scenario Outline: Verify Marketplace product price on the order template detail page
    Given I am on the order template detail page
    When I add marketplace <marketplaceProductType> product to the order template
    Then The product should be shown on the order template detail page
    And I should see the best offer price <bestOfferProductPrice> on order template detail page

    Examples:
      | marketplaceProductType | bestOfferProductPrice |
      | marketplace1           |         50            |
      | marketplace2           |         92            |

  Scenario: Delete Order Template
    Given I am on the order template overview page
    When I delete order template page
    Then The order template should not be displayed on the template overview page

  @BTBEU-7413
  Scenario Outline: Verify Markteplace product price on the search result page (aka product listing page)
    Given I am logged in as Customer user
    When I search for product <marketplaceProductType> over search overlay
    And I click Search button
    Then I should see the best offer price <bestOfferProductPrice> on search result page

    Examples:
      | marketplaceProductType | bestOfferProductPrice |
      | marketplace1           |         50            |
      | marketplace2           |         92            |

  @BTBEU-7594
  Scenario Outline: Verify Marketplace product price on the search overlay
    Given I am logged in as Customer user
    When I search for product <marketplaceProductType> over search overlay
    Then I should see the best offer price <bestOfferProductPrice> on the search overlay
    Examples:
      | marketplaceProductType | bestOfferProductPrice |
      | marketplace1           |         50            |
      | marketplace2           |         92            |

  @BTBEU-7594
  Scenario Outline: Verify Marketplace product price on the cart page
    Given Cart is empty for France user
    When I search and add <marketplaceProductType> product over product detail page
    Then the product should be in the cart
    And I should see the best offer price <bestOfferProductPrice> on the cart page

    Examples:
      | marketplaceProductType | bestOfferProductPrice |
      | marketplace1           |         50            |
      | marketplace2           |         92            |

  @BTBEU-7594
  Scenario Outline: Verify Marketplace product price on the quick-add to cart
    Given Cart is empty for France user
    When I search for <marketplaceProductType> product over the cart quick-add
    Then I should see the best offer price <bestOfferProductPrice> on the cart quick-add overlay

    Examples:
      | marketplaceProductType | bestOfferProductPrice |
      | marketplace1           |         50            |
      | marketplace2           |         92            |

  @BTBEU-7594
  Scenario Outline: Verify Marketplace product price on product Category page
    Given I am logged in as Customer user
    When I navigate to Category page of <marketPlaceProductType> for France
    Then I should see the best offer price <bestOfferProductPrice> on Product Category page

    Examples:
      | marketPlaceProductType | bestOfferProductPrice |
      | marketplace1           |         50            |
      | marketplace2           |         92            |

  @BTBEU-7594
  Scenario Outline: Verify Marketplace product price on the mini basket
    Given Cart is empty for France user
    When I search and add <marketplaceProductType> product over product detail page
    And I click on the mini basket overlay
    Then I should see the best offer price <bestOfferProductPrice> on the mini basket overlay

    Examples:
      | marketplaceProductType | bestOfferProductPrice |
      | marketplace1           |         50            |
      | marketplace2           |         92            |