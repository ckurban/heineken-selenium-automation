const {Given, When, Then} = require('cucumber');
const checkoutDeliveryPage = require('../pages/storefront/checkoutDeliveryPage');
const delivery = require('../api/hybrisV6/ws410/delivery.js');

let defaultDeliveryDate = 'standard';

Given(/^I am a customer who has been excluded from a delivery charge$/, () => {
    browser.call(async () => {
        await delivery.excludeDeliveryCharge();
    });
});

When(/^I proceed to delivery page$/, () => {
    helpers.proceedToDeliveryPage();
});

Then(/^I should see only Standard Delivery Dates$/, () => {
    checkoutDeliveryPage.verifyStandardOnlyDates(2);
});

Then(/^The first date is selected by default$/, () => {
    checkoutDeliveryPage.verifyFirstDateSelectedDefault();
});

Then(/^I can select one of them$/, () => {
    checkoutDeliveryPage.selectFirstDeliveryDateFromCalendar(defaultDeliveryDate);
});

Then(/^I should not see Emergency delivery Dates$/, () => {
    checkoutDeliveryPage.verifyNoEmergencyDeliveryDateAvailable();
});

Then(/^I should not see Off day delivery Dates$/, () => {
    checkoutDeliveryPage.verifyNoOffdayDeliveryDateAvailable();
});

Then(/^I should not see Non Delivery Dates$/, () => {
    checkoutDeliveryPage.verifyNonDeliveryDateAvailable();
});

Then(/^I do not see any delivery fees for (.*)$/, (deliveryDay) => {
    switch (deliveryDay) {
        case 'offday':
            checkoutDeliveryPage.verifyOffDayDeliveryPrice();
            break;
        case 'sameday':
            checkoutDeliveryPage.verifySameDayDeliveryPrice();
            break;
    }

});

Then(/^(.*) delivery will disabled$/, (deliveryType) => {
    checkoutDeliveryPage.verifyDeliveryDayIsDisabled(deliveryType);
});

Then(/^standard delivery will be enabled$/, () => {
    browser.refresh();
    checkoutDeliveryPage.verifyDeliveryDayIsEnabled();
});
