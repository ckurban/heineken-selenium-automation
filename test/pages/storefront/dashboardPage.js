let element, productCode, buttonAddToBasket;
const browserWaitUtility = require('../../utils/browserWaitUtility');
const browserTextUtility = require('../../utils/browserTextUtility');

const dashboardPage =  {

    /**
     * Dashboard page
     */

    pageId:                                       {value : '.page-heinekenDashboardPage'},
    logoLink:                                     {value : '[class="logo__link"]'},
    searchInputField:                             {value : '[id="search-form-global"]'},
    searchResultItems:                            {value : '#ui-id-1 li[class="global-search__result ui-menu-item"]'},
    product:                                      {value : '[id=product-entry-'},
    getInTouchDropDown:                           {value : 'button[data-toggle-target=".get-in-touch__dropdown"]'},
    sendMessageButton:                            {value : 'div.get-in-touch__entry > a'},
    buttonAddToBasketOnSearchResult:              {value : '[id^="product-entry-"] div.product-entry__action div button[class="button has-icon-left button--inverse js-addToCart"]'},
    warningMessageForSalesBlocked:                {value : '[class="well well--message well--error"]'},
    notificationCloseButton:                      {value : '[class="notification__close"]'},
    searchButton:                                 {value : '.global-search__submit'},
    searchedProductList:                          {value : '[class="product-entry__code"]'},
    ButtonIconCustomerSpecific:                   {value: '.atm-discountDescription'},
    warningMessageForSalesBlockedOnPrompt:        {value: '#add-to-cart-modal div.modal-overlay--content div.table-content'},

    goToDashboardViaLogo: () => {
        helpers.click(dashboardPage.logoLink.value);
        helpers.assertPageId(dashboardPage.pageId.value);
    },

    closeNotification: () =>{
        if (browser.isVisible(dashboardPage.notificationCloseButton.value)){
            helpers.click(dashboardPage.notificationCloseButton.value);
        }
    },

    assertPageId: () =>{
        helpers.assertPageId(dashboardPage.pageId.value);
    },

    searchForProduct: (productCode) => {
        if (envConfig.profile === 'produk') {
            productCode = envConfig.products.product04
        }
        browser.setValue(dashboardPage.searchInputField.value, productCode)
    },

    addToBasketWithProductCode: () => {
        browserWaitUtility.waitUntilDOMCompletelyLoaded();
        dashboardPage.getProductElement();
        helpers.click(dashboardPage.getProductAddToBasketButton());
    },

    addToBasketOnSearchOverlayResult: () => {
        browserWaitUtility.waitUntilDOMCompletelyLoaded();
        let button = helpers.getFirstElementFromListOfElements(dashboardPage.buttonAddToBasketOnSearchResult.value);
        browser.elementIdClick(button.ELEMENT);
    },

    searchAndAddToBasketOverSearchOverlay: () => {
        browserWaitUtility.waitUntilDOMCompletelyLoaded();
        let productCode = envConfig.productCode[0];
        helpers.setProductCode(productCode);
        dashboardPage.searchForProduct(productCode);
        dashboardPage.addToBasketWithProductCode();
    },


    clickOnGetInTouchDropDown: () => {
        helpers.clickElementFromListOfElements(dashboardPage.getInTouchDropDown.value, 0);
    },

    clickOnSendMessageButton: () => {
        helpers.clickElementFromListOfElements(dashboardPage.sendMessageButton.value, 0);
    },

    verifySearchResult: () => {
        browser.waitForVisible(dashboardPage.searchResultItems.value);
        let items = browser.elements(dashboardPage.searchResultItems.value);
        expect(items.value.length).to.be.gte(envConfig.minimumAmountOfProducts);
    },

    verifySalesBlockedWarningMessage:() =>{
        let warning = browser.isEnabled(dashboardPage.warningMessageForSalesBlocked.value);
        expect(warning).to.equal(true);
    },

    verifyFooterColumn: (array, columnNumber)=>{

        for (let second = 0; second < array.length; second++) {

            let selector = "[id='footer'] ul li:nth-child(" + columnNumber + ") ul li:nth-child(" + (second + 1) + ")";

            browser.leftClick(selector,0,0);
            let actual = browserTextUtility.getElementTextFromListOfElements(selector, 0);

            expect(actual).equal(array[second][1]);

        }

    },

    verifyFooter: (data) => {
        let aboutHeineken, purchase, help;
        //TODO: Make it configurable solution array of array - remove hardcoded values
        aboutHeineken = helpers.filter(data, 'O Heineken');
        purchase = helpers.filter(data, 'Nákup');
        help = helpers.filter(data, 'Pomoc a kontakt');

        dashboardPage.verifyFooterColumn(aboutHeineken, 2);
        dashboardPage.verifyFooterColumn(purchase, 3);
        dashboardPage.verifyFooterColumn(help, 4);
    },

    /**
     *
     * Below written code is to get dynamic elements on Search Result Page
     */

    getProductElement: () => {
        element = dashboardPage.product.value + productCode + ']';
        element = element.toString();

        return element;
    },

    getProductAddToBasketButton: () => {
        buttonAddToBasket = element + ' [data-product-id-ref=\'' + productCode + '\']';
        return buttonAddToBasket;
    },

    clickOnSearchButton: () => {
        helpers.click(dashboardPage.searchButton.value);
    },

    verifySearchResultOnProductList: (productCode) => {
        let firstSearchedProduct = browserTextUtility.getElementTextFromListOfElements(dashboardPage.searchedProductList.value, 0);
        expect(firstSearchedProduct).to.equal(envConfig.productCode[0]);
    },

    verifyProductPriceOnSearchOverlay: (expectedPrice) => {
        let productPrice = browserTextUtility.getText(dashboardPage.getProductPriceOnSearchOverlaySelector());
        productPrice = helpers.getPriceWithoutCurrency(productPrice);
        expect(productPrice).to.equal(Number(expectedPrice));
    },

    getProductPriceOnSearchOverlaySelector: () => {
        return 'article[data-product-id="' + helpers.getProductCode() + '"] li.is-price span';
    },

    verifySalesBlockedWarningMessageOnPrompt: () => {
        let warningMessageCssSelector = dashboardPage.warningMessageForSalesBlockedOnPrompt.value;

        browser.waitForExist(warningMessageCssSelector);
        browser.waitForVisible(warningMessageCssSelector);

        let warningMessageVisible = browser.isVisible(warningMessageCssSelector);
        expect(warningMessageVisible).to.equal(true);

        let warningMessageText = browserTextUtility.getText(warningMessageCssSelector);
        expect(warningMessageText).to.equal(i18n.__('warningMessageForSalesBlockedOnPrompt'));
    }
};

module.exports = dashboardPage;
