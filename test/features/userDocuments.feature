@uk @sk @userDocs

Feature: User Documents
  As a shipto user
  I want to see my financial documents

  Scenario: Shipto customer is able to see user documents
    Given a shipTo user is logged in
    When I click on my account link
    Then I click on User Document button
    And I should be able to see list of documents
    And I can filter documents by type through the dropdown
