@core @getInTouch
Feature: Get in touch
  As a customer
  I want to get in touch with Heineken
  So that my questions are answered and resolved

  @uk @fr
  Scenario: Customer sends a mail to heineken
    Given I am logged in as Customer user
    When I send message in the get in touch section in the header
    Then I should see success message on contact us page


  Scenario Outline: Customer enters an INCORRECT phone number in the contact us form
    Given I am logged in as Customer user
    And I am on the Contact Us page
    And I have filled in all the other required information
    When I have selected Phone as Preferred Method of Contact
    And I enter a <phone number>
    And I click Submit button
    Then I should see error message on contact us page

  @fr
    Examples: INCORRECT phone numbers for FR
      | phone number   |
      | 1234567        |
      | 00395678901    |
      | +234567890     |
      | 12 4567890     |


  Scenario Outline: Customer enters an CORRECT phone number in the contact us form
    Given I am logged in as Customer user
    And I am on the Contact Us page
    And I have filled in all the other required information
    When I have selected Phone as Preferred Method of Contact
    And I enter a <phone number>
    And I click Submit button
    Then I should see success message on contact us page

    @fr
      Examples: CORRECT phone numbers FR
        | phone number   |
        | 1234567890     |
        | 0039567890     |


