@core @resetPassword @uk @sk @BTBEU-9555
Feature: Reset - Change Password
  As an existing user
  I want to change - reset my password
  So that I can login to the site


  Scenario: Successful password reset
    Given I disable captcha
    And I am Sold To Customer customer on Heineken login site
    When I click on Forgot password link
    And I request password reset with my valid email on change password page
    Then I should receive an password reset email
    And I click on reset password link
    And I should see reset password page
    And I enable captcha