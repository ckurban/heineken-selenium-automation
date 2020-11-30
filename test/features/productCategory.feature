Feature: Product Category
  As a customer user
  I want to do check product category
  So that I can see product details and purchase a product

  @sk @BTBEU-5963
  Scenario: Customer with liquor license = false on Product Detail Page
    Given a nonLicensed user is logged in
    When I search for a product spiritProduct over product detail page
    Then there is no quantity spinner for spirit product on product details page
    And there is no add to basket for spirit product on product details page
    And there is no add to template option for spirit product on product details page
    And I see a notification which explains why the product is disabled on product details page

  @sk @BTBEU-5540
  Scenario: Customer with liquor license = false on Products List Page
    Given a nonLicensed user is logged in
    When I search for a product spiritProduct over search results page
    Then there is no quantity spinner for spirit product on search result page
    And there is no add to basket for spirit product on search result page
    And there is no add to template option for spirit product on search result page
    And I see a notification which explains why the product is disabled on search result page

  @sk @BTBEU-5966
  Scenario: Customer with liquor license = false on Search Overlay with Auto Complete
    Given a nonLicensed user is logged in
    When I search for product spiritProduct over search overlay
    Then there is no quantity spinner for spirit product on search result page
    And there is no add to basket for spirit product on search result page
    And there is no add to template option for spirit product on search result page
    And I see a notification which explains why the product is disabled on auto complete

  @uk @BTBEU-9106
  Scenario: Customer will see the ABV value on the product listing page for a given product
    Given I am logged in as Customer user
    When I navigate to categoryMixedCases PLP
    Then I see the ABV value