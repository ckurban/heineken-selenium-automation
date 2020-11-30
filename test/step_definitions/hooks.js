const {Before, After} = require('cucumber');
const configUtility = require("../utils/configUtility");
const customerUtility = require("../utils/customerUtility");
const deliveryRestriction = require('../api/hybrisV6/ws410/deliveryRestriction');
const cartPage = require('../pages/storefront/cartPage');

Before({tags: "@enableConsentForm"}, () => {
    configUtility.showGDPRConsent();
});

After({tags: "@disableConsentForm"}, () => {
    configUtility.hideGDPRConsent();
});

Before({tags: "@resetCartForShipToUser or " + "@resetCartForCreditUser or " +
        "@resetCartForNonCreditUser or " + "@resetCartForSoldToUser or " +
        "@resetCartForCashOnCardCustomer" + "@resetCartForSoldTo"}, (testCase) => {
    const tags = testCase.scenario.tags;
    tags.forEach(tag => {
        switch (tag.name) {
            case '@resetCartForShipToUser':
                customerUtility.customer = envConfig.users.shipTo.username;
                break;
            case '@resetCartForCreditUser':
                customerUtility.customer = envConfig.users.credit.username;
                break;
            case '@resetCartForNonCreditUser':
                customerUtility.customer = envConfig.users.nonCredit.username;
                break;

            case '@resetCartForSoldToUser':
                customerUtility.customer = envConfig.users.soldTo.username;
                break;
            case '@resetCartForSoldTo':
                customerUtility.customer = envConfig.users.soldToUser.username;
                break;
            case '@resetCartForCashOnCardCustomer':
                customerUtility.customer = envConfig.users.cashOnCardCustomer.username;
                break;
        }
    });
    configUtility.deleteCurrentUsersCart();
});

After({tags: "@setHidePricesToFalse"}, () => {
    configUtility.showPricesForB2bUnit();
});

After({tags: "@deleteTemplate"}, () => {
    configUtility.deleteOrderTemplate();
});

Before({tags: "@userDocs"}, () => {
    configUtility.runCronjobForScenario(envConfig.cronjobs.fullDocumentIndex);
});

Before({tags: '@reloadSession'}, () => {
  browser.reload();
});

After({tags: '@disableDeliveryRestriction'}, () => {
    deliveryRestriction.disableDeliveryRestriction();
});

After({tags: '@deleteOrder'}, () => {
    configUtility.deleteOrder();
});



