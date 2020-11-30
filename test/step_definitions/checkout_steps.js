const {Given, When, Then} = require('cucumber');
const searchResultPage = require('../pages/storefront/searchResultPage');
const checkoutReviewPage = require('../pages/storefront/checkoutReviewPage');
const checkoutConfirmationPage = require('../pages/storefront/checkoutConfirmationPage');
const cartPage = require('../pages/storefront/cartPage');
const cutOffTime = require('../api/hybrisV6/ws410/cutOffTime');

Given(/^Cart is empty for (.+) user$/, (userType) => {
    helpers.loginUsingUsernameAndPassword(userType);
});

Given(/^a (.+) user is logged in$/, (userType) => {
    helpers.loginUsingUsernameAndPassword(userType);
});


When(/^I search and add a (.+) with (.+) over results page$/, (product, amount) => {
    searchResultPage.addProductToCartOverSearch(product, amount);
    browser.url('cart');
});

When(/^I search for a (.+) with (.+) quantity$/, (product, amount) => {
    searchResultPage.addProductAndAmountToCart(product, amount);
    helpers.clickGoToBasketButtonPopupWindow();
});

When(/^The default quantity of empty kegs quantity spinner should be zero$/, () => {
    checkoutReviewPage.verifyEmptyKegQuantitySpinnerZero();
});

When(/^The default quantity of crates quantity spinner should be zero$/, () => {
    checkoutReviewPage.verifyCratesQuantitySpinnerZero();
});

When(/^I enter (.+) returning items of empty kegs$/, (desiredAmount) => {
    checkoutReviewPage.enterReturningEmptyKegsQuantity(desiredAmount);
});

When(/^I enter (.+) returning items of crates$/, (desiredAmount) => {
    checkoutReviewPage.enterReturningCratesQuantity(desiredAmount);
});

When(/^I confirm the order$/, () => {
    checkoutReviewPage.confirmOrder();
});

When(/^I proceed to checkout with (.+) delivery$/, (deliveryType) => {
    helpers.proceedToCheckoutWithDelivery(deliveryType);
});

When(/^I proceed to checkout with (.+) delivery only with total$/, (deliveryType) => {
    helpers.proceedToCheckoutWithDeliveryAndOnlyTotal(deliveryType);
});

When(/^I proceed to checkout by selecting (.+) delivery with (.+) product items$/, (deliveryType, desiredAmount) => {
    helpers.proceedToCheckoutWithDeliveryWithAmount(deliveryType, desiredAmount);
    checkoutReviewPage.verifyProductAmount(desiredAmount);
});

Then(/^order confirmation page should be present$/, () => {
    helpers.waitSpinnerDisappear();
    helpers.waitElementAppear(checkoutConfirmationPage.pageId.value);
    checkoutConfirmationPage.verifyOrderConfirmationPageId();
    checkoutConfirmationPage.verifyOrderConfirmation();
});

Then(/^order number should be displayed$/, () => {
    checkoutConfirmationPage.verifyOrderNumber();
});

Then(/^I should see alternative product on order review page$/, () => {
    checkoutReviewPage.verifyAlternativeProductVisible();
});

Then(/^I click on Back to dashboard button$/, () => {
    checkoutConfirmationPage.clickBackToDashboard();
});

Then(/^info message informing me that the order submitted needs approval from approver (.+) displayed$/, (displayedFlag) => {
    switch (displayedFlag) {
        case 'should be':
            checkoutConfirmationPage.verifyCreditLimitExceededInfoMessage(true);
            break;
        case 'should not be':
            checkoutConfirmationPage.verifyCreditLimitExceededInfoMessage(false);
            break;
    }
});

Then(/^I (should|should not) see VAT divided by percentage$/, (displayedFlag) => {
    checkoutReviewPage.verifyVatSegregation(helpers.formatToBoolean(displayedFlag));
});

Then(/^I (should|should not) see the (.+) price line on the order review page$/, (displayedFlag, priceLineLabel) => {
    checkoutReviewPage.verifyPriceLineVisible(priceLineLabel, helpers.formatToBoolean(displayedFlag));
});

Then(/^I (should|should not) see Customer Specific Price icon for Order Review Page$/, (condition) => {
    if (condition === 'should') {
        cartPage.verifyButtonIconCustomerSpecificDisplayed(true);

    } else {
        cartPage.verifyButtonIconCustomerSpecificDisplayed(false);
    }

});

Given(/^emergency cutoff time set to (.+) date$/, (condition) => {
    condition=condition.toLowerCase();
    browser.call(async () => {

        if (condition === 'future') {
            await cutOffTime.emergencyCutOff();

        }
    });
});

