let currency;
const addToCartUtility = require('../../utils/addToCartUtility');
const browserWaitUtility = require('../../utils/browserWaitUtility');
const browserTextUtility = require('../../utils/browserTextUtility');

const cartPage = {

    /**
     * Basket - Cart  page
     */

    url:                               {value : 'search/show?text='},
    pageId:                            {value : '.page-heinekenCartPage'},
    confirmClearBasketButtonYes:       {value : '[class^="button button--inverse button--accept"]'},
    confirmClearBasketButtonNo:        {value : '[class="button button--default close-button button--decline"]'},
    addedNewProductTotalValue:         {value : '.product-entry__price>span'},
    priceTotalValue:                   {value : '[class="total-price__list__value"]'},
    priceTotalTerm:                    {value : '[class="total-price__list__term"]'},
    continueToCheckoutButtonActive:    {value : '.atm-proceedToCheckout'},
    continueToCheckoutButtonDisabled:  {value : 'button.atm-proceedToCheckout.disabled'},
    productAmountInputField:           {value : '[data-product-id="'},
    productCodeField:                  {value : 'form [id^="product-entry-"] [class="product-entry__code"]'},
    productAmountField:                {value : '[id="page"] .form-quantity input'},
    promotionProductCodeField:         {value : '.product-list--cart-free .product-entry__code'},
    cashButtonTooltip:                 {value : '.atm-paymentMethodTooltip'},
    cashButton:                        {value : '.atm-paymentMethodCash'},
    invoiceButton:                     {value : '.atm-paymentMethodInvoice'},
    quickAddInput:                     {value : '#quickadd'},
    productsInCart:                    {value : '[class="form form--cart js-cart-form"]'},
    existingItems:                     {value:'h2.uppercase'},
    successMessage:                    {value:'.well.well--success'},
    addedNewItemText:                  {value:'h2.uppercase'},
    clearRecentlyAddedProductsBtn:     {value:'.button.button--alternative'},
    removeAddedNewItemsPopUp:          {value:'.modal-overlay.standard-overlay '},
    confirmClearBasketButtonYes:       {value:'.button--accept.atm-clearbasket-yes'},
    declineButton:                     {value:'.button--decline.atm-clearbasket-no'},
    emptyBasketMsg:                    {value:'.well.well--message'},
    increaseQuantityButtons:           {value:'button i.icon.icon--plus'},
    progressBar:                       {value:'.progress-indicator ul'},
    buttonDecline:                     {value:'.button--decline'},
    globalSearchBar:                   {value:'#search-form-global'},
    acceptAmend:                       {value: '.button--accept'},
    orangeCancelNotification:          {value:'#notifications span'},
    disabledItems:                     {value: '.disabled-items'},



    captureSubtotalPrice: () => {
        let price = browserTextUtility.getElementTextFromListOfElements(cartPage.priceTotalValue.value, 0);
        currency = helpers.getCurrency(price);
        price = helpers.getPriceWithoutCurrency(price);
        return price;
    },

    captureDeliveryPrice: () => {
        return browserTextUtility.getElementTextFromListOfElements(cartPage.priceTotalValue.value, 1);
    },

    captureTotalWithoutRPM: () => {
        let price = browserTextUtility.getElementTextFromListOfElements(cartPage.priceTotalValue.value, 2);
        return helpers.getPriceWithoutCurrency(price);
    },

    captureTotalWithRPM: () => {
        let price = browserTextUtility.getElementTextFromListOfElements(cartPage.priceTotalValue.value, 3);
        return helpers.getPriceWithoutCurrency(price);
    },

    captureVATPriceWithDelivery: (withDelivery) => {
        let index = 1;

        if (withDelivery) {
            index = 2;
        }

        let vat = browserTextUtility.getElementTextFromListOfElements(cartPage.priceTotalValue.value, index);
        vat = helpers.getPriceWithoutCurrency(vat);

        return vat;
    },

    captureTotalPriceWithDelivery: (withDelivery) => {
        let index = 2;

        if (withDelivery) {
            index = 3
        }

        return browserTextUtility.getElementTextFromListOfElements(cartPage.priceTotalValue.value, index);
    },

    clickToContinueToCheckoutButton: () => {
        browser.waitForVisible(cartPage.continueToCheckoutButtonActive.value);
        helpers.clickElementFromListOfElements(cartPage.continueToCheckoutButtonActive.value, 0);
    },

    enterDesiredAmount: (desiredAmount) => {
        helpers.getProductElement();
        helpers.setValueWithoutClearingForm(cartPage.productAmountInputField.value + helpers.getProductCode()+'"] input', desiredAmount);
    },

    selectPaymentType: (paymentType) => {

        paymentType = paymentType.toLowerCase();

        switch (paymentType){

            case 'cash':
                helpers.clickElementFromListOfElements(cartPage.cashButton.value, 0);
                break;

            case 'invoice':
                helpers.clickElementFromListOfElements(cartPage.invoiceButton.value, 0);
                break;

            default:
                helpers.clickElementFromListOfElements(cartPage.cashButton.value,0);
                break;

        }

    },

    verifyProductCode: (productCode) => {
        if (typeof productCode === 'undefined' || productCode === null){
            productCode = envConfig.productCode[0];
        }
        let actual = browserTextUtility.getElementTextFromListOfElements(cartPage.productCodeField.value, 0);
        expect(actual).to.equal(productCode);
    },

    verifyProductAmount: (desiredAmount) => {
        let actual = helpers.getElementAttributeValueFromListOfElements(cartPage.productAmountField.value, 0);
        expect(desiredAmount).to.equal(actual);
    },

    verifyPromotionProductInBasket: (offeredProductCode) => {
        browser.waitUntil(() => {
            browser.refresh();
            const actual = helpers.getElementFromListOfElementsWithExpectedValue(cartPage.promotionProductCodeField.value, offeredProductCode);
            return actual !== false
        });
    },

    verifySubtotalGreaterThanZero: () =>{
        let subtotal = cartPage.captureSubtotalPrice();
         subtotal = parseFloat(subtotal);

         expect(subtotal).to.be.above(0);
    },

    verifyVATGreaterThanZero: () =>{
        let vatTotal = cartPage.captureVATPriceWithDelivery(false);
         vatTotal = parseFloat(vatTotal);

         expect(vatTotal).to.be.above(0);
    },

    verifyVATEqualToZero: () => {
        let vatTotal = cartPage.captureVATPriceWithDelivery(false);
        vatTotal = parseFloat(vatTotal);

        expect(vatTotal).to.equal(0);
    },

    verifyTotalWithoutRPMGreaterThanZero: () => {
        let total = cartPage.captureTotalWithoutRPM();
        total = parseFloat(total);

        expect(total).to.be.above(0);
    },

    verifyTotalWithRPMGreaterThanZero: () => {
        let total = cartPage.captureTotalWithRPM();
        total = parseFloat(total);

        logger.info(' TOTAL ', total);
        expect(total).to.be.above(0);
    },

    verifyTotalWithoutRPMEqualToTotalWithRPM: () => {
        let totalWithoutRPM = cartPage.captureTotalWithoutRPM();
        let totalWithRPM = cartPage.captureTotalWithRPM();

        expect(totalWithoutRPM).to.equal(totalWithRPM);
    },

    verifyTotalWithoutRPMGreaterThanTotalWithRPM: () =>{
        let totalWithoutRPM = cartPage.captureTotalWithoutRPM();
        let totalWithRPM = cartPage.captureTotalWithRPM();

        totalWithoutRPM = parseFloat(totalWithoutRPM);
        totalWithRPM = parseFloat(totalWithRPM);

        expect(totalWithRPM).to.be.above(totalWithoutRPM);
    },

    verifyPaymentTypeDisplayed: () => {
        expect(browser.isVisible(cartPage.cashButton.value)).to.equal(true);
        expect(browser.isVisible(cartPage.invoiceButton.value)).to.equal(true);

    },

    verifyNoPaymentTypeDisplayed: () => {
        expect(browser.isVisible(cartPage.cashButton.value)).to.equal(false);
        expect(browser.isVisible(cartPage.invoiceButton.value)).to.equal(false);
    },

    verifyCashButtonTooltipExist: () => {
        expect(browser.isExisting(cartPage.cashButtonTooltip.value)).to.equal(true);
    },

    verifyContinueButtonDisabled: () => {
        expect(browser.isExisting(cartPage.continueToCheckoutButtonDisabled.value)).to.equal(true);
    },

    verifyContinueButtonEnabled: () => {
        expect(browser.isExisting(cartPage.continueToCheckoutButtonActive.value)).to.equal(true);
    },

    verifyButtonIconCustomerSpecificDisplayed: (displayed) => {
        let iconSelector = '.atm-discountDescription';
        if (displayed) {
            browser.waitUntil(function () {
                    return (browser.isExisting(iconSelector) === true);
                },envConfig.defaultWaitUntilTimeout,
                'Could not find element after: ' + envConfig.defaultWaitUntilTimeout,
                envConfig.defaultPollingTime);

            expect(browser.isExisting(iconSelector)).to.equal(true);
        } else {
            expect(browser.isExisting(iconSelector)).to.equal(false);
        }
    },

    verifyButtonIconCustomerSpecificDisplayedForProductAdContainer: (displayed) => {
        let iconSelectorSuffix = ' > div > div.product-entry__body > div > ul > li:nth-child(4) > span > i';
        let customerSpecificProductAdContainerSelector = "#product-entry-" + envConfig.products.customerSpecific;
        let salesOrgProductAdContainerSelector = "#product-entry-" + envConfig.products.salesOrgSpecific;

        let buttonOnCustomerSpecificContainer = browser.isExisting(customerSpecificProductAdContainerSelector + iconSelectorSuffix);
        let buttonOnSalesOrgContainer = browser.isExisting(salesOrgProductAdContainerSelector + iconSelectorSuffix);

        if (displayed) {
            expect(buttonOnCustomerSpecificContainer).to.equal(true);
        } else {
            expect(buttonOnSalesOrgContainer).to.equal(false);
        }
    },

    verifyProductPrice: (expectedPrice) => {
        let productPrice = browserTextUtility.getText(cartPage.getProductPriceSelector());
        productPrice = helpers.getPriceWithoutCurrency(productPrice);
        expect(productPrice).to.equal(Number(expectedPrice));
    },

    getProductPriceSelector: () => {
        return 'article[data-product-id="' + helpers.getProductCode() + '"] li.is-price span';
    },

    inputProductCodeIntoQuickAdd: (productCode) => {
        helpers.setProductCode(productCode);
        helpers.setValue(cartPage.quickAddInput.value, productCode);
    },

    addProductToBasketFromQuickSearch: (productCode) => {
        browserWaitUtility.waitUntilDOMCompletelyLoaded();
        const selector = 'article#product-entry-'+ productCode + ' a.js-addToCart';
        helpers.waitElementAppear(selector);
        helpers.click(selector);
        cartPage.retrieveAllBasketProducts();
    },

    retrieveAllBasketProducts: () => {
        browser.element(cartPage.productsInCart.value).$$('article').forEach(article => {
           addToCartUtility.products.push(article.getAttribute('data-product-id'));
        });
    },

    verifyRemoveProductPopUpDisplayed: (expectedText)=>{
        browser.waitForVisible(cartPage.removeAddedNewItemsPopUp.value);
        expect(browser.getText(cartPage.removeAddedNewItemsPopUp.value).toLowerCase())
            .to.includes(expectedText.toLowerCase());

    },

    increaseQuantityOfNewlyAddedProduct:(desiredAmount)=>{
        for( i = 1; i < desiredAmount; i++ ){
            helpers.clickElementFromListOfElements(cartPage.increaseQuantityButtons.value,0);
        }

    },

    verifyProgressBar:()=>{
    browser.waitForVisible(cartPage.progressBar.value);
    expect(browser.isExisting(cartPage.progressBar.value)).to.equal(true);
    },

    verifyNoTextAndClick:()=>{
        browser.waitForVisible(cartPage.buttonDecline.value);
        helpers.clickElementFromListOfElements(cartPage.buttonDecline.value,0);

    },

    verifySearchBarDisplayed:()=>{
        browser.waitForVisible(cartPage.globalSearchBar.value);
        expect(browser.isExisting(cartPage.globalSearchBar.value)).to.equal(true);

    },

    verifyOrangeCancelNotification:()=>{
        browser.waitForVisible(cartPage.orangeCancelNotification.value);
        expect(browser.isExisting(cartPage.orangeCancelNotification.value)).to.equal(true);

    },
    VerifyContinueToCheckoutBtnDisplayed:()=>{
        expect(browser.isExisting(cartPage.continueToCheckoutButtonActive.value)).to.equal(false);
    },


    verifyMyBasketEmptyMsg:()=>{
        let emptyMsg =  browserTextUtility.getElementTextFromListOfElements(cartPage.emptyBasketMsg.value, 2);
        expect(emptyMsg).to.equal(i18n.__('basketEmptyTxt'));
    },

    verifyNewlyAddedOrderTotal:()=>{
        let newlyAddedItemTotal = browserTextUtility.getElementTextFromListOfElements(cartPage.addedNewProductTotalValue.value, 0);
        let orderTotal = browserTextUtility.getElementTextFromListOfElements(cartPage.priceTotalValue.value, 0);
        expect(newlyAddedItemTotal).to.equal(orderTotal);
    },

    verifySuccessMsgOfNewlyAddedItem:()=>{
        expect(browser.isExisting(cartPage.successMessage.value)).to.equal(true);
        expect(addToCartUtility.products).to.contains(envConfig.products.product03);
    },

    verifyExistingItemsAreDisplayedAsDisabled: () => {
        // verifies the existence of the product within the disabled item class
        const disabledItems = browser.element(cartPage.disabledItems.value);
        const product = disabledItems.$(cartPage.productAmountInputField.value + 'PUK03'+'"]');
        expect(browser.isVisible(product.selector)).to.equal(true);
    }
};

module.exports = cartPage;

