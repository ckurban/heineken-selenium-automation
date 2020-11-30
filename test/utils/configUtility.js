const cronJobs = require('../api/hybrisV6/ws410/cronjobs.js');
const b2bUnit = require('../api/hybrisV6/ws410/b2bUnit');
const consent = require('../api/hybrisV6/ws410/consent');
const orderTemplate = require('../api/hybrisV6/ws410/orderTemplate');
const orderTemplateUtility = require('../utils/orderTemplateUtility');
const cart = require("../api/hybrisV6/ws410/cart");
const orders = require("../api/hybrisV6/ws410/orders");

const configUtility = {
    runCronjobForScenario: (cronjobName) => {
        cronJobs.runCronjob(cronjobName);
    },

    showPricesForB2bUnit: () => {
        browser.call(async () => {
            await b2bUnit.showPricesForB2bUnit(envConfig.b2bUnit.soldto1);
        });
    },

    hideGDPRConsent() {
        browser.call(async () => {
            await consent.disableConsentFormForCmsSite()
        });
    },

    showGDPRConsent() {
        browser.call(async () => {
            await consent.enableConsentFormForCmsSite()
        });
    },

    deleteOrderTemplate: () => {
        browser.call(async () => {
            await orderTemplate.deleteOrderTemplateByID(orderTemplateUtility.templateID);
        });
    },

    deleteCurrentUsersCart: () => {
        browser.call(async () => {
            await cart.deleteB2bCustomersCart()
        });
    },

    deleteOrder: () => {
        browser.call(async () => {
            await orders.deletePreviouslyPlacedOrder();
        });
    }
};
module.exports = configUtility;
