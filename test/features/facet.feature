@uk
Feature: Facet

  @BTBEU-7920
  Scenario Outline: Facet shows list a of 5 results and can be expanded to show more
    Given I am logged in as Sold To Customer user
    When I navigate to <brand> page of <type>
    Then I verify that the facet contains a list of 5 results
    And the facet contains more than a list of 5 results when I click on view all
    And the facet contains a list of 5 results when I click on view less button
    Examples:
      | brand       | type        |
      | kronenbourg | Beer-Brands |