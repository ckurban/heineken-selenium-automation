const {Given, When, Then} = require('cucumber');
const promotionDetailsPage = require('../pages/storefront/promotionDetailsPage');
const promotionsOverviewPage = require('../pages/storefront/promotionsOverviewPage');
const cartPage = require('../pages/storefront/cartPage');
const cart = require('../api/hybrisV6/ws410/cart');

let offeredProductCode;

Given(/^I navigate to promotions page$/, () => {
    helpers.navigate('promotions');
});

When(/^I add items according to the promotion$/, () => {
    promotionsOverviewPage.clickOnFirstPromotion();
    promotionDetailsPage.addItemsAccordingToPromotion();
    offeredProductCode = promotionDetailsPage.captureOfferedItemProductCode();
    browser.waitForEnabled(promotionDetailsPage.submitButton.value);
    browser.click(promotionDetailsPage.submitButton.value);
});

Then(/^promotion product should be in the basket$/, async () => {
    browser.url('cart');
    cartPage.verifyPromotionProductInBasket(offeredProductCode);
});

Then(/^I navigate to (.+) promotion page$/, (categoryType) => {

    switch (categoryType) {

        case 'Promotion 1':
            helpers.navigate('promotion1');
            break;

        case 'Promotion 2':
            helpers.navigate('promotion2');
            break;

    }
});