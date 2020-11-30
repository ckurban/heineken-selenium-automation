const moment = require('moment');

let outletName, timeResetPasswordRequested;


const registrationPageFR =  {

    /**
     * Registration page FR
     */

    pageId:                            {value : '.page-registration'},
    username:                          {value : '#username'},
    outletName:                        {value : '#outletName'},
    email:                             {value : '#email'},
    acceptCookie:                      {value : 'body > div.cookie-notification > div > div > div.cookie-notification__button > button'},
    submitButton:                      {value : 'button[type="submit"]'},
    successMessage:                    {value : 'div.well.well--message.well--success > div'},


    submitCompleteForm: () => {
        outletName = helpers.getCurrentDateTimeFormatted();
        let email = envConfig.users.automated.username;

        registrationPageFR.fillOutForm(email, outletName);

        registrationPageFR.submitRegistrationForm();
    },

    fillOutForm: (email, outletName ) => {

        helpers.setValue(registrationPageFR.username.value, envConfig.users.shipTo.username);
        //tests outlet is the id for the registration validation of the gmail client
        helpers.setValue(registrationPageFR.outletName.value, outletName);
        helpers.setValue(registrationPageFR.email.value, email);
    },

    submitRegistrationForm: () => {
        helpers.click(registrationPageFR.submitButton.value);
        timeResetPasswordRequested = moment().utc().format();
    },

    verifyRegistration: () => {
        let successMessageExist = browser.isExisting(registrationPageFR.successMessage.value);
        expect(successMessageExist).to.equal(true);
    },
};

module.exports = registrationPageFR;
