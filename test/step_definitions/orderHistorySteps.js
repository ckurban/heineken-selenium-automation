const {Given, When, Then} = require('cucumber');
const navigationUtility = require('.././utils/navigationUtility');
const orderHistoryDetailPage = require('../pages/storefront/orderHistoryDetailPage');

Given(/^order history detail page is visited$/, () => {
    navigationUtility.navigateToOrderHistoryDetailPage();
});

Then (/^I see a (.*) button instead of (.*) button$/,(cancelBtn,addToOrderBtn)=>{
    orderHistoryDetailPage.verifyCancelButton(cancelBtn);
    orderHistoryDetailPage.verifyAddToOrderButtonNotVisible(addToOrderBtn);
});


Then(/^the order date will be displayed$/, () => {
    orderHistoryDetailPage.retrieveOrderDateAndVerifyDate();
});

Then(/^the delivery date will be displayed$/, () => {
    orderHistoryDetailPage.retrieveDeliveryDateAndVerifyDateIsCorrect();
});

Then(/^the order number will be de displayed$/, () => {
    orderHistoryDetailPage.retrieveOrderNumberAndVerifyCorrect();
});

Then(/^the (.*) will be be displayed$/, (expectedStatus) => {
    orderHistoryDetailPage.retrieveOrderStatusAndVerifyOrderStatus(expectedStatus);
});

Then(/^the (.*) will be displayed with the (.*) ordered$/, (productCode, quantity) => {
    orderHistoryDetailPage.retrieveProductAndVerifyProductCodeAndQuantityAreCorrect(productCode, quantity);
});

Then(/^the (.*) amount will be displayed$/, (total) => {
    orderHistoryDetailPage.retrievePriceTotalsAndVerifyTheyAreCorrect(total);
});

When(/^I can click on the (.*) button$/, (buttonText) => {
    orderHistoryDetailPage.verifyAddToOrderButtonPresentAndClick(buttonText);
});

Then(/^I am prompted with an option to make changes to the order$/, (table) => {
    orderHistoryDetailPage.verifyOrderAmendPopupDisplayed(table.raw()[0].toString());
});

When(/^I click yes$/,()=>{
    orderHistoryDetailPage.verifyYesTextAndClick();
});

When(/^I click on the Cancel button from order history detail page$/,()=>{
orderHistoryDetailPage.clickOnCancelButton();
});

Then(/^I see a pop up with the text 'Cancel changes to your order'$/,(table)=>{
    orderHistoryDetailPage.verifyCancelChangesPopUpDisplayed(table.raw()[0].toString());
});

Then(/^I see Yes And No buttons$/,()=>{
    orderHistoryDetailPage.verifyCancelPopUpYesNOBtns();
});

Then (/^I am directed to the order history detail page of the order I was amending$/,()=>{
    helpers.assertPageId(orderHistoryDetailPage.pageId.value);
    orderHistoryDetailPage.verifyAddToOrderButtonVisible();
});

Then (/^I can see order amended content with cutoff date and time$/,()=>{
    orderHistoryDetailPage.verifyOrderAmendedWidgetCutOffDate();
});

Then (/^I do not have any items on the basket anymore$/,()=>{
    helpers.navigate('cart');
   orderHistoryDetailPage.verifyBasketQuantity();
});


Then (/^I see the orange notification with 'Cancel changes' button at top of the page$/,()=>{
orderHistoryDetailPage.verifyOrangeCancelNotificationDisplayed();
orderHistoryDetailPage.verifyCancelChangesButtonDisplayed();
});

When (/^I click on the 'Cancel changes' button from orange notification$/,()=>{
orderHistoryDetailPage.clickOnCancelChangesButton();
});

Then (/^I can see order amended notification including cutoff date and time$/,()=>{
    orderHistoryDetailPage.verifyOrderAmendNotification();
});


Then(/The notification includes order number, delivery date ,cut off time and cut off date$/,()=>{
    orderHistoryDetailPage.verifyNotification();
});

Then(/^the order item will display (.*)$/, (rejectMessage) => {
    orderHistoryDetailPage.verifyRejectMessageIsDisplayed(rejectMessage);
});

Then (/^the order history detail page updated with (.*) item$/,(new_item)=>{
    orderHistoryDetailPage.verifyAddedItem(new_item);
});

Then(/^(.*) item displayed with quantity (.*), price (.*), name (.*)$/,(new_item, qty, entry_price, product_name)=>{
    orderHistoryDetailPage.verifyNewLineItemDetails(new_item, qty, entry_price, product_name);
});

Then(/^I see total amount as (.*) updated$/,(total_value)=>{
    orderHistoryDetailPage.verifyTotalValue(total_value);
});

Then(/^I see a link to product detail page$/,()=>{
   orderHistoryDetailPage.verifyPdpLink();
});

Then(/^the prices will display as zero$/, () => {
    orderHistoryDetailPage.verifyTotalsDisplayAsZero();
});

When(/^I see the updated delivery price as (.*)$/, (price) => {
    orderHistoryDetailPage.verifyDeliveryPrice(price);
});