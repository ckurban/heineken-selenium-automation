let registrationUtility = require('../../utils/registrationUtility.js');

const awrsPage =  {

    /**
     * AWRS page
     */

    pageId:                                         {value : '.page-heinekenAwrsPage'},
    name:                                           {value : '#awrs-name'},
    companyPosition:                                {value : '#awrs-company-position'},
    companyEmail:                                   {value : '#awrs-email'},
    companyName:                                    {value : '#awrs-company-name'},
    companyAddress:                                 {value : '#awrs-company-address'},
    refNumber:                                      {value : '#awrs-ref-number'},
    submitButton:                                   {value : '[type="submit"]'},

    submitCompleteForm: () => {

        helpers.assertPageId(awrsPage.pageId.value);

        let outletName = helpers.getCurrentDateTimeFormatted();

        registrationUtility.email = envConfig.users.automated.username;

        helpers.setValue(awrsPage.name.value, outletName);
        helpers.setValue(awrsPage.companyPosition.value, envConfig.automatedName);
        helpers.setValue(awrsPage.companyEmail.value, registrationUtility.email);
        helpers.setValue(awrsPage.refNumber.value, envConfig.customerNumber);
        helpers.setValue(awrsPage.companyName.value, outletName );
        helpers.setValue(awrsPage.companyAddress.value, envConfig.address);

        helpers.click(awrsPage.submitButton.value);
    },
};

module.exports = awrsPage ;
