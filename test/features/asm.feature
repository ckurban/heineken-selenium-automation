@core @asm @uk @sk
Feature: ASM
  As an Heineken Agent,
  I want to be able to see what a customer sees,
  so that i am able to provide better customer service

  Scenario: The ASM agent is able to perform general actions
    Given I am logged in as ASM user
    When I start session with customerID as ASM
    Then I should be logged in on Dashboard page