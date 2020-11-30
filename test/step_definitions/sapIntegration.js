const {Given, When, Then} = require('cucumber');
const orderHistory = require('../api/sapIntegration/orderHistory');
const orderSubmit = require('../api/sapIntegration/orderSubmit');
const pollingUtility = require('../utils/pollingUtility');

When(/^SAP have rejected the order$/, () => {
    orderHistory.sendOrderHistoryRejectionStatus();
});

When(/^SAP send an offline update to the order$/, () => {
    orderHistory.submitOrderHistoryWithNewItem();
});

When(/^the order is confirmed from SAP$/, async () => {
    browser.call(async () => {
        orderSubmit.sendOrderSubmitResponse();
        await pollingUtility.pollUntil(() => {
            return orderSubmit.verifyOrderStatusHasChangedToCompleted().then(isCompleted => {
                return isCompleted ? isCompleted : orderSubmit.sendOrderSubmitResponse();
            });
        });
    });
});

When(/^SAP order history interface has run for the amended order$/, (table) => {
    let tableHash = table.rowsHash();
    orderHistory.submitOrderHistoryForOnlineAmendedOrder(tableHash);
});

When(/^SAP sends zero prices via the order history interface$/, () => {
    orderHistory.submitOrderHistoryWithZeroPrices();
});

When(/^SAP send a modified deliveryType via the orderHistoryInterface$/, () => {
    orderHistory.submitOrderHistoryWithDifferentDeliveryType();
});