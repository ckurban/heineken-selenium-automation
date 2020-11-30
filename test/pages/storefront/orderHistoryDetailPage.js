const browserTextUtility = require('../../utils/browserTextUtility');
const orderUtility = require('../../utils/orderUtility');
const checkoutReviewPage = require('./checkoutReviewPage');

const orderHistoryDetail = {

    pageId:                     {value:'.page-heinekenAccountOrderHistoryDetailPage'},
    orderDate:                  {value: '.order-history__detail--title span'},
    orderDetails:               {value: '.order-history__detail--desc'},
    orderDeliveryDate:          {value: '.order-history__detail--desc>span'},
    orderStatus:                {value: '.product-list--status--tooltip'},
    addToOrder:                 {value: '.add-to-order'},
    orderAmendPopup:            {value: '.modal-overlay--content>.table-content h3'},
    acceptAmend:                {value: '.button--accept'},
    cancelButton:               {value:   '.cancel-order'},
    cancelChangesPopup:         {value:'.modal-overlay--content>.table-content p'},
    buttonDecline:              {value:'.button--decline'},
    miniBasketIcon:             {value: '[class="counter-bubble__icon icon icon--cart"]'},
    orangeCancelNotification:   {value:'#notifications span'},
    cancelChangesButton:        {value:'.cancel-order'},
    basketEmptyMsg:             {value:'.js-cartFlyoutContent p.flyout__info-text'},
    cartQuantityCount:          {value:'span.counter-bubble__quantity[data-counter-type="cart-counter"]'},
    orderAmendContentHeader:    {value:'.order-change--content h3'},
    orderAmendContent:          {value:'.order-change--content >p'},
    orderAmendCutOffDateTime:   {value:'.order-change--content  b'},
    orderAmendNotification:     {value:'.order-change-widget--content p'},
    orderAmendNotificationDate: {value:'.order-change-widget--content p b'},
    rejectMessage:              {value: '.product-entry__rejected-message'},
    pdpLink:                    {value: '.product-entry__body > h2 > a'},
    productTitle:               {value: 'h2.product-entry__title'},
    listOfItems:                {value:'.product-list--items h3'},
    ProductCode:                {value:'.product-entry__code'},
    productQuantity:            {value:'input.form-quantity__input[value]'},
    productPrice:               {value: '.product-entry__price span'},
    totalValue:                 {value:'.total-price__list__value--section'},
    newLabel:                   {value: '.product-entry__right--new-label'},
    allTotals:                  {value: '.total-price__list__value'},

    retrieveOrderDateAndVerifyDate: () => {
        const date = browserTextUtility.getText(orderHistoryDetail.orderDate.value);
        // compares the extracted date to today's date.
        expect(date).to.equal(new Date().toISOString().slice(0, 10).split('-').reverse().join('/'));
         logger.info('DateFormat', new Date().toISOString().slice(0, 10).split('-').reverse().join('/'));
    },

    retrieveDeliveryDateAndVerifyDateIsCorrect: () => {
        const selector = orderHistoryDetail.orderDetails.value + ' span';
        const dateText = browserTextUtility.getElementTextFromListOfElements(selector, 0);
        // compares the delivery date
        expect(dateText).includes(new Date().getFullYear());
    },

    retrieveDeliveryDate:()=>{
        browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.orderDetails.value + ' span', 0)
    },

    retrieveOrderNumberAndVerifyCorrect: () => {
        const selector = orderHistoryDetail.orderDetails.value + ' span';
        const orderNumber = browserTextUtility.getElementTextFromListOfElements(selector, 1);
        expect(orderNumber).to.equal(orderUtility.orderNumber);
    },

    retrieveOrderStatusAndVerifyOrderStatus: (expectedStatus) => {
        const status = browserTextUtility.getText(orderHistoryDetail.orderStatus.value).toLowerCase();
        expect(status).to.includes(expectedStatus);
    },

    retrieveProductAndVerifyProductCodeAndQuantityAreCorrect: (productCode, quantity) => {
        const productArticle = "article[data-product-id='" + productCode + "']";
        const codeSelector = productArticle + ' [class=product-entry__code]';
        const qtySelector = productArticle + ' [class="form-quantity__input form-control"]';
        expect(productCode).to.equal(browserTextUtility.getText(codeSelector));
        expect(quantity).to.equal(browser.getValue(qtySelector));
    },

    retrievePriceTotalsAndVerifyTheyAreCorrect: (total) => {
        checkoutReviewPage.retrievePriceTotalValue;
        expect(orderUtility.orderTotal).to.includes(total);
    },

    verifyAddToOrderButtonPresentAndClick: (expectedText) => {
        browser.waitForVisible(orderHistoryDetail.addToOrder.value);
        expect(browser.getText(orderHistoryDetail.addToOrder.value).toLowerCase()).to.equal(expectedText);
        browser.click(orderHistoryDetail.addToOrder.value);
    },

    verifyOrderAmendPopupDisplayed: (expectedText) => {
        browser.waitForVisible(orderHistoryDetail.orderAmendPopup.value);
        expect(browser.getText(orderHistoryDetail.orderAmendPopup.value).toLowerCase()).to.includes(expectedText.toLowerCase());
    },

    verifyYesTextAndClick: () => {
        browser.waitForVisible(orderHistoryDetail.acceptAmend.value);
        helpers.clickElementFromListOfElements(orderHistoryDetail.acceptAmend.value,0);

    },

    verifyCancelButton:(cancelBtn)=>{
        browser.waitForVisible(orderHistoryDetail.cancelButton.value);
        let cancelBtnTxt =  browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.cancelButton.value,1);
        expect(cancelBtnTxt).to.equal(cancelBtn);
    },


    clickOnCancelButton:()=>{
        browser.waitForVisible(orderHistoryDetail.cancelButton.value);
        helpers.clickElementFromListOfElements(orderHistoryDetail.cancelButton.value, 1);
    },

    verifyAddToOrderButtonNotVisible:(addToOrderBtn)=>{
        expect(browser.isExisting(orderHistoryDetail.addToOrder.value)).to.equal(false);
    },

    verifyCancelChangesPopUpDisplayed:(expectedText)=>{
        browser.waitForVisible(orderHistoryDetail.cancelChangesPopup.value);
        expect(browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.cancelChangesPopup.value,0).toLowerCase()).to.includes(expectedText.toLowerCase());
    },

    verifyCancelPopUpYesNOBtns:()=>{
        browser.waitForVisible(orderHistoryDetail.acceptAmend.value);
        expect(browser.isExisting(orderHistoryDetail.acceptAmend.value)).to.equal(true);
        browser.waitForVisible(orderHistoryDetail.buttonDecline.value);
        expect(browser.isExisting(orderHistoryDetail.buttonDecline.value)).to.equal(true);
    },

    verifyAddToOrderButtonVisible:()=>{
        browser.isExisting(orderHistoryDetail.addToOrder.value);
        expect(browser.isVisible(orderHistoryDetail.addToOrder.value)).to.equal(true);
    },

    verifyBasketQuantity:()=>{
        browser.waitForVisible(orderHistoryDetail.cartQuantityCount.value);
        let basketCount = browser.getValue(orderHistoryDetail.cartQuantityCount.value);
        expect(basketCount).to.equal(null);

    },

    verifyOrangeCancelNotificationDisplayed:()=>{
        browser.waitForVisible(orderHistoryDetail.orangeCancelNotification.value);
        expect(browser.isExisting(orderHistoryDetail.orangeCancelNotification.value)).to.equal(true);

    },

    clickOnCancelChangesButton:()=>{
        browser.waitForVisible(orderHistoryDetail.cancelChangesButton.value);
        helpers.clickElementFromListOfElements(orderHistoryDetail.cancelChangesButton.value, 0);

    },

    verifyCancelChangesButtonDisplayed:()=>{
        browser.waitForVisible(orderHistoryDetail.cancelChangesButton.value);
        browser.isVisible(orderHistoryDetail.cancelChangesButton.value);
        let cancelChangesBtn =  browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.cancelChangesButton.value,0);
        expect(cancelChangesBtn).to.equal(i18n.__('cancelChangesBtnText'))
    },

    verifyOrderAmendedWidgetCutOffDate:()=>{
        browser.isVisible(orderHistoryDetail.orderAmendContentHeader.value);
        browser.isVisible(orderHistoryDetail.orderAmendContent.value);
        browser.isVisible(orderHistoryDetail.orderAmendCutOffDateTime.value);
        let orderAmendCutOff = browser.getText(orderHistoryDetail.orderAmendContent.value);
        let orderAmendCutOffDateAndTime = browser.getText(orderHistoryDetail.orderAmendCutOffDateTime.value);
        expect(orderAmendCutOff).to.includes(orderAmendCutOffDateAndTime);

    },

    verifyOrderAmendNotification:()=>{
        let oderAmendWidgetText = browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.orderAmendNotification.value,0);
        let orderAmendWidgetDate = browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.orderAmendNotificationDate.value,0);
        expect(oderAmendWidgetText).to.equal("YOU CAN CHANGE THIS ORDER UNTIL" + " " + orderAmendWidgetDate);
        expect(oderAmendWidgetText).to.includes(orderAmendWidgetDate);

    },

    verifyNotification:(notification)=>{
        let orangeNotification =   browser.getText(orderHistoryDetail.orangeCancelNotification.value);
        let orderNum = browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.orderDetails.value + ' span', 1);
        let notificationDeliveryDate = browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.orderDetails.value + ' span', 0);
        let cutOffTime = browser.getText(orderHistoryDetail.orderAmendCutOffDateTime.value);
        expect(orangeNotification).to.includes(orderNum,notificationDeliveryDate,cutOffTime);
        expect(browser.isVisible(orderHistoryDetail.orangeCancelNotification.value)).to.equal(true);
        },

    verifyDeliveryDate:()=>{
         browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.orderDeliveryDate.value, 0);
    },

    verifyRejectMessageIsDisplayed: (rejectMessage) => {
        browser.waitUntil(() => {
            browser.refresh();
            const visible = browser.isVisible(orderHistoryDetail.rejectMessage.value);
            return visible !== false
        });
      expect(browserTextUtility.getText(orderHistoryDetail.rejectMessage.value)).to.equal(rejectMessage);
    },

    verifyAddedItem: (new_item) =>{
        browser.refresh();
        browser.waitForVisible(orderHistoryDetail.ProductCode.value);
        expect(browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.ProductCode.value,1)).equal(new_item);
        },

    verifyNewLineItemDetails: (new_item, qty, entry_price, product_name) =>{
        browser.waitForVisible(orderHistoryDetail.ProductCode.value);
        expect(browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.ProductCode.value,1)).to.includes(new_item);

        browser.waitForVisible(orderHistoryDetail.productPrice.value);
        expect(browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.productPrice.value,1)).to.includes(entry_price);

        browser.isExisting(orderHistoryDetail.productTitle.value);
        expect(browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.productTitle.value,1)).to.includes(product_name);

    },

    verifyOrderLineItemsHaveBeenCombined: () => {
        browser.waitUntil(() => {
            browser.refresh();
            return browser.isExisting(orderHistoryDetail.newLabel.value) === false;
        });
    },

    verifyNewLabelOnAmendedLineItem: (lableText) => {
        browser.isExisting(orderHistoryDetail.newLabel.value);
        expect(browser.getText(orderHistoryDetail.newLabel.value)).to.equal(lableText.toUpperCase());
    },

    verifyTotalValue:(total_value) => {
        browser.waitUntil(() => {
           browser.refresh();
           browser.waitForVisible(orderHistoryDetail.totalValue.value);
           const totalPrice = browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.totalValue.value,1);
           return totalPrice.includes(total_value);
        });
    },


    verifyPdpLink:() => {
        browser.isExisting(orderHistoryDetail.pdpLink.value);
    },

    verifyTotalsDisplayAsZero: () => {
        browser.refresh();
        browser.waitForVisible(orderHistoryDetail.allTotals.value);
        const elements = browser.elements(orderHistoryDetail.allTotals.value);
        elements.value.forEach(element => {
            expect(element.getText()).to.equal('£0.00')
        })
    },

    verifyDeliveryPrice: (price) => {
        browser.waitForVisible(orderHistoryDetail.totalValue.value);
        browser.waitUntil(() => {
            browser.refresh();
            const deliveryPrice = browserTextUtility.getElementTextFromListOfElements(orderHistoryDetail.totalValue.value, 0);
            return deliveryPrice.includes(price);
        });
    },

    verifyAmendedItemHasBeenRemoved: (product) => {
        const productArticle = "article[data-product-id='" + product + "']";
        expect(browser.isVisible(productArticle)).to.equal(false);
    }
};

module.exports = orderHistoryDetail;
