const dashboardPage = require('./dashboardPage');
const browserTextUtility = require('../../utils/browserTextUtility');

const contactPage =  {

    /**
     * Contact page
     */

    pageId:                                         {value : '.page-heinekenContactPage'},
    selectSubjectDropDown:                          {value : '#heinekenContactForm [class="dropdown dropdown--custom-select"] button'},
    selectSubjectDropDownOptions:                   {value : '#heinekenContactForm [class="dropdown dropdown--custom-select"] ul li'},
    submitButton:                                   {value : '[id="submit"]'},
    messageInputField:                              {value : '[id="message"]'},
    successMessage:                                 {value : '.well.well--message.well--success'},
    errorMessage:                                   {value : '[class^="parsley-errors-list"] li'},
    invalidPhoneNumberErrorMessage:                 {value : 'Enter a valid value'},
    requestGDPRDropDownTitle:                       {value : '[id="heinekenContactForm"] [class="form-group"] [class="dropdown dropdown--custom-select"] button'},
    requestRemoveGDPRDropDownTitleValue:            {value : 'Request to delete information'},
    requestShowGDPRDropDownTitleValue:              {value : 'Request to show information'},
    expectedDropDownStatusForGDPRDeleteRequest:     {value : 'disabled'},
    errorMessageForGDPRDataDelete:                  {value : '[class="form__warning-message js-contactReasonWarning"]'},
    contactReasonInput:                             {value : '[id="message"]'},
    radioButtonPhoneNumber:                         {value : '[for="phone"]'},
    phoneNumberInput:                               {value : '[name="phoneNumber"]'},

    sendGetInTouchMessage: () => {
        dashboardPage.clickOnGetInTouchDropDown();
        dashboardPage.clickOnSendMessageButton();
        helpers.click(contactPage.selectSubjectDropDown.value);
        helpers.selectLastItemOnDropDown(contactPage.selectSubjectDropDownOptions.value);
        helpers.setValue(contactPage.messageInputField.value, envConfig.automatedText);
        contactPage.clickSubmitButton();
    },

    selectPhoneRadioButton: () => {
        helpers.click(contactPage.radioButtonPhoneNumber.value);
    },

    enterPhoneNumber: (number) => {
        helpers.setValue(contactPage.phoneNumberInput.value, number);
    },

    verifySuccessMessage: () => {
        let element = helpers.getLastElementFromListOfElements(contactPage.successMessage.value);
        let displayed = browser.elementIdDisplayed(element.ELEMENT).value;
        expect(displayed).to.equal(true);
    },

    verifyErrorMessage: () => {
        let element = helpers.getLastElementFromListOfElements(contactPage.errorMessage.value);
        let displayed = browser.elementIdDisplayed(element.ELEMENT).value;
        expect(displayed).to.equal(true);

        let actualMessage = browserTextUtility.getElementTextFromListOfElements(contactPage.errorMessage.value, 0);
        expect(actualMessage).to.equal(contactPage.invalidPhoneNumberErrorMessage.value);

    },

    verifyPageId: () => {
        helpers.assertPageId(contactPage.pageId.value);
    },

    verifyRequestRemoveGDPRDropDownTitle: () => {

        let actualDropDownTitle = browserTextUtility.getText(contactPage.requestGDPRDropDownTitle.value);
        let actualDropDownStatus = browser.getAttribute(contactPage.requestGDPRDropDownTitle.value, 'disabled');

        expect(actualDropDownTitle).to.equal(contactPage.requestRemoveGDPRDropDownTitleValue.value);
        // expect(actualDropDownStatus).to.equal(contactPage.expectedDropDownStatusForGDPRDeleteRequest.value);
    },

    verifyRequestShowGDPRDropDownTitle: () => {

        let actualDropDownTitle = browserTextUtility.getText(contactPage.requestGDPRDropDownTitle.value);
        let actualDropDownStatus = browser.getAttribute(contactPage.requestGDPRDropDownTitle.value, 'disabled');

        expect(actualDropDownTitle).to.equal(contactPage.requestShowGDPRDropDownTitleValue.value);
    },

    errorMessageDisplayedGDPRDataDelete: () => {
        let actualError = browserTextUtility.getText(contactPage.errorMessageForGDPRDataDelete.value);
        expect(actualError.length).to.be.above(0);
    },

    enterContactReason: () => {
        browser.setValue(contactPage.contactReasonInput.value, envConfig.automatedText);

    },

    clickSubmitButton: () => {
        helpers.click(contactPage.submitButton.value);
    }

};

module.exports = contactPage;
