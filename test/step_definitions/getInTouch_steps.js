const {Given, When, Then} = require('cucumber');
const contactPage = require('../pages/storefront/contactPage');
const contactPageFR = require('../pages/storefront/fr/contactPageFR');
const dashboardPage = require('../pages/storefront/dashboardPage');

When(/^I send message in the get in touch section in the header$/, () => {
    contactPage.sendGetInTouchMessage();
});

When(/^I am on the Contact Us page$/, () => {
    dashboardPage.clickOnGetInTouchDropDown();
    dashboardPage.clickOnSendMessageButton();
    contactPage.verifyPageId();
});

When(/^I have filled in all the other required information$/, () => {
    helpers.clickElementFromListOfElements(contactPage.selectSubjectDropDown.value, 0);
    helpers.selectLastItemOnDropDown(contactPage.selectSubjectDropDownOptions.value);
    helpers.setValue(contactPage.messageInputField.value, envConfig.automatedText);

});

When(/^I have selected Phone as Preferred Method of Contact$/, () => {
    contactPage.selectPhoneRadioButton();
});

When(/^I enter a (.+)$/, (number) => {
    contactPage.enterPhoneNumber(number);
});

When(/^I click Submit button$/, () => {
    contactPage.clickSubmitButton();
});

Then(/^I should see success message on contact us page$/, () => {
    switch (userCategory) {
        case constants.userCategory.fr:
            contactPageFR.verifySuccessMessage();
            break;
        default:
            contactPage.verifySuccessMessage();
            break;
    }
});

Then(/^I should see error message on contact us page$/, () => {
    switch (userCategory) {
        case constants.userCategory.fr:
            contactPageFR.verifyErrorMessage();
            break;
        default:
            contactPage.verifyErrorMessage();
            break;
    }
});
