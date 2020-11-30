const {Given, When, Then} = require('cucumber');
const cartPage = require('../pages/storefront/cartPage');

Then(/^I (should|should not) see Customer Specific Price icon in the Product Ad container for it$/, (condition) => {

    if (condition === 'should not') {
        cartPage.verifyButtonIconCustomerSpecificDisplayedForProductAdContainer(false);
    } else {
        cartPage.verifyButtonIconCustomerSpecificDisplayedForProductAdContainer(true);
    }
});


