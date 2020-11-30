const browserWaitUtility = require('../utils/browserWaitUtility');

module.exports = new class AddToCartUtility {

    constructor(products) {
        this._products = [];
        this.addToCartConfirmationPopupSelector = '.modal-overlay--content';

    }

    get products() {
        return this._products;
    }

    retryAddToBasketIfPopUpNotDisplayed(addToCartBtnElement) {
        const popupElement = browser.element(this.addToCartConfirmationPopupSelector);
        let popupIsVisible = popupElement.isVisible();
        if (popupIsVisible) {
            return logger.info("ADDED TO BASKET SUCCESSFULLY");
        } else {
            browser.waitUntil(() => {
                    browserWaitUtility.waitUntilDOMCompletelyLoaded();
                    const isVisible = popupElement.isVisible();
                    if (!isVisible) {
                        return browser.execute((selector) => {
                            return $(selector).click()
                        }, addToCartBtnElement);
                    }
                    browser.waitForVisible(popupElement);
                }, envConfig.defaultWaitUntilTimeout,
                'ADD TO CART CONFIRMATION POPUP NEVER APPEARED',
                envConfig.defaultPollingTime);
        }

    }
};