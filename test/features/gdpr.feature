@BTBEU-9044 @enableConsentForm @disableConsentForm
Feature: GDPR
  As a new or existing customer
  I want to view the consent form
  So that I can assured that I have full control on my data

  @core @gdpr @uk @sk
  Scenario: Consent is given by customer who has not consented yet
    Given I have not given my consent yet
    When a shipTo user is logged in
    And I give my consent
    Then I should be redirected to the dashboard page

  @core @gdpr @uk @sk
  Scenario: Consent is not appearing for customers who have given a consent
    Given I have given my consent
    When a shipTo user is logged in
    Then I should not see the consent page

  @disabledOnPROD
  Scenario: Customer request to delete information
    Given I am logged in as Customer user
    And I am on my account page
    When I click on the option in the GDPR box Request to delete data
    Then I am redirected to the contact us page with the GDPR option delete data already selected
    And I can see an additional message informing me about the consequences
    And I can successfully submit the form

  @disabledOnPROD
  Scenario: Customer request to show information
    Given I am logged in as Customer user
    And I am on my account page
    When I click on the option in the GDPR box "Request information"
    Then I am redirected to the contact us page with the GDPR option "Request Information" already selected
    And I can successfully submit the form