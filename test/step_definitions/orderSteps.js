const {Given, When, Then} = require('cucumber');
const productDetailPage = require('../pages/storefront/productDetailPage');
const checkoutReviewPage = require('../pages/storefront/checkoutReviewPage');
const checkoutConfirmationPage = require('../pages/storefront/checkoutConfirmationPage');
const ProductUtility = require('.././utils/productUtility');

When(/^I place an order for UK$/, (table) => {
    let tableHash = table.rowsHash();
    helpers.loginUsingUsernameAndPassword(tableHash['userType']);
    const productCode = tableHash['product'] !== undefined ? tableHash['product'] : envConfig.products.product01;
    ProductUtility.product = productCode;
    productDetailPage.goToUrlAndSearchFor(productCode);
    productDetailPage.addProductToCart(tableHash['amount']);
    helpers.clickGoToBasketButtonPopupWindow();

    if (tableHash['hiddenPrices'] === 'true'){
			helpers.proceedToCheckoutWithoutTotals(tableHash['deliveryType']);
		} else {
			helpers.proceedToCheckoutWithDelivery(tableHash['deliveryType']);
			checkoutReviewPage.retrievePriceTotalValue();
		}
    checkoutReviewPage.confirmOrder();
    checkoutConfirmationPage.verifyOrderNumber();
});

Then(/^I see a (.+) button instead of Confirm Order Button$/, (confirmOrderButtonText) => {
    checkoutReviewPage.verifyPayUsingDebitCreditCardButton(confirmOrderButtonText);
});


Then(/^I am on order review page$/,()=>{
   helpers.assertPageId(checkoutReviewPage.pageId.value);

});

Then (/^I don't see kegs component$/,()=>{
    checkoutReviewPage.verifyEmptyKegComponent();

});

Then(/^The delivery calendar is skipped$/,()=>{
    checkoutReviewPage.verifyDeliveryCalendarDisplayed();

});

When(/^I removed newly added items from order review page$/,()=> {
    helpers.click(checkoutReviewPage.closeRecentlyAddedProducts.value);
});

Then (/^I should see the delivery date same as Original Order's delivery date$/,()=>{
    checkoutReviewPage.compareAmendedDeliveryDate();
});

When(/^I confirm the amend order$/,()=>{
    checkoutReviewPage.clickOnAmendedConfirmOrder();

});

