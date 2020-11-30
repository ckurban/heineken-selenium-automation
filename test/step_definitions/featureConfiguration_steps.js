const {Given, When, Then} = require('cucumber');
const impexData = require('../api/hybrisV6/impexImport');

Given(/^I unblock the blocked IP$/, () => {
    impexData.unblockIP();
});

When(/^I want to set the feature config (.+) property to (.+) for store (.+)$/, (key, value, store) => {
    impexData.changeFeatureForStore(key, value, store);
});

Then(/^I want to reset all price line feature configurations to default for (.+) store$/, (store) => {
    impexData.resetDefaultPriceLinesFeaturesForStore(store);
});
