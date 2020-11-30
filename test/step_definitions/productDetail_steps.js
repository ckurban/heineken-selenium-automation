const {Given, When, Then} = require('cucumber');
const productDetailPage = require('../pages/storefront/productDetailPage');
const searchResultPage = require('../pages/storefront/searchResultPage');
const cartPage = require('../pages/storefront/cartPage');

Then(/^I should see cross selling product on product detail page$/, () => {
    productDetailPage.verifyCrossSellProductVisible();
});

Then(/^I (should|should not) see up selling product on product detail page$/, (condition) => {

    if (condition === 'should') {
        productDetailPage.verifyUpSellProductVisible();

    } else {
        productDetailPage.verifyUpSellProductNotExist();

    }
});

Then(/^I (should|should not) see related product on product detail page$/, (condition) => {

    if (condition === 'should not') {
        productDetailPage.verifyRelatedProductNotExist();

    } else {
        productDetailPage.verifyRelatedProductVisible();

    }
});

Then(/^The label (.+) should be clickable on product detail page$/, (discountName) => {

    discountName = discountName.toLowerCase();

    switch (discountName) {

        case 'special offer':
            productDetailPage.verifySpecialOfferLabelClickable();
            break;

        case 'my discount':
            productDetailPage.verifyMyDiscountLabelClickable();
            break;

        case 'leaflet':
            searchResultPage.verifyLeafletLabelClickable();
            break;
    }
});

Then(/^I (should|should not) see Customer Specific Price icon$/, (condition) => {
    if (condition === 'should') {
        cartPage.verifyButtonIconCustomerSpecificDisplayed(true);
    } else {
        cartPage.verifyButtonIconCustomerSpecificDisplayed(false);
    }
});

Then(/^the breadcrumbs appear as follows$/, function (table) {
    const breadcrumbs = table.raw();
    productDetailPage.verifyBreadcrumbs(breadcrumbs);
});

When(/^I navigate to my (.+) product detail page$/, (marketplaceProductType) => {

    marketplaceProductType = marketplaceProductType.toLowerCase();

    switch (marketplaceProductType) {
        case 'marketplace1':
            productDetailPage.goToProductDetailPage(envConfig.marketPlaceProduct1);
            break;
        case 'marketplace2':
            productDetailPage.goToProductDetailPage(envConfig.marketPlaceProduct2);
            break;
        default:
            logger.info('Not supported product type %s for navigation on product detail page', marketplaceProductType);
            break;
    }
});

Then(/^I should see the best offer price (.+) on product detail page$/, (bestOfferProductPrice) => {
    productDetailPage.verifyProductPrice(bestOfferProductPrice);
});

Then(/^the product is unavailable for purchase$/, () => {
    productDetailPage.verifyAddToBasketButtonIsInactive()
});
