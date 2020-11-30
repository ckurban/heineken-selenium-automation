const moment = require('moment');

let outletName, timeResetPasswordRequested;
let registrationUtility = require('../../utils/registrationUtility.js');
let browserTextUtility = require('../../utils/browserTextUtility');

const registrationPage =  {

    /**
     * Registration page
     */

    pageId:                            {value : '.page-registration'},
    agreeButton:                       {value : '.gdpr-agreement__controls button'},
    dontAgreeButton:                   {value : '#main > div > div.js-gdpr.gdpr-agreement > div.gdpr-agreement__controls.js-agreement-controls > button.button.button--default'},
    acceptCookie:                      {value : 'body > div.cookie-notification > div > div > div.cookie-notification__button > button'},
    directCustomerCheckbox:            {value : 'label[for="directCustomer"]'},
    customerNumberField:               {value : '#customerNumber'},
    firstName:                         {value : '#firstName'},
    lastName:                          {value : '#lastName'},
    telephone:                         {value : '#telephone'},
    email:                             {value : '#email'},
    outletName:                        {value : '#outletName'},
    outletNumber:                      {value : '#outletAccountNumber'},
    outletPostCode:                    {value : '#outletPostCode'},
    legalTitle:                        {value : '#legaltitle'},
    address:                           {value : '#address'},
    town:                              {value : '#town'},
    postalCode:                        {value : '#postalCode'},
    mobileNumber:                      {value : '#mobile'},
    dropDown:                          {value : '[id="whoDoYouBuyHeinekenDirect"]'},
    titleDropDown:                     {value : '[id="title"]'},
    submitButton:                      {value : '#submittevarlpkc'},
    successMessage:                    {value : 'div.well.well--message.well--success > div'},
    selectOptionField:                 {value : '#heinekenRegistrationForm div.ecxWrapper div.ecxWrapper div.wrap-3--md button'},
    optionHeinekenDirect:              {value : '#heinekenRegistrationForm div.ecxWrapper div.ecxWrapper div ul li[data-value="HEINEKEN_DIRECT"]'},
    optionHeinekenNew:                 {value : '#heinekenRegistrationForm div.ecxWrapper div.ecxWrapper div ul li[data-value="HEINEKEN_NEW"]'},
    checkboxHeinekenDirectSK:          {value : 'label[for="directCustomer"]'},
    optionHeinekenIndirect:            {value : '#heinekenRegistrationForm div.ecxWrapper div.ecxWrapper div ul li[data-value="HEINEKEN_INDIRECT"]'},
    optionHeinekenAWRS:                {value : '#heinekenRegistrationForm div.ecxWrapper div.ecxWrapper div ul li[data-value="AWRS"]'},
    findCustomerNumberLink:            {value : '#heinekenRegistrationForm div.ecxWrapper div.ecxWrapper div.wrap-6--md button.button--link'},
    selectDropdownCustomerNumber:      {value : '#heinekenRegistrationForm .form--online-registration-type .dropdown--custom-select .dropdown__wrapper button.dropdown__trigger'},
    optionHeinekenDirectCustomer:      {value : '#heinekenRegistrationForm .dropdown--custom-select .dropdown__wrapper .dropdown__list.is-open li[data-value="HEINEKEN_DIRECT"]'},
    customerNumberInputField:          {value : '#customerNumber'},
    customerNumberPopup:               {value : '#modal-find-my-customer-number .modal-overlay__text'},
    lookupButton:                      {value : '#postcodelookup > div:nth-child(2) > div > button'},

    acceptDeclineGDPR: (condition) => {

        switch(condition){
            case 'accept':
                if (browser.isExisting(registrationPage.agreeButton.value)){
                    helpers.click(registrationPage.agreeButton.value);
                }
                break;

            case 'decline':
                if (browser.isExisting(registrationPage.dontAgreeButton.value)) {
                    browser.click(registrationPage.dontAgreeButton.value);
                }
                break;

            default:
                logger.info(' Please Accept or Decline the GDPR. You have chosen incorrect action! ');
                break;
        }
    },

    selectOptionHNKDirect: () => {
            helpers.click(registrationPage.optionHeinekenDirect.value);
    },

    clickSelectOption: () =>{
      helpers.click(registrationPage.selectOptionField.value);
    },

    selectOptionHNKNew: () => {
        if (userCategory === constants.userCategory.sk) {
            helpers.click(registrationPage.checkboxHeinekenDirectSK.value);
        } else {
            helpers.click(registrationPage.optionHeinekenNew.value);
        }
    },

    selectOptionHNKIndirect: () => {
        helpers.click(registrationPage.optionHeinekenIndirect.value);
    },

    selectOptionHNKAWRS: () => {
        helpers.click(registrationPage.optionHeinekenAWRS.value);
    },

    submitCompleteForm: (condition) => {
        outletName = helpers.getCurrentDateTimeFormatted();
        let email = envConfig.users.automated.username;
        registrationUtility.email = helpers.insertUuidToEmail(email);

        switch (condition){

            case 'with':
                if (browser.isExisting(registrationPage.directCustomerCheckbox.value)){
                    helpers.click(registrationPage.directCustomerCheckbox.value);
                }
                if (browser.isVisible(registrationPage.customerNumberField.value)) {
                    helpers.setValue(registrationPage.customerNumberField.value, envConfig.customerNumber);
                }
                registrationPage.fillOutSameFormFields(registrationUtility.email, outletName);
                break;

            case 'without':
                registrationPage.fillOutSameFormFields(registrationUtility.email, outletName);
                if (browser.isVisible(registrationPage.mobileNumber.value)) {
                    helpers.setValue(registrationPage.mobileNumber.value, envConfig.mobileNumber);
                }
                registrationPage.selectProductFromDropdown();
                break;

            default:
                logger.info('Incorrect type! - Please select if you want to register WITH or WITHOUT customer number');
                break;
        }
        registrationPage.submitRegistrationForm();
    },

    submitCompleteFormForIndirectCustomer: () => {
        outletName = helpers.getCurrentDateTimeFormatted();
        let email = envConfig.users.automated.username;
        registrationUtility.email = helpers.insertUuidToEmail(email);

        helpers.setValueToElementFromListOfElements(registrationPage.outletNumber.value, 0, envConfig.outletNumber);
        helpers.setValue(registrationPage.outletPostCode.value, envConfig.outletPostCode);
        helpers.clickElementFromListOfElements(registrationPage.lookupButton.value, 0);
        registrationPage.fillPersonalDetails(registrationUtility.email, outletName);
        helpers.setValueWithoutClearingForm(registrationPage.legalTitle.value, outletName)
        registrationPage.selectProductFromDropdown();
        helpers.waitElementEnabled(registrationPage.submitButton.value);
        registrationPage.submitRegistrationForm();
    },

    fillOutSameFormFields: (email, outletName ) => {
        registrationPage.selectTitleFromDropdown();
        registrationPage.fillPersonalDetails(email, outletName);
        registrationPage.fillOutletDetails(outletName);
    },

    fillPersonalDetails: (email, firstName) =>{
        helpers.setValue(registrationPage.firstName.value, firstName);
        helpers.setValue(registrationPage.lastName.value, envConfig.lastName);
        helpers.setValue(registrationPage.telephone.value, envConfig.telephone);
        if (browser.isVisible(registrationPage.mobileNumber.value)) {
            helpers.setValue(registrationPage.mobileNumber.value, envConfig.mobileNumber);
        }
        helpers.setValue(registrationPage.email.value, email);
    },

    fillOutletDetails: (outletName) =>{
        helpers.setValue(registrationPage.outletName.value, outletName);
        helpers.setValue(registrationPage.address.value, envConfig.address);
        helpers.setValue(registrationPage.town.value, envConfig.town);
        helpers.setValue(registrationPage.postalCode.value, envConfig.postalCode);
    },

    selectProductFromDropdown: () => {
        if (browser.isVisible(registrationPage.dropDown.value)) {
            browser.selectByIndex(registrationPage.dropDown.value, 1);
        }
    },

    selectTitleFromDropdown: () => {
        browser.selectByIndex(registrationPage.titleDropDown.value, 1);
    },

    submitRegistrationForm: () => {
        helpers.clickElementFromListOfElements(registrationPage.submitButton.value, 0);
        timeResetPasswordRequested = moment();
    },

    verifyRegistration: () => {
        let successMessageExist = browser.isExisting(registrationPage.successMessage.value);
        expect(successMessageExist).to.equal(true);
    },

    clickFindCustomerNumber: () => {
        helpers.clickElementFromListOfElements(registrationPage.findCustomerNumberLink.value, 0);
    },

    clickSelectOptionCustomerType: () => {
        helpers.click(registrationPage.selectDropdownCustomerNumber.value);
    },

    selectOptionHNKDirectCustomer: () => {
        helpers.click(registrationPage.optionHeinekenDirectCustomer.value);
    },

    checkCustomerNumberFromInput: () => {
        let placeholderText = helpers.getPlaceholderValue((registrationPage.customerNumberInputField).value);
        let customerNumber = helpers.extractDigitsFromString(placeholderText);
        expect(helpers.verifyTextMatch(customerNumber)).to.equal(true);
    },

    checkCustomerNumberFromPopup: () => {
        helpers.waitElementEnabled(registrationPage.customerNumberPopup.value);
        let popupText = browserTextUtility.getElementTextFromListOfElements(registrationPage.customerNumberPopup.value, 0);
        let customerNumber = helpers.getCustomerIdDigits(popupText);
        expect(helpers.verifyTextMatch(customerNumber)).to.equal(true);
    },

};

module.exports = registrationPage;
