@uk @defect @BTBEU-7890
Feature: Breadcrumb validation

  Scenario: Breadcrumbs working on the product detail page
    Given Cart is empty for Sold To Customer user
    When I search for a product product01 over product detail page
    Then the breadcrumbs appear as follows
      | Dashboard       |
      | Products        |
      | Cider           |
      | Uk Heineken Ale |

  Scenario: Breadcrumbs working on the account summary page
    Given I am logged in as Sold To Customer user
    And I navigate to the accountSummary page
    Then the breadcrumbs appear as follows
      | Dashboard            |
      | Your Account Summary |

  Scenario: Breadcrumbs are working on the approval dashboard page
    Given I am logged in as Group user
    And I navigate to the approvalDashboard page
    Then the breadcrumbs appear as follows
      | Dashboard          |
      | My Account         |
      | My Order Approvals |