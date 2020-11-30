const {When, Then} = require('cucumber');
const orderHistoryDetailPage = require("../pages/storefront/orderHistoryDetailPage");
const cartPage = require("../pages/storefront/cartPage");
const checkoutReviewPage = require("../pages/storefront/checkoutReviewPage");

When(/^I have placed an amended order$/, (table) => {
    let tableHash = table.rowsHash();
    const qty = tableHash['amount'];

    browser.refresh();
    orderHistoryDetailPage.verifyAddToOrderButtonPresentAndClick('add to order');
    orderHistoryDetailPage.verifyYesTextAndClick();
    cartPage.inputProductCodeIntoQuickAdd(tableHash['product']);
    cartPage.addProductToBasketFromQuickSearch(tableHash['product']);
    cartPage.verifySuccessMsgOfNewlyAddedItem();
    if (qty !== undefined) {
        cartPage.increaseQuantityOfNewlyAddedProduct(qty);
        cartPage.verifyProductAmount(qty);
        browser.pause(3000);
    }
    cartPage.clickToContinueToCheckoutButton();
    cartPage.verifyProgressBar();
    checkoutReviewPage.clickOnAmendedConfirmOrder();
});

Then(/^I will see a (.*) label on the newly added item$/, (label) => {
    orderHistoryDetailPage.verifyNewLabelOnAmendedLineItem(label)
});

Then(/^the order line items will be combined$/, async () => {
    orderHistoryDetailPage.verifyOrderLineItemsHaveBeenCombined();
});

Then(/^the amended item (.*) will be removed$/, (product) => {
    orderHistoryDetailPage.verifyAmendedItemHasBeenRemoved(product);
});

