@sk
Feature: Navigation
  As a Customer,
  I want to be able to navigate to all pages
  So that I can buy products


   @BTBEU-5526
  Scenario: View the Header navigation menu
     Given a shipTo user is logged in
     When I click on an item in the header menu
     And I logout over logout button

  @BTBEU-5528
  Scenario: Customer Logged OUT - verify footer items
    Given I am Heineken customer on Heineken login site
    Then I should see below written footer items
      | Title           | Link                          |
      | O Heineken      | O nás                         |
      | O Heineken      | Cash&Carry                    |
      | O Heineken      | Heineken Slovensko            |
      | O Heineken      | Kariéra                       |
      | Nákup           | Registrácia                   |
      | Nákup           | Prihlásiť sa                  |
      | Nákup           | Ako nakúpiť                   |
      | Nákup           | Poplatky a politika doručenia |
      | Nákup           | Leták                         |
      | Nákup           | Zásady ochrany súkromia       |
      | Nákup           | Zmluvné podmienky             |
      | Nákup           | Podmienky registrácie         |
      | Pomoc a kontakt | Kontaktný formulár            |
      | Pomoc a kontakt | Kontakty                      |

  @BTBEU-5528
  Scenario: Customer Logged IN - verify footer items
    Given I am logged in as Sold To Customer user
    Then I should see below written footer items
      | Title           | Link                          |
      | O Heineken      | O nás                         |
      | O Heineken      | Cash&Carry                    |
      | O Heineken      | Heineken Slovensko            |
      | O Heineken      | Kariéra                       |
      | Nákup           | Ako nakúpiť                   |
      | Nákup           | Zmluvné podmienky             |
      | Nákup           | Zásady ochrany súkromia       |
      | Nákup           | Poplatky a politika doručenia |
      | Nákup           | Leták                         |
      | Pomoc a kontakt | Kontaktný formulár            |
      | Pomoc a kontakt | Kontakty                      |
