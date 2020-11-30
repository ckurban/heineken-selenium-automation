const browserWaitUtility = require('../../utils/browserWaitUtility');
const browserTextUtility = require('../../utils/browserTextUtility');

const productCategoryPage =  {

    /**
     * Product Category page
     */

    pageId:                           {value : '.page-productList'},
    productListInputField:            {value : '[class="form-quantity__input form-control"]'},
    productListProductCodeField:      {value : '[class="product-entry__code"]'},
    buttonAddToBasket:                {value : '.product-entry__action .product-entry__action__item button'},
    buttonGoToBasket:                 {value : '#add-to-cart-modal [class^="button button--inverse button--accept"]'},
    errorMessage:                     {value : '[class="well well--message well--error"] div'},
    spinner:                          {value : '[class="modal-overlay is-open modal-content"]'},
    addToCartBtn:                     {value : 'button[data-product-id-ref="'},

    addFirstProductToCartOverProductCategory: () => {
        browserWaitUtility.waitUntilDOMCompletelyLoaded();
        let productCode = browserTextUtility.getElementTextFromListOfElements(productCategoryPage.productListProductCodeField.value, 0);
        helpers.setProductCode(productCode);
        helpers.setValueToElementFromListOfElements(productCategoryPage.productListInputField.value, 0, envConfig.amounts.amount);
        helpers.setProductQuantity(envConfig.amounts.amount);
        browserWaitUtility.waitUntilDOMCompletelyLoaded();
        helpers.clickElementFromListOfElements(productCategoryPage.buttonAddToBasket.value, 0);
    },

    addBundleProductToCartOverProductCategory: (desiredAmount) => {
        browserWaitUtility.waitUntilDOMCompletelyLoaded();
        let error = true;
        let itemOrder = 0;
        let length = (browser.elements(productCategoryPage.productListProductCodeField.value).value).length;

        while (error && itemOrder !== length) {

            let productCode = browserTextUtility.getElementTextFromListOfElements(productCategoryPage.productListProductCodeField.value, itemOrder);

            helpers.setProductCode(productCode);
            helpers.clickElementFromListOfElements(productCategoryPage.buttonAddToBasket.value, itemOrder);
            helpers.waitSpinnerDisappear();

            error = browser.isVisible(productCategoryPage.errorMessage.value);

            if (error) {
                helpers.waitErrorDisappear();
            }

            itemOrder = itemOrder + 1;
        }

    },

    clickGoToBasket: () => {
        browser.waitForVisible(productCategoryPage.buttonGoToBasket.value);
        helpers.clickElementFromListOfElements(productCategoryPage.buttonGoToBasket.value, 0);
    },

    verifyProductPrice: (expectedPrice) => {
        let productPrice = browserTextUtility.getText(productCategoryPage.getProductPriceSelector());
        productPrice = helpers.getPriceWithoutCurrency(productPrice);
        expect(productPrice).to.equal(Number(expectedPrice));
    },

    getProductPriceSelector: () => {
        return 'article[data-product-id="' + helpers.getProductCode() + '"] li.product-entry__summary__item.is-price span';
    },

    verifyAbvValueIsPresentForProduct: () => {
        const productArticle = browser.element('article[data-product-id="' + envConfig.products.product01 + '"]');
        const abv = productArticle.$$('li')[0].getText();
        expect(abv).to.equal('14.99 %');
    }
};

module.exports = productCategoryPage;
