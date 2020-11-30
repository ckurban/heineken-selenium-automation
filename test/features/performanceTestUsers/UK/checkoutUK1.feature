Feature: Checkout for UK - ACC

  @performanceUk
  Scenario Outline: Buy a product and go to a checkout
    Given I am <userType> customer on Heineken login site
    And I enter customer <id> and password 12341234 on UK
    When I search for a AS35 with 1 quantity
    And I proceed to checkout with standard delivery
    And I confirm the order
    Then order confirmation page should be present
    And order number should be displayed
    Examples:
      | id                     |
      | 0000945771@hnkdice.com |
      | 0000945727@hnkdice.com |
      | 0000945593@hnkdice.com |
      | 0000945518@hnkdice.com |
      | 0000755829@hnkdice.com |
      | 0000756486@hnkdice.com |
      | 0000757437@hnkdice.com |
      | 0000794473@hnkdice.com |
      | 0000915074@hnkdice.com |
      | 0000931061@hnkdice.com |
      | 0000943373@hnkdice.com |
      | 0000943670@hnkdice.com |
      | 0000736379@hnkdice.com |
      | 0000735606@hnkdice.com |
      | 0000734649@hnkdice.com |
      | 0000725899@hnkdice.com |
      | 0000592899@hnkdice.com |
      | 0000593024@hnkdice.com |
      | 0000593824@hnkdice.com |
      | 0000681368@hnkdice.com |
      | 0000712153@hnkdice.com |
      | 0000717504@hnkdice.com |
