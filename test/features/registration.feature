@registration @enableConsentForm @disableConsentForm @BTBEU-10932
Feature: Registration
  As a new user
  I want to register to the Heineken site with and without customer number
  So that I can use the site

  Background:
    Given I disable captcha

  @fr
  Scenario: Successful registration
    Given I am french customer on Heineken registration site
    When I submit complete registration form with customer number on FR
    Then I should see success message
    And I should receive an email on FR

  @sk @BTBEU-5891 @BTBEU-9715 @defect
  Scenario Outline: New Heineken Customer and Heineken Direct/Indirect Customer
    Given I am a customer on Heineken registration site
    And I do not see a field for a mobile number on SK
    When I select 'I am new to <userType>' option
    And I submit complete registration form with customer number
    Then an email should be received confirming successful registration
    And the registration request will be persisted to the backoffice
    Examples:
      | userType        |
      | Heineken        |
      | Heineken Direct |

  @fk @uk
  Scenario Outline: New Heineken Customer and Heineken Direct Customer
    Given I am a customer on Heineken registration site
    When I select 'I am new to <userType>' option
    And I submit complete registration form <with/without> customer number
    Then an email should be received confirming successful registration
    And the registration request will be persisted to the backoffice
    Examples:
      | userType        | with/without |
      | Heineken        | without      |
      | Heineken Direct | with         |

  @fk @uk
  Scenario: New Heineken Indirect Customer
    Given I am a customer on Heineken registration site
    When I select 'I am an indirect customer' option
    And I submit complete registration form for indirect customer on FK
    Then an email should be received confirming successful registration
    And the registration request will be persisted to the backoffice

  @fk @uk @BTBEU-8882
  Scenario: New Heineken AWRS Customer
    Given I am a customer on Heineken registration site
    When I select 'I am an AWRS' option
    And I submit complete registration form for AWRS customer on FK
    Then an email should be received confirming successful AWRS

  @uk
  Scenario: Customer number field text
    Given I am a customer on Heineken registration site
    When  I select Heineken Direct option from dropdown
    Then  I check the customer number format

  @uk
  Scenario: I click on the "Where do I find my customer number"
    Given I am a customer on Heineken registration site
    When  I select Heineken Direct option from dropdown
    When  I click on the "Where do I find my customer number" link on the Registration
    Then  I check the customer number format from popup
    And I enable captcha

  @spb
  Scenario: Successful registration for SPB user
    Given I am spb customer on Heineken registration site
    When I submit complete registration form with customer number
    Then the registration request will be persisted to the backoffice
    And an email should be received confirming successful registration
