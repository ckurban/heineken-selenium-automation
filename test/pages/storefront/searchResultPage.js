let element, productCode, productInputField;

const discountsPage = require('../../pages/storefront/sk/discountsPage');
const browserWaitUtility = require('../../utils/browserWaitUtility');
const addToCartUtility = require('../../utils/addToCartUtility');
const browserTextUtility = require('../../utils/browserTextUtility');

const searchResultPage = {

    /**
     * Search Result  page
     */

    url: {value: 'search/show?text='},
    pageId: {value: '.page-heinekenSearchResultsPage'},
    usernameInput: {value: '#username'},
    product: {value: '[class="product-list--search-results"] [id^=product-entry-'},
    availableProduct: {value: '[id="page"] [id^=product-entry][data-out-of-stock="false"]'},
    bundleProducts: {value: 'a[title="Bundle products"]'},
    categoryProducts: {value: 'div.filter div.block-list:nth-child(1) ul li:nth-child(1)'},
    bundlesMessageNotification: {value: '.modal-overlay--bundle-message'},
    spinner: {value: '[class="loader-wrapper loader-wrapper--quick-add"]'},
    buttonAddToBasketForNoLicense: {value: '.product-entry__action .product-entry__action__item button'},
    buttonAddToOrderTemplate: {value: ' .icon--addTemplate'},
    notificationForNoLicenseForAutoComplete: {value: '.atm-blockedForPurchasePSP'},
    notificationForNoLicense: {value: '.atm-blockedForPurchasePLP'},
    specialOfferLabel: {value: '.atm-AUTOMATION-PSK01-special-offer-banner-offer'},
    myDiscountLabel: {value: '.atm-AUTOMATION-PSK02-my-discount-banner-discount'},
    leafletLabel: {value: '.atm-AUTOMATION-PSK03-leaflet-banner-leaflet'},
    addToCartConfirmationPopup: {value: '.modal-overlay--content'},
    addToCartBtn: {value: 'button[data-product-id-ref="'},


    goToUrlForSearchString: (searchCriteria) => {
        productCode = searchCriteria;
        helpers.setProductCode(productCode);
        logger.info('===> PRODUCT CODE: ', helpers.getProductCode());
        browser.url(helpers.getUrl() + searchResultPage.url.value + searchCriteria);
        helpers.assertPageId(searchResultPage.pageId.value);
    },

    filterBy: (type) => {

        switch (type) {
            case 'bundles':
                helpers.navigate(type);
                break;

            default:
                helpers.click(searchResultPage.categoryProducts.value);
                break;
        }

    },

    enterDesiredAmount: (desiredAmount) => {
        searchResultPage.getProductElement();
        let inputField = searchResultPage.getProductInputField();
        helpers.setValueToElementFromListOfElements(inputField, 0, desiredAmount);
    },

    addProductAndAmountToCart: (product, amount) => {
        searchResultPage.goToUrlForSearchString(product);
        searchResultPage.enterDesiredAmount(amount);
        searchResultPage.clickAddToBasketButton();
    },

    addProductToCartOverSearch: (productName, amountOrType) => {
        searchResultPage.goToUrlForSearchString(envConfig.products[productName]);
        searchResultPage.enterDesiredAmount(envConfig.amounts[amountOrType]);
        searchResultPage.clickAddToBasketButton();
    },

    clickAddToBasketButton: () => {
        browserWaitUtility.waitUntilDOMCompletelyLoaded();
        const addToCartBtn = searchResultPage.addToCartBtn.value + productCode + '"]';
        browser.click(addToCartBtn);
        // if popup not visible:
        addToCartUtility.retryAddToBasketIfPopUpNotDisplayed(addToCartBtn);
    },

    /**
     * SK Price - Discount Type Banners
     */

    verifySpecialOfferLabel: () => {
        helpers.getFirstElementFromListOfElements(searchResultPage.specialOfferLabel.value);
        expect(browser.isExisting(searchResultPage.specialOfferLabel.value)).to.equal(true);
    },

    verifySpecialOfferLabelNotExist: () => {
        expect(browser.isVisible(searchResultPage.specialOfferLabel.value)).to.equal(false);
    },

    verifySpecialOfferLabelClickable: () => {
        browser.click(searchResultPage.specialOfferLabel.value);
        discountsPage.assertPageId();
    },


    verifyMyDiscountLabel: () => {
        helpers.getFirstElementFromListOfElements(searchResultPage.myDiscountLabel.value);
        expect(browser.isExisting(searchResultPage.myDiscountLabel.value)).to.equal(true);
    },

    verifyMyDiscountLabelNotExist: () => {
        expect(browser.isVisible(searchResultPage.myDiscountLabel.value)).to.equal(false);
    },

    verifyMyDiscountLabelClickable: () => {
        browser.click(searchResultPage.myDiscountLabel.value);
        discountsPage.assertPageId();
    },

    verifyLeafletLabel: () => {
        helpers.getFirstElementFromListOfElements(searchResultPage.leafletLabel.value);
        expect(browser.isExisting(searchResultPage.leafletLabel.value)).to.equal(true);
    },

    verifyLeafletLabelNotExist: () => {
        expect(browser.isExisting(searchResultPage.leafletLabel.value)).to.equal(false);
    },

    verifyLeafletLabelClickable: () => {
        helpers.clickElementFromListOfElements(searchResultPage.leafletLabel.value, 0);
        discountsPage.assertPageId();
    },

    /**
     *
     * Below written code is to get dynamic elements on Search Result Page
     */

    getProductElement: () => {

        if (userCategory === constants.userCategory.fr) {
            element = searchResultPage.availableProduct.value;

        } else {
            element = searchResultPage.product.value + productCode + ']';

        }

        element = element.toString();

        return element;
    },

    getProductInputField: () => {
        productInputField = element + ' input';

        return productInputField;
    },

    retrieveSpecificProductAddToBasketButton: (productCode) => {
        return 'article[id="product-entry-' + productCode + '"] button';
    },

    assertBundlesNotificationMessage: () => {
        let message = browserTextUtility.getText(searchResultPage.bundlesMessageNotification.value);
        expect(browser.isVisible(searchResultPage.bundlesMessageNotification.value)).to.equal(true);
        expect(message.length).to.be.above(5);
    },

    verifyNoQuantitySpinner: () => {
        let inputField = searchResultPage.getProductInputField();
        expect(browser.isExisting(inputField)).to.equal(false);
    },

    verifyNoAddToBasketButton: (product) => {
        const buttonExists = browser.isExisting(searchResultPage.retrieveSpecificProductAddToBasketButton(product));
        expect(buttonExists).to.equal(false);
    },

    verifyNoAddToOrderTemplate: () => {
        let element = helpers.getProductElement() + searchResultPage.buttonAddToOrderTemplate.value;
        let button = browser.isExisting(element);
        expect(button).to.equal(false);
    },

    verifyNotificationForNoLicenseForAutoComplete: () => {
        browser.waitUntil(function () {

            return browser.isExisting(searchResultPage.notificationForNoLicenseForAutoComplete.value) === true
        }, envConfig.defaultWaitUntilTimeout, ' No License Restriction is not shown', envConfig.defaultPollingTime);
    },

    verifyNotificationForNoLicense: () => {
        browser.waitUntil(function () {

            return browser.isExisting(searchResultPage.notificationForNoLicense.value) === true
        }, envConfig.defaultWaitUntilTimeout, ' No License Restriction is not shown', envConfig.defaultPollingTime);
    },

    verifyProductPrice: (expectedPrice) => {
        let productPrice = browserTextUtility.getText(searchResultPage.getProductPriceSelector());
        productPrice = helpers.getPriceWithoutCurrency(productPrice);
        expect(productPrice).to.equal(Number(expectedPrice));
    },

    getProductPriceSelector: () => {
        return 'article[data-product-id="' + helpers.getProductCode() + '"] li.product-entry__summary__item.is-price span';
    }

};

module.exports = searchResultPage;
