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
      | 0000233074@hnkdice.com |
      | 0000230502@hnkdice.com |
      | 0000215823@hnkdice.com |
      | 0000215691@hnkdice.com |
      | 0000214928@hnkdice.com |
      | 0000214903@hnkdice.com |
      | 0000213222@hnkdice.com |
      | 0000210942@hnkdice.com |
      | 0000200661@hnkdice.com |
      | 0000200597@hnkdice.com |
      | 0000179599@hnkdice.com |
      | 0000174566@hnkdice.com |
      | 0000164585@hnkdice.com |
      | 0000164096@hnkdice.com |
      | 0000163483@hnkdice.com |
      | 0000162359@hnkdice.com |
      | 0000161786@hnkdice.com |
      | 0000161392@hnkdice.com |
      | 0000463989@hnkdice.com |
      | 0000454338@hnkdice.com |
      | 0000453550@hnkdice.com |
      | 0000450805@hnkdice.com |
      | 0000449452@hnkdice.com |
      | 0000430567@hnkdice.com |