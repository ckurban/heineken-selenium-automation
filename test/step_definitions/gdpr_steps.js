const {Given, When, Then} = require('cucumber');
const gdprPrivacyConsentPage = require('../pages/storefront/gdprPrivacyConsentPage');
const accountSummaryPage = require('../pages/storefront/accountSummaryPage');
const dashboardPage = require('../pages/storefront/dashboardPage');
const contactPage = require('../pages/storefront/contactPage');
const consent = require('../api/hybrisV6/ws410/consent');


Given(/^I am on my account page$/, () => {
    topMenu.navToMyAccount();
});

Given(/^I have not given my consent yet$/, () => {
    browser.call(async () => {
        await consent.disagreeToGDPRConsent()
    });
});

Given(/^I have given my consent$/, () => {
    browser.call(async () => {
        await consent.agreeToGDPRConsent();
    });
});

When(/^I click on the option in the GDPR box Request to delete data$/, () => {
    accountSummaryPage.clickRequestToDeleteDataButton();
});

When(/^I give my consent$/, () => {
    gdprPrivacyConsentPage.acceptGDPRConsent();
});

When(/^I click on the option in the GDPR box "Request information"$/, () => {
    accountSummaryPage.clickRequestToShowMyDataButton();
});

Then(/^I am redirected to the contact us page with the GDPR option delete data already selected$/, () => {
    contactPage.verifyPageId();
    contactPage.verifyRequestRemoveGDPRDropDownTitle();
});

Then(/^I should be redirected to the dashboard page$/, () => {
    dashboardPage.assertPageId();
});

Then(/^I should not see the consent page$/, () => {
    gdprPrivacyConsentPage.verifyGDPRPrivacyConsentFormDoesNotExist();
});

Then(/^I am redirected to the contact us page with the GDPR option "Request Information" already selected$/, () => {
    contactPage.verifyPageId();
    contactPage.verifyRequestShowGDPRDropDownTitle();
});

Then(/^I can see an additional message informing me about the consequences$/, () => {
    contactPage.errorMessageDisplayedGDPRDataDelete();
});

Then(/^I can successfully submit the form$/, () => {
    contactPage.enterContactReason();
    contactPage.clickSubmitButton();
    contactPage.verifySuccessMessage();
});