const browserTextUtility = require('../../utils/browserTextUtility');
const browserWaitUtility = require('../../utils/browserWaitUtility');

const promotionDetailsPage =  {

    /**
     * Promotions Details page
     */

    pageId:                                             {value : '.page-promotionDetailPage'},
    promotionTitle:                                     {value : '[class="container--shrinked"] h2'},
    product:                                            {value : '[id="product-'},
    qualifyingAlternativeProductInputField:             {value : '[data-promotion-product-type="qualifying-alternative"]'},
    offeredProductsSection:                             {value : '[class="promotion-products__offer js-offer-products"]'},
    offeredProductCode:                                 {value : '[class="promotion-products__offer js-offer-products"] [class="product-entry__summary__item"] [class="product-entry__code"]'},
    offeredProductInputField:                           {value : '[data-promotion-product-type="offer"]'},
    offeredAlternativeProductInputField:                {value : '[data-promotion-product-type="offer-alternative"]'},
    submitButton:                                       {value : '[class="button button--inverse js-bulkAdd js-promotionCta"]'},
    goToBasketButton:                                   {value : '[class^="button button--inverse button--accept"]'},

    getFirstPromotionTitle: () => {
        return browserTextUtility.getElementTextFromListOfElements(promotionDetailsPage.promotionTitle.value, 0)
    },

    clickGoToBasketButton: () => {
        browserWaitUtility.waitUntilDOMCompletelyLoaded();
        browser.waitForVisible(promotionDetailsPage.goToBasketButton.value);

    },

    addItemsAccordingToPromotion: () => {
        helpers.assertPageId(promotionDetailsPage.pageId.value);
        browserWaitUtility.waitUntilDOMCompletelyLoaded();

        const product02 = promotionDetailsPage.product.value + envConfig.products.product02 + '"]';
        helpers.waitElementEnabled(product02);
        browser.setValue(product02, envConfig.qualifyingAmountForPromotions);

        // waits for element to be enabled by verifying the existence of word 'disabled' in the selector of the element
        browser.waitUntil(() => {
            return browser.element('.promotion-products__offer').getAttribute('class').indexOf('disabled') < 0
        });

        const product03 = promotionDetailsPage.product.value + envConfig.products.product03 + '"]';
        browser.setValue(product03, envConfig.offeredProductAmount);
    },

    captureOfferedItemProductCode: () => {
        return browserTextUtility.getElementTextFromListOfElements(promotionDetailsPage.offeredProductCode.value, 0)
    }
};

module.exports = promotionDetailsPage;
