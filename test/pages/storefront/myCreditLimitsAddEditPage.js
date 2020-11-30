const myCreditLimitsAddEditPage =  {

    /**
     * My Credit Limits Add Edit page
     */

    pageId:                             {value : '.page-heinekenAddPermissionPage'},
    buttonAddCreditLimit:               {value : '[class="form-group clearfix"] [class="button button--inverse"]'},
    dropdownSelectCreditLimit:          {value : '#b2BPermissionTypeDataCode'},
    dropdownPerOrderOption:             {value : '[data-value="B2BOrderThresholdPermission"]'},
    dropdownSelectOutlet:               {value : '#parentUnitName'},
    creditLimitNameInputField:          {value : '#permission-id'},
    setLimitAmountInputField:           {value : '#treshold-value'},
    submitButton:                       {value : '#submitasdkbwiq'},
    creditLimitCreatedSuccessMessage:   {value : '.well.well--message.well--success'},


    fillOutAddCreditLimitForm: () => {
        let creditLimitName = envConfig.automatedName + helpers.getCurrentDateTimeFormatted();
        helpers.setCreditLimitName(creditLimitName);
        helpers.click(myCreditLimitsAddEditPage.buttonAddCreditLimit.value);
        helpers.waitElementEnabled(myCreditLimitsAddEditPage.dropdownSelectCreditLimit.value);
        browser.selectByIndex(myCreditLimitsAddEditPage.dropdownSelectCreditLimit.value, 1);
        helpers.waitElementEnabled(myCreditLimitsAddEditPage.dropdownSelectOutlet.value);
        browser.selectByIndex(myCreditLimitsAddEditPage.dropdownSelectOutlet.value, 2   );
        helpers.setValue(myCreditLimitsAddEditPage.creditLimitNameInputField.value, creditLimitName);
        helpers.setValue(myCreditLimitsAddEditPage.setLimitAmountInputField.value, envConfig.amounts.creditLimitAmount);
        helpers.clickElementFromListOfElements(myCreditLimitsAddEditPage.submitButton.value, 0);
    },

    verifyNotification: () => {
        let element = helpers.getLastElementFromListOfElements(myCreditLimitsAddEditPage.creditLimitCreatedSuccessMessage.value);
        let displayed = browser.elementIdDisplayed(element.ELEMENT).value;
        expect(displayed).to.equal(true);
    }
};

module.exports = myCreditLimitsAddEditPage;
