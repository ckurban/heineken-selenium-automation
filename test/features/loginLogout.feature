@login @defect
Feature: Login to the Heineken
  As a user
  I want to login
  So that I can navigate to the site


  Scenario Outline: Login and logout
    Given I am <userType> customer on Heineken login site
    When I enter <userType> customer username password
    And I should be logged in on Dashboard page
    And I logout over logout button
    Then I should be redirected to login page

   @uk @sk
    Examples: Successful login and logout with UK User
      | userType |
      | direct   |

  @fr
    Examples: Successful login and logout with userId on FR
      | userType |
      | fr       |