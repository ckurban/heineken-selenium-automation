const {Given, When, Then} = require('cucumber');
const dashboardPage = require('../pages/storefront/dashboardPage');
const searchResultPage = require('../pages/storefront/searchResultPage');
const searchOverlay = require('../pages/storefront/searchOverlay');
const cartPage = require('../pages/storefront/cartPage');

When(/^I search for product (.+) over search overlay$/, (productName) => {

    dashboardPage.searchForProduct(envConfig.products[productName]);
    helpers.setProductCode(envConfig.products[productName]);

});

When(/^I search for product (.+) over Quick Add and attempt to add to basket$/, (productName) => {
    cartPage.inputProductCodeIntoQuickAdd(productName);
    cartPage.addProductToBasketFromQuickSearch(productName);
});

Then(/^I should see list of products on dashboard page$/, () => {
    dashboardPage.verifySearchResult();
});

Then(/^I should see (.+) label on the product$/, (discountName) => {

    discountName = discountName.toLowerCase();

    switch (discountName) {

        case 'special offer':
            searchResultPage.verifySpecialOfferLabel();
            break;

        case 'my discount':
            searchResultPage.verifyMyDiscountLabel();
            break;

        case 'leaflet':
            searchResultPage.verifyLeafletLabel();
            break;
    }
});

Then(/^I should not see (.+) label on the product$/, (discountName) => {

    discountName = discountName.toLowerCase();

    switch (discountName) {

        case 'special offer':
            searchResultPage.verifySpecialOfferLabelNotExist();
            break;

        case 'my discount':
            searchResultPage.verifyMyDiscountLabelNotExist();
            break;

        case 'leaflet':
            searchResultPage.verifyLeafletLabelNotExist();
            break;
    }
});

Then(/^The label (.+) should be clickable$/, (discountName) => {

    discountName = discountName.toLowerCase();

    switch (discountName) {

        case 'special offer':
            searchResultPage.verifySpecialOfferLabelClickable();
            break;

        case 'my discount':
            searchResultPage.verifyMyDiscountLabelClickable();
            break;

        case 'leaflet':
            searchResultPage.verifyLeafletLabelClickable();
            break;
    }
});

When(/^I click Search button$/, () => {
    dashboardPage.clickOnSearchButton();
});

Then(/^I should see the product (.*) on dashboard page$/, (productCode) => {
    dashboardPage.verifySearchResultOnProductList(productCode);
});

Then(/^I should see the best offer price (.+) on search result page$/, (bestOfferProductPrice) => {
    searchResultPage.verifyProductPrice(bestOfferProductPrice);
});

Then(/^I should see the best offer price (.+) on the search overlay$/, (bestOfferProductPrice) => {
    dashboardPage.verifyProductPriceOnSearchOverlay(bestOfferProductPrice);
});

Then(/^I should only see search results pertaining to (.+)$/, (searchResultText) => {
    searchOverlay.collectAllSearchResults(searchResultText)
});
