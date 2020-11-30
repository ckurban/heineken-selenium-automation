Feature: Checkout for UK - ACC

  @performanceUk
  Scenario Outline: Buy a product and go to a checkout
    Given I am <userType> customer on Heineken login site
    And I enter customer <id> and password 12341234 on UK
    When I search for a AS35 with 6 quantity
    And I proceed to checkout with standard delivery
    And I confirm the order
    Then order confirmation page should be present
    And order number should be displayed
    Examples:
      | id                     |
      | 0000717746@hnkdice.com |
      | 0000487283@hnkdice.com |
      | 0000467398@hnkdice.com |
      | 0000466009@hnkdice.com |
      | 0000463989@hnkdice.com |
      | 0000407331@hnkdice.com |
      | 0000337900@hnkdice.com |
      | 0000337517@hnkdice.com |
      | 0000337454@hnkdice.com |
      | 0000310061@hnkdice.com |
      | 0000307830@hnkdice.com |
      | 0000307757@hnkdice.com |
      | 0000307754@hnkdice.com |
      | 0000297658@hnkdice.com |
      | 0000288282@hnkdice.com |
      | 0000161392@hnkdice.com |
      | 0000275395@hnkdice.com |
      | 0000275383@hnkdice.com |
      | 0000275321@hnkdice.com |
      | 0000275166@hnkdice.com |
      | 0000274628@hnkdice.com |
      | 0000273985@hnkdice.com |
      | 0000273418@hnkdice.com |
