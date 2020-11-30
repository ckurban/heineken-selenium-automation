const {Given, When, Then} = require('cucumber');
const ProductUtility = require('.././utils/productUtility');

const checkoutConfirmationPage = require('../pages/storefront/checkoutConfirmationPage');

Then(/^I should not see prices on the order confirmation page$/, () => {
    checkoutConfirmationPage.verifyPriceIsNotDisplayed();
});

Then(/^the order total will be displayed on the order confirmation page$/, () => {
    checkoutConfirmationPage.verifyPriceIsDisplayed();
});

Then(/^delivery date will be displayed$/, () => {
    checkoutConfirmationPage.verifyDeliveryDateIsDisplayed();
});

Then(/^the recently added products will be displayed with a (.*) label$/, (label) => {
    checkoutConfirmationPage.verifyRecentlyAddedOrdersIsDisplayedWithNewLabel(label);
});

Then(/^then the original order will be displayed separately$/, () => {
    checkoutConfirmationPage.verifyOriginalOrderIsSeparate(ProductUtility.product);
});

Then(/^the order number will be the same as the original order number$/, () => {
    checkoutConfirmationPage.verifyOrderNumberIsTheSameAstheOriginalOrderNumber();
});