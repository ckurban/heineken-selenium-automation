const registrationPage = require('../../storefront/registrationPage');
const moment = require('moment');

let outletName, timeResetPasswordRequested;


const registrationPageSK =  {

    /**
     * Registration page SK
     */

    pageId:                            {value : '.page-registration'},
    username:                          {value : '#username'},
    outletName:                        {value : '#outletName'},
    email:                             {value : '#email'},
    acceptCookie:                      {value : 'body > div.cookie-notification > div > div > div.cookie-notification__button > button'},
    submitButton:                      {value : 'button[type="submit"]'},
    successMessage:                    {value : 'div.well.well--message.well--success > div'},
    currentSupplierInput:              {value : '#currentSupplier'},


    submitCompleteForm: () => {
        outletName = helpers.getCurrentDateTimeFormatted();
        let email = envConfig.users.automated.username;

        registrationPage.fillPersonalDetails(email, outletName);
        registrationPage.fillOutletDetails(outletName);

        registrationPageSK.fillCurrentSupplierInfo();
        registrationPage.submitRegistrationForm();
    },

    fillCurrentSupplierInfo: () => {
        helpers.setValueToElementFromListOfElements(registrationPageSK.currentSupplierInput.value, 0, envConfig.automatedName);
    },


    submitRegistrationForm: () => {
        helpers.click(registrationPageSK.submitButton.value);
        timeResetPasswordRequested = moment().utc().format();
    },

    verifyMobileNumberNotExist: () => {
        expect(browser.isVisible(registrationPage.mobileNumber.value)).equal(false);
    },

    verifyRegistration: () => {
        let successMessageExist = browser.isExisting(registrationPageSK.successMessage.value);
        expect(successMessageExist).to.equal(true);
    },

};

module.exports = registrationPageSK;
