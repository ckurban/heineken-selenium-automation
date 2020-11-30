const registrationPage = require('../pages/storefront/registrationPage'),
    {Given, When, Then} = require('cucumber'),
    awrsPage = require('../pages/storefront/awrsPage'),
    registrationPageFR = require('../pages/storefront/fr/registrationPageFR'),
    registrationPageSK = require('../pages/storefront/sk/registrationPageSK'),
    mailtrap = require('../api/mailtrap/mailtrap'),
    captcha = require('../api/hybrisV6/ws410/captcha'),
    registration = require('../api/hybrisV6/ws410/registration'),
    registrationUtility = require('../utils/registrationUtility'),
    pollingUtility = require('../utils/pollingUtility');


Given(/^I (enable|disable) captcha$/, (condition) => {

    browser.call(async () => {

        if (condition === 'disable') {
                await captcha.disableCaptcha();

        } else {
                await captcha.enableCaptcha()
        }
    });
});

Given(/^I do not see a field for a mobile number on SK$/, () => {
    registrationPageSK.verifyMobileNumberNotExist();
});

When(/^I submit complete registration form (.+) customer number$/, (type) => {
    registrationPage.submitCompleteForm(type);
});

When(/^I submit complete registration form for (indirect|AWRS) customer on FK$/, (type) => {

    switch (type) {

        case 'indirect':
            registrationPage.submitCompleteFormForIndirectCustomer();
            break;

        case 'AWRS':
            registrationPage.acceptDeclineGDPR('accept');
            awrsPage.submitCompleteForm();
            break;

        default:
            logger.error(' INCORRECT OPTION SELECTED FOR INDIRECT OR AWRS CUSTOMER TYPE !!!');
            break;
    }
});

When(/^I select 'I am new to (.+)' option$/, (type) => {

    if (userCategory === constants.userCategory.uk) {
        registrationPage.clickSelectOption();
    }
    switch (type) {

        case 'Heineken':
                registrationPage.selectOptionHNKNew();
            break;

        case 'Heineken Direct':
            if (userCategory === constants.userCategory.sk) {
                registrationPage.submitCompleteForm();
            } else {
                registrationPage.selectOptionHNKDirect();
            }
            break;

        default:
            logger.error(' INCORRECT OPTION SELECTED FOR "HEINEKEN" OR "HEINEKEN DIRECT" CUSTOMER TYPE !!!');
            break;
    }
});

When(/^I select 'I am an (.+)' option$/, (type) => {

    registrationPage.clickSelectOption();

    switch (type) {

        case 'indirect customer':
            registrationPage.selectOptionHNKIndirect();
            break;

        case 'AWRS':
            registrationPage.selectOptionHNKAWRS();
            break;

        default:
            logger.error(' INCORRECT OPTION SELECTED FOR CUSTOMER TYPE !!!');
            break;
    }
});

When(/^I submit complete registration form with customer number on FR$/, () => {
    registrationPageFR.submitCompleteForm();
});

When(/^I submit complete registration form on SK$/, () => {
    registrationPageSK.submitCompleteForm();
});

Then(/^I should see success message$/, () => {
    registrationPage.verifyRegistration();
});

Then(/^I should receive an email$/, () => {
    registrationPage.verifyEmailReceived();
});

Then(/^I should receive an email on FR$/, () => {
    mailtrap.verifyEmailReceivedWithCorrect();
});

Then(/^an email should be received confirming successful (.+)$/, async (type) => {
    await mailtrap.verifyEmailReceivedWithCorrect(i18n.__(type))
});

When(/^I select Heineken Direct option from dropdown$/, () => {
    registrationPage.clickSelectOptionCustomerType();
    registrationPage.selectOptionHNKDirectCustomer();
});

When(/^I click on the "Where do I find my customer number" link on the Registration$/, () => {
    registrationPage.clickFindCustomerNumber();
});

Then(/^I check the customer number format$/, () => {
    registrationPage.checkCustomerNumberFromInput();
});

Then(/^I check the customer number format from popup$/, () => {
    registrationPage.checkCustomerNumberFromPopup();
});

Then(/^the registration request will be persisted to the backoffice$/, () => {
    browser.call(async () => {
        await pollingUtility.pollUntil(() =>{
            return registration.retrieveHeinekenRegistrationRequest(registrationUtility.email).then(resp => {
                return expect(resp.heinekenregistration.email).to.equal(registrationUtility.email);
            });
        });
    });
});