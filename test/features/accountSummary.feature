Feature: Account Summary
  As a Customer,
  I want to be able to see my account summary,
  so that I can keep everything under control

  @fr
  Scenario: Customer can check account details on the account summary page over the link
    Given I am logged in as Sold To Customer user
    When I click on my account link on FR
    Then I should be logged in on Account Summary page on FR
