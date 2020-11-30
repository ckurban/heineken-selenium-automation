const orderUtility = require('../../utils/orderUtility');
const browserTextUtility = require('../../utils/browserTextUtility');

const checkoutConfirmationPage =  {

    /**
     * Check Order Confirmation page
     */

    url: {value:  'huk/en/GBP/login'},
    pageId: {value:  '.page-heinekenOrderConfirmationPage'},
    success: {value : '[class="well__text"]'},
    backToDashboardButton: {value : 'a[href="/huk/en/GBP"].button.button--inverse'},
    orderReferenceNumber: {value : '.order-sap-number'},
    creditLimitExceededInfoMessage: {value: '.wrap-8--md .content:nth-child(2)'},
    orderConfirmationList: {value: '.order-confirmation ul li'},
    newLabel: {value: '.product-entry__right--new-label'},
    originalOrderTitle: {value: '.uppercase'},

    verifyOrderConfirmationPageId: () => {
        helpers.assertPageId(checkoutConfirmationPage.pageId.value);
    },

    verifyOrderConfirmation: () => {
        let message = browser.isVisible(checkoutConfirmationPage.success.value);
        expect(message).to.equal(true);
    },

    verifyOrderNumber: () => {
        let orderNumber = browser.getText(checkoutConfirmationPage.orderReferenceNumber.value);
        logger.info(' ======= ORDER REFERENCE =======  ', orderNumber);
        expect(orderNumber).to.not.be.empty;
        // set the order number here for it to be retrieved and used elsewhere:
        orderUtility.orderNumber = browser.getText(checkoutConfirmationPage.orderReferenceNumber.value);
        },

    clickBackToDashboard: () =>{
        helpers.waitElementAppear(checkoutConfirmationPage.backToDashboardButton.value);
        helpers.click(checkoutConfirmationPage.backToDashboardButton.value);
    },

    verifyCreditLimitExceededInfoMessage: (displayed) => {
        let creditLimitExceededInfoMessageExists = browser.isExisting(checkoutConfirmationPage.creditLimitExceededInfoMessage.value);
        if (displayed) {
           expect(creditLimitExceededInfoMessageExists).to.equal(true);
        } else {
            expect(creditLimitExceededInfoMessageExists).to.equal(false);
        }
    },

    verifyPriceIsDisplayed: () => {
        const orderTotal = browserTextUtility
                .getElementTextFromListOfElements(checkoutConfirmationPage.orderConfirmationList.value, 2);
        expect(orderTotal).to.includes(orderUtility.orderTotal);
    },

    verifyPriceIsNotDisplayed: () => {
        const elementCount = browser.elements(checkoutConfirmationPage.orderConfirmationList.value).value.length;
        expect(elementCount).to.equal(2); // two columns, excluding total
    },

    verifyDeliveryDateIsDisplayed: () => {
        const deliveryDate = browserTextUtility
            .getElementTextFromListOfElements(checkoutConfirmationPage.orderConfirmationList.value, 1);
        expect(deliveryDate).to.not.be.empty;
    },

    verifyRecentlyAddedOrdersIsDisplayedWithNewLabel: (labelText) => {
        const text = browser.getText(checkoutConfirmationPage.newLabel.value);
        expect(labelText).to.equal(text.toLowerCase());
    },

    verifyOriginalOrderIsSeparate: (product) => {
        const titleText = browserTextUtility.getElementTextFromListOfElements(checkoutConfirmationPage.originalOrderTitle.value, 1);
        expect(titleText).to.equal('YOUR ORIGINAL ORDER');
        const productArticle = "article[data-product-id='" + product + "']";
        expect(browser.isVisible(productArticle)).to.equal(true);
    },

    verifyOrderNumberIsTheSameAstheOriginalOrderNumber: () => {
        let orderNumber = browser.getText(checkoutConfirmationPage.orderReferenceNumber.value);
        expect(orderNumber).to.equal(orderUtility.orderNumber);
    },
};

module.exports = checkoutConfirmationPage;
