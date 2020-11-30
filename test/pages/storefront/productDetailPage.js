const discountsPage = require('../../pages/storefront/sk/discountsPage');
const browserTextUtility = require('../../utils/browserTextUtility');
let productCode;
const browserWaitUtility = require('../../utils/browserWaitUtility');


const productDetailPage = {

    /**
     * Product Details page
     */

    url:                               {value:  'p/'},
    pageId:                            {value:  '.page-productDetails'},
    productCodeField:                  {value:  '[class="product--info__section__items"] li:nth-child(2)'},
    inputField:                        {value:  '[data-product-id="'},
    buttonAddToBasket:                 {value:  '[class="product-actions__right"] button.js-addToCart'},
    spinner:                           {value : '[class="loader-wrapper loader-wrapper--quick-add"]'},
    buttonAddToBasketForNoLicense:     {value : '.product-entry__action .product-entry__action__item button'},
    buttonAddToOrderTemplate:          {value : '.product-entry__action .product-entry__action__item button'},
    notificationForNoLicense:          {value : '.atm-blockedForPurchasePDP'},
    crossSellProduct:                  {value : '.atm-crossell .product-entry__code'},
    upSellProduct:                     {value : '.atm-upsell .product-entry__code'},
    relatedProductLeaflet:             {value : '#product-entry-AUTOMATION-PSK03-leaflet [class="product-entry__code"]'},
    relatedProductSpecialOffer:        {value : '#product-entry-AUTOMATION-PSK01-special-offer [class="product-entry__code"]'},
    relatedSpecialOfferClickable:      {value : '#product-entry-AUTOMATION-PSK01-special-offer a'},
    relatedMyDiscoOfferClickable:      {value : '#product-entry-AUTOMATION-PSK-9-special-offer a'},
    relatedLeafletOfferClickable:      {value : '#product-entry-AUTOMATION-PSK-9-special-offer a'},
    breadcrumbs:                       {value: 'nav.breadcrumbs ul li'},
    productPrice:                      {value : '.product-detail__price__value'},
    miniBasketIcon:                    {value: '[class="counter-bubble__icon icon icon--cart"]'},
    miniBasketProductPrice:            {value: 'article.product-entry--cart li.is-price span'},

  goToUrlAndSearchFor: (searchCriteria) => {
        productCode = searchCriteria;
        helpers.setProductCode(productCode);
        browser.url(helpers.getUrl() + productDetailPage.url.value + searchCriteria);
        helpers.assertPageId(productDetailPage.pageId.value);
    },

    enterDesiredAmount: (desiredAmount) => {
        helpers.setValueToElementFromListOfElements(productDetailPage.inputField.value + helpers.getProductCode() + '"] input', 0, desiredAmount);
    },

    clickAddToBasketButton: () => {
        browserWaitUtility.waitUntilDOMCompletelyLoaded();
        helpers.clickElementFromListOfElements(productDetailPage.buttonAddToBasket.value, 0);
    },

    addProductToCart: (desiredAmount) => {
        productDetailPage.enterDesiredAmount(desiredAmount);
        productDetailPage.clickAddToBasketButton();
    },

    verifyNoSpinner: () => {
        let spinner = browser.isExisting(productDetailPage.spinner.value);
        expect(spinner).to.equal(false);
    },

    verifyNoAddToBasketButton: () => {
        let button = browser.isExisting(productDetailPage.buttonAddToBasket.value);
        expect(button).to.equal(false);
    },

    verifyNoAddToOrderTemplate: () => {
        let button = browser.isExisting(productDetailPage.buttonAddToOrderTemplate.value);
        expect(button).to.equal(false);
    },

    verifyNotificationForNoLicense: () => {
        let notification = browser.isExisting(productDetailPage.notificationForNoLicense.value);
        expect(notification).to.equal(true);
    },

    verifyCrossSellProductVisible: () => {
        let sku = browserTextUtility.getElementTextFromListOfElements(productDetailPage.crossSellProduct.value, 0);
        expect(sku).to.equal(envConfig.products.product05);
    },

    verifyUpSellProductVisible: () => {
        let sku = browserTextUtility.getElementTextFromListOfElements(productDetailPage.upSellProduct.value, 0);
        expect(sku).to.equal(envConfig.products.product05);
    },

    verifyUpSellProductNotExist: () => {
        let isExist = browser.isExisting(productDetailPage.upSellProduct.value);
        expect(isExist).to.equal(false);
    },

    verifySpecialOfferLabelClickable: () => {
        helpers.clickElementFromListOfElements(productDetailPage.relatedSpecialOfferClickable.value, 1);
        discountsPage.assertPageId();
    },

    verifyMyDiscountLabelClickable: () => {
        helpers.clickElementFromListOfElements(productDetailPage.relatedMyDiscoOfferClickable.value, 0);
        discountsPage.assertPageId();
    },

    verifyLeafletLabelClickable: () => {
        helpers.clickElementFromListOfElements(productDetailPage.relatedLeafletOfferClickable.value, 0);
        discountsPage.assertPageId();
    },

    verifyRelatedProductVisible: () => {
        let sku = browserTextUtility.getElementTextFromListOfElements(productDetailPage.relatedProductLeaflet.value, 0);
        expect(sku).to.equal(envConfig.products.leafletProduct);
    },

    verifyRelatedProductNotExist: () => {
        let sku1 = browser.isExisting(productDetailPage.relatedProductLeaflet.value);
        let sku2 = browser.isExisting(productDetailPage.relatedProductSpecialOffer.value);
        expect(sku1).to.equal(false);
        expect(sku2).to.equal(false);
    },

    verifyBreadcrumbs: (expectedBreadcrumbs) => {
        const breadcrumbs = browser.elements(productDetailPage.breadcrumbs.value);
        let crumbs = [];
        breadcrumbs.value.forEach(crumb => {
            crumbs.push([browser.elementIdText(crumb.ELEMENT).value]);
        });
        logger.info('\n====> BREAD CRUMBS: ', crumbs);
        expect(expectedBreadcrumbs).to.equal(crumbs);
    },

    goToProductDetailPage: (productCode) => {
        browser.url(helpers.getUrl() + productDetailPage.url.value + productCode);
        helpers.assertPageId(productDetailPage.pageId.value);
    },

    verifyProductPrice: (expectedPrice) => {
        let productPrice = browserTextUtility.getText(productDetailPage.productPrice.value);
        productPrice = helpers.getPriceAsNumber(productPrice);
        expect(productPrice).to.equal(Number(expectedPrice));
    },

    clickOnMiniBasket: () => {
        helpers.click(productDetailPage.miniBasketIcon.value);
    },

    verifyProductPriceOnMiniBasket: (expectedPrice) => {
        let productPrice = browserTextUtility.getText(productDetailPage.miniBasketProductPrice.value);
        productPrice = helpers.getPriceWithoutCurrency(productPrice);
        expect(productPrice).to.equal(Number(expectedPrice));
    },

    verifyAddToBasketButtonIsInactive() {
        const buttonDisabled = browser.element(productDetailPage.buttonAddToBasket.value).getAttribute('disabled');
        expect(buttonDisabled).to.equal('true');
    }
};

module.exports = productDetailPage;
