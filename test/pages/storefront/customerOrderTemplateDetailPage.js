const orderTemplateOverviewPage = require('./orderTemplateOverviewPage');
const orderTemplateUtility = require('../../utils/orderTemplateUtility');
const browserTextUtility = require('../../utils/browserTextUtility');

let productCode, templateCode;

const customerOrderTemplateDetailPage =  {

    /**
     * Customer Order Template Details page
     */

    pageId:                            {value:  '.page-heinekenOrderTemplatePage'},
    headerTemplateName:                {value : '[class="product-header__template-name"]'},
    editButtons:                       {value : '.atm-editOrderTemplate'},
    quickAddInputField:                {value : '[id="quickadd"]'},
    removeProductCrossIcon:            {value : '[class="product-entry__close js-remove-order-template-product"]'},
    spinner:                           {value : '[class="loader-wrapper loader-wrapper--quick-add"]'},
    product:                           {value : 'button[data-product-id-ref="KE58"]'},
    saveButton:                        {value : '.atm-saveOrderTemplate'},
    resetQuantitiesButtons:            {value : '[class="product-header product-header--upl"] [class="product-list__button--reset button button--default has-icon-left js-resetAll-order-template"]'},
    increaseQuantityButtons:           {value : '[class="form-quantity__increase js-quantity-increase"] [class="icon icon--plus"]'},
    acceptProductDeletion:             {value : 'a.js-reset-overlay__button--accept'},
    bulkAddButtons:                    {value : '[class="product-header product-header--upl"] [class="icon icon--cart"]'},
    goToBasketButton:                  {value : '.add-to-cart-overlay .button--accept'},
    CustomerSpecific:                  {value : 'button[data-product-id-ref="D0414"]'},
    SalesOrgSpecific:                  {value : 'button[data-product-id-ref="H940"]'},
    inputOrderTemplateName:            {value : '.js-order-template-name'},

    addRandomProduct: (isMarketplaceProduct, marketplaceProductType = 'nonMarketplaceProduct') =>{
        if (isMarketplaceProduct){
            marketplaceProductType = marketplaceProductType.toLowerCase();
            switch (marketplaceProductType) {
                case 'marketplace1':
                    productCode = envConfig.marketPlaceProduct1;
                    break;
                case 'marketplace2':
                    productCode = envConfig.marketPlaceProduct2;
                    break;
                default:
                    logger.info("Unssuported market place product type: %s", marketplaceProductType);
            }
        } else {
            productCode = envConfig.productCode[0];
        }
        customerOrderTemplateDetailPage.clickOnEditButton();
        customerOrderTemplateDetailPage.addDesiredProductToCustomOrderTemplateFromSearchResult(productCode);
        customerOrderTemplateDetailPage.clickOnSaveButton();
    },

    attemptToAddProduct: (product) =>{
        productCode = product;
        customerOrderTemplateDetailPage.clickOnEditButton();
        helpers.setValueToElementFromListOfElements(customerOrderTemplateDetailPage.quickAddInputField.value,0 , product);
    },

    removeRandomProduct: () =>{
        customerOrderTemplateDetailPage.clickOnEditButton();
        helpers.click(customerOrderTemplateDetailPage.removeProductCrossIcon.value);
        customerOrderTemplateDetailPage.clickOnSaveButton();
    },

    verifyTemplateName: () => {
        let expected = orderTemplateOverviewPage.getTemplateName();
        let actualTemplateName = browserTextUtility.getText(customerOrderTemplateDetailPage.headerTemplateName.value);
        expect(actualTemplateName).to.equal(expected)
    },

    verifyProductDeleted: () => {
        let productSelector = customerOrderTemplateDetailPage.getProductCodeSelector(productCode);
        let exist = browser.isExisting(productSelector);
        expect(exist).to.equal(false);
    },

    clickOnEditButton: () => {
        helpers.clickElementFromListOfElements(customerOrderTemplateDetailPage.editButtons.value, 0);
    },

    clickOnSaveButton: () => {
        helpers.clickElementFromListOfElements(customerOrderTemplateDetailPage.saveButton.value,0);
    },

    verifyProductAdded: () => {
        let actual = customerOrderTemplateDetailPage.getProductCodeFromOrderTemplate();
        return expect(actual).to.equal(productCode);
    },

    proceedToTheBasket: () => {
        browser.pause(2000);
        helpers.click(customerOrderTemplateDetailPage.goToBasketButton.value);
    },

    addDesiredProductToCustomOrderTemplateFromSearchResult: (productNumber) => {
        helpers.setValueToElementFromListOfElements(customerOrderTemplateDetailPage.quickAddInputField.value,0 ,productNumber);
        helpers.clickElementFromListOfElements(customerOrderTemplateDetailPage.getProductSelectorFromSearchResult(), 0);
        orderTemplateUtility.addedProduct = productNumber;
    },

    resetQuantitiesForAllProducts: () => {
        helpers.clickElementFromListOfElements(customerOrderTemplateDetailPage.resetQuantitiesButtons.value, 0);
        helpers.click(customerOrderTemplateDetailPage.acceptProductDeletion.value);
    },

    increaseQuantityOfFirstEnabledProduct: (desiredAmount) => {

        for( i = 0; i < desiredAmount; i++ ){
            helpers.click(customerOrderTemplateDetailPage.increaseQuantityButtons.value);
        }

        browser.pause(2000);
        helpers.click(customerOrderTemplateDetailPage.bulkAddButtons.value);
    },

    getProductSelectorFromSearchResult: () => {
        return 'button[data-product-id-ref="' + productCode + '"]';
    },

    getProductCodeFromOrderTemplate: () => {
        let selector = customerOrderTemplateDetailPage.getProductCodeSelector(productCode);
        helpers.waitElementAppear(selector);
        return browserTextUtility.getText(selector);
    },

    getProductCodeSelector: (productNumber) => {
        return '[data-product-id="' + productNumber + '"]  [class=\'product-entry__code\']';
    },

    attemptToAddProductCustomerSpecific: (CustomerSpecific) => {
        productCode = CustomerSpecific;
        customerOrderTemplateDetailPage.clickOnEditButton();
        helpers.setValueToElementFromListOfElements(customerOrderTemplateDetailPage.quickAddInputField.value, 0, CustomerSpecific);
        helpers.clickElementFromListOfElements(customerOrderTemplateDetailPage.getProductSelectorFromSearchResult(), 0);
        helpers.clickElementFromListOfElements(customerOrderTemplateDetailPage.saveButton.value,0);
    },

    attemptToAddProductSalesOrgSpecific: (SalesOrgSpecific) => {
        productCode = SalesOrgSpecific;
        customerOrderTemplateDetailPage.clickOnEditButton();
        helpers.setValueToElementFromListOfElements(customerOrderTemplateDetailPage.quickAddInputField.value, 0, SalesOrgSpecific);
        helpers.clickElementFromListOfElements(customerOrderTemplateDetailPage.getProductSelectorFromSearchResult(), 0);
        helpers.clickElementFromListOfElements(customerOrderTemplateDetailPage.saveButton.value,0);
    },

    addProductAdContainerToOrderTemplate: () => {
        browser.url(helpers.getUrl());
        productCode = helpers.getSelectedProductCode();

        helpers.setProductCode(productCode);
        helpers.clickAddToTemplateLink();

        orderTemplateOverviewPage.enterOrderTemplateName();
        helpers.click(helpers.buttonCreateOrderTemplate.value);

        templateCode = helpers.getSelectedTemplateCode();
        orderTemplateOverviewPage.setTemplateId(templateCode);
        orderTemplateUtility.templateID = templateCode;
        helpers.addProductToTemplate();
    },

    verifyProductOnTemplate: () => {
        helpers.navigateToSpecificOrderTemplate(orderTemplateUtility.templateID);
        let addedProductCode = customerOrderTemplateDetailPage.getAddedProductCode();
        expect(addedProductCode).to.equal(productCode);
    },

    getAddedProductCode: () => {
        return browser.getAttribute(helpers.addedProductToTemplate.value, 'data-product-id');
    },

    verifyProductPrice: (expectedPrice) => {
        let productPrice = browserTextUtility.getTextViaHTML(customerOrderTemplateDetailPage.getProductPriceSelector());
        productPrice = helpers.getPriceWithoutCurrency(productPrice);
        expect(productPrice).to.equal(Number(expectedPrice));
    },

    getProductPriceSelector: () => {
        return 'article[data-product-id="' + productCode + '"] li.product-entry__summary__item.is-price span';
    },

    verifyProductPriceOnQuickAddSearchOverlay: (expectedPrice) => {
        customerOrderTemplateDetailPage.verifyProductPrice(expectedPrice);
    }
};

module.exports = customerOrderTemplateDetailPage;
