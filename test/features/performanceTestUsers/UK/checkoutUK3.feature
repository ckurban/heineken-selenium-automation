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
#      | 0000273227@hnkdice.com |
#      | 0000273087@hnkdice.com |
#      | 0000272615@hnkdice.com |
#      | 0000272380@hnkdice.com |
#      | 0000272266@hnkdice.com |
#      | 0000272139@hnkdice.com |
#      | 0000272107@hnkdice.com |
#      | 0000272090@hnkdice.com |
#      | 0000272051@hnkdice.com |
#      | 0000271900@hnkdice.com |
#      | 0000271835@hnkdice.com |
#      | 0000271804@hnkdice.com |
#      | 0000271418@hnkdice.com |
#      | 0000271400@hnkdice.com |
#      | 0000271374@hnkdice.com |
      | 0000271302@hnkdice.com |
#      | 0000262205@hnkdice.com |
#      | 0000244386@hnkdice.com |
#      | 0000238842@hnkdice.com |
#      | 0000235195@hnkdice.com |
#      | 0000234882@hnkdice.com |
#      | 0000234661@hnkdice.com |
#      | 0000233546@hnkdice.com |
