const {Given, When, Then} = require('cucumber');
const dashboardPageFR = require('../pages/storefront/fr/dashboardPageFR');
const accountSummaryPageFR = require('../pages/storefront/fr/accountSummaryPageFR');
const topMenu = require('.././utils/topMenu');
const myAccountPage = require('../pages/storefront/myAccountPage');

Given(/^I navigate to the (.+) page$/, (page) => {
    helpers.navigate(page);
});

When(/^I click on my account link on FR$/, () => {
    dashboardPageFR.clickOnMyAccountLink();
});

Then(/^I should be logged in on Account Summary page on FR$/, () => {
    accountSummaryPageFR.assertMyAccountTitle();
});

When(/^I click on my account link$/, () => {
    topMenu.navToMyAccount();
});
Then(/^I click on User Document button$/, () => {
    myAccountPage.clickUserDocumentButton();
});