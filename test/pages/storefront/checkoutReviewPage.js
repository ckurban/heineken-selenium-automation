const orderUtility = require('../../utils/orderUtility');
const browserTextUtility = require('../../utils/browserTextUtility');

const checkoutReviewPage =  {

    /**
     * Checkout | Order Review page
     */

    pageId:                            {value:  '.page-orderReview'},
    productAmountInputField:           {value:  '[data-product-id="'},
    tAndCcheckbox:                     {value:  '#termsAndConditionsChecked-wrapper label'},
    tAndCcheckboxCloseButton:          {value:  '#modal-terms-and-conditions > button'},
    inputFieldEmptyKegs:               {value:  '[name="emptyKegs"]'},
    inputFieldCrates:                  {value:  '[name="emptyCrates"]'},
    alternativeProduct:                {value:  'zzzzzz'},
    priceTotalValue:                   {value:  '.total-price__list__value'},
    priceTotalTerm:                    {value:  '[class="total-price__list__term"]'},
    confirmOrderButton:                {value:  'input.button.atm-confirmOrder'},
    emptyKegLineList:                  {value:  'ul>li.tbl.tbl--left-reduced.js-emptyKegLineList'},
    deliveryDate:                      {value:  'p.order-delivery-date'},
    closeRecentlyAddedProducts:        {value:  '.product-entry__close'},
    deliveryType:                      {value:  '[class="calendar__delivery-type"]'},
    kegLineInput:                      {value:  '.js-keglineCode'},


    confirmOrder: () => {
        if (browser.isVisible(checkoutReviewPage.tAndCcheckbox.value)) {
            browser.leftClick(checkoutReviewPage.tAndCcheckbox.value, 0, 0 );
            helpers.clickElementFromListOfElements(checkoutReviewPage.tAndCcheckbox.value, 0);
            helpers.clickElementFromListOfElements(checkoutReviewPage.tAndCcheckboxCloseButton.value, 0);
        }
        helpers.waitElementEnabled(checkoutReviewPage.confirmOrderButton.value);
        helpers.clickElementFromListOfElements(checkoutReviewPage.confirmOrderButton.value, 0);
    },

    retrievePriceTotalValue:() => {
        if (browser.isExisting(checkoutReviewPage.priceTotalValue.value)) {
            if (userCategory === constants.userCategory.uk) {
                orderUtility.orderTotal = browserTextUtility.getElementTextFromListOfElements(checkoutReviewPage.priceTotalValue.value, 2);
            } else {
                orderUtility.orderTotal = browserTextUtility.getElementTextFromListOfElements(checkoutReviewPage.priceTotalValue.value, 3);
            }
        }
    },

    verifyProductAmount: (desiredAmount) => {
        let inputField = checkoutReviewPage.productAmountInputField.value + helpers.getProductCode() + '"] input';
        browser.waitForExist(inputField);
        browser.waitForVisible(inputField);
        let actual = browser.getAttribute(inputField, 'value');
        expect(actual).to.equal(desiredAmount);
    },

    enterReturningEmptyKegsQuantity: (quantity) => {
        helpers.setValueToElementFromListOfElements(checkoutReviewPage.inputFieldEmptyKegs.value, 0, quantity);
    },

    enterReturningCratesQuantity: (quantity) => {
        helpers.setValueToElementFromListOfElements(checkoutReviewPage.inputFieldCrates.value, 0, quantity);
    },

    verifyEmptyKegQuantitySpinnerZero: () => {
        let actual = helpers.getElementAttributeValueFromListOfElements(checkoutReviewPage.inputFieldEmptyKegs.value, 0, 'value');
        actual = parseFloat(actual);
        expect(actual).to.equal(0);
    },

    verifyCratesQuantitySpinnerZero: () => {
        let actual = helpers.getElementAttributeValueFromListOfElements(checkoutReviewPage.inputFieldCrates.value, 0, 'value');
        actual = parseFloat(actual);
        expect(actual).to.equal(0);
    },

    verifyAlternativeProductVisible: () => {
        let sku = browserTextUtility.getElementTextFromListOfElements(checkoutReviewPage.alternativeProduct.value, 0);
        expect(sku).to.equal(envConfig.products.product04);
    },

    verifyVatSegregation: (displayedFlag) => {
        let regex = /^[VAT]+ \d{1,2}%.*$/;
        let isVatDividedByPercentage = helpers.isElementPresentInList(checkoutReviewPage.priceTotalTerm.value, envConfig.searchMode.pattern, regex);
        expect(isVatDividedByPercentage).to.equal(displayedFlag);
    },

    verifyPriceLineVisible: (priceLineLabelText, displayedFlag) => {
        let isPriceLineVisible = helpers.isElementPresentInList(checkoutReviewPage.priceTotalTerm.value, envConfig.searchMode.find, priceLineLabelText);
        expect(isPriceLineVisible).to.equal(displayedFlag);
    },

    verifyPayUsingDebitCreditCardButton: (expectedText) => {
        const orderConfirmationButtonText = browser.getAttribute(checkoutReviewPage.confirmOrderButton.value, 'value');
        expect(orderConfirmationButtonText).to.equal(expectedText);
    },

    verifyEmptyKegComponent:()=>{
     expect(browser.isExisting(checkoutReviewPage.emptyKegLineList.value)).to.equal(false);
    },

    verifyDeliveryCalendarDisplayed: ()=>{
        let deliveryCalendar =  browser.isExisting(checkoutReviewPage.deliveryType.value);
        expect(deliveryCalendar).to.equal(false);

    },

    compareAmendedDeliveryDate:()=> {
        browser.isExisting(checkoutReviewPage.deliveryDate.value);
        let amendOrderDeliveryDate = browser.getText(checkoutReviewPage.deliveryDate.value);
        logger.info('cheDdate',amendOrderDeliveryDate);
        expect(amendOrderDeliveryDate).to.includes(new Date().getFullYear());

    },

    clickOnAmendedConfirmOrder:()=>{
        browser.waitForVisible(checkoutReviewPage.confirmOrderButton.value);
        helpers.click(checkoutReviewPage.confirmOrderButton.value);
    },

    enterKeglineValues: () => {
        browser.waitForVisible(checkoutReviewPage.kegLineInput.value);
        const elements = browser.elements(checkoutReviewPage.kegLineInput.value);
        elements.value.forEach(element => {
            let kegValue = checkoutReviewPage.randomXToY(1, 9999).toString();
            browser.elementIdClear(element.ELEMENT);
            browser.elementIdValue(element.ELEMENT, kegValue);
        })
    },

    randomXToY: (minVal, maxVal) => {
        return Math.round(minVal + (Math.random() * (maxVal - minVal)));
    }
};

module.exports = checkoutReviewPage;
