const myCreditLimitsDetailsPage = require('./myCreditLimitsDetailsPage');
const browserTextUtility = require('../../utils/browserTextUtility');

const myCreditLimitsPage =  {

    /**
     * My Credit Limits page
     */

    pageId:                             {value : '.page-heinekenPermissionOverviewPage'},
    buttonAddCreditLimit:               {value : '[class="form-group clearfix"] [class="button button--inverse"]'},
    outletNumber:                       {value : '[data-label="Outlet number"]'},
    creditLimitName:                    {value : '[data-label="Credit limit name"] a'},


    clickAddCreditLimitButton: () => {
        helpers.click(myCreditLimitsPage.buttonAddCreditLimit.value);
    },

    getCreditLimitName: () => {
        let creditLimitName = helpers.getCreditLimitName();
        let element = helpers.getElementFromListOfElementsWithExpectedValue(myCreditLimitsPage.creditLimitName.value, creditLimitName);
        browser.elementIdClick(element.ELEMENT);
    },

    deleteCreditLimitIfExist: () => {
        let text;
        if (browser.isExisting(myCreditLimitsPage.outletNumber.value)) {

            text = browserTextUtility.getElementTextFromListOfElements(myCreditLimitsPage.outletNumber.value, 0);
        }
        if (text === envConfig.orderTemplateOutletNumber) {
            helpers.click(myCreditLimitsPage.creditLimitName.value);
            helpers.click(myCreditLimitsDetailsPage.deleteCreditLimitButton.value);
            helpers.click(myCreditLimitsDetailsPage.confirmCreditLimitDeletionButton.value);
        }
    },

    verifyNewlyCreatedCreditLimit: () => {
        let creditLimitName = helpers.getCreditLimitName();
        let actual = browserTextUtility.getText(myCreditLimitsPage.creditLimitName.value);
        expect(actual).to.equal(creditLimitName);
    }

};

module.exports = myCreditLimitsPage;
