const {Given, When, Then} = require('cucumber');
const searchResultPage = require('../pages/storefront/searchResultPage');

When(/^I go to the (.+) products category by clicking on bundle products on search results page$/, (type) => {
    searchResultPage.goToUrlForSearchString(' ');
    searchResultPage.filterBy(type);
});

Then(/^bundles notification message should be displayed$/, () => {
    searchResultPage.assertBundlesNotificationMessage();
    helpers.clickGoToBasketButtonPopupWindow();
});
