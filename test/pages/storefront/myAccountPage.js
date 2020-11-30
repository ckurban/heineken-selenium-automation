const paymentGatewayPage = require('./paymentGatewayPage');
const browserTextUtility = require('../../utils/browserTextUtility');


const myAccountPage =  {

    /**
     * My Account page
     */

    pageId:                                         {value : '.page-heinekenAccountSummaryPage'},
    buttonManageCreditLimits:                       {value : '[class="button button--default has-icon-left"]:nth-child(1) [class="icon icon--template"]'},
    buttonMakePayment:                              {value : '[data-tab-target="paymentDetailsTab"] [class="button button--inverse button--large"]'},
    buttonMakePaymentForTradeAccount:               {value : '[id="payment-button"]'},
    buttonPayNow:                                   {value : 'input[class="button button--inverse button--large"]'},
    buttonPayNowForTradeAccount:                    {value : 'input[class="button button--inverse"]'},
    dropdownSelectAccount:                          {value : '[class="top-header__text dropdown__trigger"]'},
    dropdownSelectAccountOption:                    {value : '[class="dropdown__wrapper"] ul li a'},
    paymentAmountInputField :                       {value : '[id="paymentAmt"]'},
    paymentAmountInputFieldForTradeAccount:         {value : '[id="amount"]'},
    paymentAcceptanceMessageField:                  {value : 'div #id-nlmftskj'},
    paymentAcceptanceMessageText:                   {value : 'Manageable: Payment Accepted'},
    buttonAwaitingApproval:                         {value : '[class="button button--default has-icon-left"]:nth-child(1) [class="icon icon--checkMark"]'},
    documentComponent:                              {value : 'div[class="widget widget--documents"]'},
    documentUrlSk:                                  {value : 'a[title="Vaše dokumenty"]'},
    orangeCancelNotification:                       {value : '.notification--cancel-order.notification--active'},


    clickManageCreditLimitsButton: () => {
        helpers.click(myAccountPage.buttonManageCreditLimits.value);
    },

    clickAwaitingApprovalButton: () => {
        browser.waitForVisible(myAccountPage.buttonAwaitingApproval.value);
        helpers.clickElementFromListOfElements(myAccountPage.buttonAwaitingApproval.value, 0);
    },

    clickUserDocumentButton: () => {
        if (userCategory === constants.userCategory.sk) {
            helpers.click(myAccountPage.documentUrlSk.value);
        } else {
            const documentComponent = $(myAccountPage.documentComponent.value);
            documentComponent.$('a').click();
        }
    },

    clickMakePaymentButton: () => {
        helpers.click(myAccountPage.buttonMakePayment.value);
    },

    clickSelectAccountDropDown: () => {
        helpers.click(myAccountPage.dropdownSelectAccount.value);
    },

    clickSelectAccountDropDownOption: () => {
        helpers.clickElementFromListOfElements(myAccountPage.dropdownSelectAccountOption.value, 0);
    },

    clickMakePaymentForTradeAccount: () => {
        helpers.click(myAccountPage.buttonMakePaymentForTradeAccount.value);
    },

    clickPayNowButton: () => {
        helpers.clickElementFromListOfElements(myAccountPage.buttonPayNow.value,0);
    },

    clickPayNowButtonForTrade: () => {
        helpers.click(myAccountPage.buttonPayNowForTradeAccount.value);
    },

    enterPaymentAmount: () => {
        helpers.setValue(myAccountPage.paymentAmountInputField.value, envConfig.paymentAmount);
    },

    enterPaymentAmountForTradeAccount: () => {
        helpers.setValue(myAccountPage.paymentAmountInputFieldForTradeAccount.value, envConfig.paymentAmount);
    },

    makePaymentOverTradeSummary: () => {
        myAccountPage.clickMakePaymentButton();
        myAccountPage.enterPaymentAmount();
        myAccountPage.clickPayNowButton();
       browser.click('input.NCOLINIM');
        paymentGatewayPage.fillOutCardDetails();
        paymentGatewayPage.submitPayment();
        paymentGatewayPage.clickOk();
    },

    makePaymentOverTradeAccount: () => {
        myAccountPage.clickSelectAccountDropDown();
        myAccountPage.clickSelectAccountDropDownOption();
        myAccountPage.clickMakePaymentForTradeAccount();
        myAccountPage.enterPaymentAmountForTradeAccount();
        myAccountPage.clickPayNowButtonForTrade();
        browser.click('input.NCOLINIM');
        paymentGatewayPage.fillOutCardDetails();
        paymentGatewayPage.submitPayment();
        paymentGatewayPage.clickOk();
    },

    verifyPaymentAcceptance: () => {
        let message = browserTextUtility.getElementTextFromListOfElements(myAccountPage.paymentAcceptanceMessageField.value, 0);
        message = message.trim();
        expect(message).to.include(myAccountPage.paymentAcceptanceMessageText.value)
    },

    verifyOrangeNotification:()=>{
       browser.waitForVisible(myAccountPage.orangeCancelNotification.value);
       expect(browser.isExisting(myAccountPage.orangeCancelNotification.value)).to.equal(true);
    },
};

module.exports = myAccountPage;
