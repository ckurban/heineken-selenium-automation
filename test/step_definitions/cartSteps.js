const {Given, When, Then} = require('cucumber');
const browserWaitUtility = require('../utils/browserWaitUtility');
const cartPage = require('../pages/storefront/cartPage');
const browserTextUtility = require('.././utils/browserTextUtility');
const addToCartUtility = require('.././utils/addToCartUtility');
const myAccountPage = require('../pages/storefront/myAccountPage');
const orderHistoryDetailPage = require('../pages/storefront/orderHistoryDetailPage');
const navigationUtility = require('.././utils/navigationUtility');

When(/^a (.*) has been added to the cart$/, (productID) => {
    browser.url('/cart/add/' + envConfig.products[productID]);
    helpers.setProductCode(envConfig.products[productID]);
});

Then(/^I will be redirected to basket page$/, () => {
    helpers.assertPageId(cartPage.pageId.value);
});

Then(/^I will see my existing item$/, () => {
    expect(browserTextUtility.getElementTextFromListOfElements(cartPage.existingItems.value,1)).to.equal(i18n.__('existingItemText'));

});

When(/^I see new section text as(.*)$/, (newlyAddedItemText) => {
    expect(browserTextUtility.getElementTextFromListOfElements(cartPage.addedNewItemText.value,0)).to.equal(i18n.__('addedNewItemText'));
});

When(/^I add a new item (.*)to my basket$/, (productName) => {
    cartPage.inputProductCodeIntoQuickAdd(productName);
    cartPage.addProductToBasketFromQuickSearch(productName);
});

Then(/^the new item will be added to the basket$/, () => {
    cartPage.verifySuccessMsgOfNewlyAddedItem();
});

Then(/^I amend the quantity of (.*) to the newly added items$/, (desiredAmount) => {
    cartPage.enterDesiredAmount(desiredAmount);
});

When(/^the order total will only reflect the newly added item$/, () => {
    cartPage.verifyNewlyAddedOrderTotal();

});

Then(/^I see a message with options to remove all items$/,(table)=>{
cartPage.verifyRemoveProductPopUpDisplayed(table().raw[0].toString());
});

Then(/^My basket is empty$/,()=>{
    cartPage.verifyMyBasketEmptyMsg();

});

Then(/^I don't see continue button on the basket page$/,()=>{
    cartPage.VerifyContinueToCheckoutBtnDisplayed();
});

When(/^I increase the quantity of the newly added product by (.*)$/,(desiredAmount)=>{
    cartPage.increaseQuantityOfNewlyAddedProduct(desiredAmount);
});


Then(/^I amend the quantity of (.*) to the newly added items$/, (desiredAmount) => {
    cartPage.enterDesiredAmount(desiredAmount);
});


When(/^I proceed to checkout$/, () => {
    cartPage.clickToContinueToCheckoutButton();
});

Then(/^I see a message with options to remove all items$/,(table)=>{
cartPage.verifyRemoveProductPopUpDisplayed(table().raw[0].toString());
});

Then(/^I should see progress bar$/, ()=>{
cartPage.verifyProgressBar();
});

Then (/^I continue to add products from the page I clicked on the cancel button$/,()=>{
cartPage.verifySearchBarDisplayed();
});

When (/^I click No$/,()=>{
    cartPage.verifyNoTextAndClick();
});

When(/The Orange notification persistent across the user journey at the top of the page$/,()=>{
    cartPage.verifyOrangeCancelNotification();
    helpers.navigate('accountSummary');
    myAccountPage.verifyOrangeNotification();
    navigationUtility.navigateToOrderHistoryOverViewPage();
    orderHistoryDetailPage.verifyOrangeCancelNotificationDisplayed();
    navigationUtility.navigateToOrderHistoryDetailPage();
    orderHistoryDetailPage.verifyOrangeCancelNotificationDisplayed();
});


Given(/^change the quantity (.*)$/,  (amount) => {
    helpers.changeProductQuantity(amount);
});

Then(/^the existing basket item will be disabled$/, () => {
    cartPage.verifyExistingItemsAreDisplayedAsDisabled();
});

