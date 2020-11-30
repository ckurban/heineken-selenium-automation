const paymentGatewayPage =  {

    /**
     * Payment Gateway page
     */

    cardholderNameInputField:                        {value : '[id="Ecom_Payment_Card_Name"]'},
    cardNumberInputField:                            {value : '[id="Ecom_Payment_Card_Number"]'},
    expiredMonthDropDown:                            {value : '[id="Ecom_Payment_Card_ExpDate_Month"]'},
    expiredMonthDropDownOption:                      {value : '[id="Ecom_Payment_Card_ExpDate_Month"] option[value="12"]'},
    expiredYearDropDown:                             {value : '[id="Ecom_Payment_Card_ExpDate_Year"]'},
    expiredYearDropDownOption:                       {value : '[id="Ecom_Payment_Card_ExpDate_Year"] option[value="2022"]'},
    verificationCodeInputField:                      {value : '[id="Ecom_Payment_Card_Verification"]'},
    paymentButton:                                   {value : 'input#submit3.ncol'},
    okButton:                                        {value : '#Submit'},


    fillOutCardDetails: () => {
        helpers.setValue(paymentGatewayPage.cardholderNameInputField.value, envConfig.mastercardCardholderName);
        helpers.setValue(paymentGatewayPage.cardNumberInputField.value, envConfig.mastercardCardholderNumber);

        helpers.click(paymentGatewayPage.expiredMonthDropDown.value);
        helpers.click(paymentGatewayPage.expiredMonthDropDownOption.value);
        helpers.click(paymentGatewayPage.expiredYearDropDown.value);
        helpers.click(paymentGatewayPage.expiredYearDropDownOption.value);
        helpers.setValue(paymentGatewayPage.verificationCodeInputField.value, envConfig.mastercardVerificationCode);
    },

    submitPayment: () => {
        helpers.click(paymentGatewayPage.paymentButton.value);
    },

    clickOk: () => {
        expect(browser.isExisting(paymentGatewayPage.okButton.value)).to.equal(true);
        helpers.click(paymentGatewayPage.okButton.value);
    }

};

module.exports = paymentGatewayPage;
