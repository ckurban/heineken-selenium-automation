const {Given, When, Then} = require('cucumber');
const searchResultPage = require('../pages/storefront/searchResultPage');
const productDetailPage = require('../pages/storefront/productDetailPage');
const dashboardPage = require('../pages/storefront/dashboardPage');
const productCategoryPage = require('../pages/storefront/productCategoryPage');

Then(/^there is no quantity spinner for spirit product on product details page$/, () => {
    productDetailPage.verifyNoSpinner();
});

Then(/^there is no add to basket for spirit product on product details page$/, () => {
    productDetailPage.verifyNoAddToBasketButton();
});

Then(/^there is no add to template option for spirit product on product details page$/, () => {
    productDetailPage.verifyNoAddToOrderTemplate();
});

Then(/^I see a notification which explains why the product is disabled on product details page$/, () => {
    productDetailPage.verifyNotificationForNoLicense();
});

Then(/^there is no quantity spinner for spirit product on search result page$/, () => {
    searchResultPage.verifyNoQuantitySpinner();
});

Then(/^there is no add to basket for spirit product on search result page$/, () => {
    searchResultPage.verifyNoAddToBasketButton(envConfig.products.spiritProduct);
});

Then(/^there is no add to template option for spirit product on search result page$/, () => {
    searchResultPage.verifyNoAddToOrderTemplate();
});

Then(/^I see a notification which explains why the product is disabled on auto complete$/, () => {
    searchResultPage.verifyNotificationForNoLicenseForAutoComplete();
});

Then(/^I see a notification which explains why the product is disabled on search result page$/, () => {
    searchResultPage.verifyNotificationForNoLicense();
});

Then(/^there is no quantity spinner for spirit product on search overlay$/, () => {
    dashboardPage.verifyNoQuantitySpinner();
});

Then(/^there is no add to basket for spirit product on search overlay$/, () => {
    dashboardPage.verifyNoAddToBasketButton();
});

Then(/^there is no add to template option for spirit product on search overlay$/, () => {
    dashboardPage.verifyNoAddToOrderTemplate();
});

Then(/^I see a notification which explains why the product is disabled on search overlay$/, () => {
    dashboardPage.verifyNotificationForNoLicense();
});

Then(/^I navigate to (.+) PLP$/, (categoryType) => {
    browser.url(envConfig.url[categoryType]);
});

When(/^I navigate to Category page of (.+) for France$/, (productCode) => {
    if (productCode === 'marketplace1') {
        helpers.setProductCode(envConfig.marketPlaceProduct1);
    }
    if (productCode === 'marketplace2') {
        helpers.setProductCode(envConfig.marketPlaceProduct2);
    }

    helpers.navigate('marketplaceProductCategory');
});

Then(/^I should see the best offer price (.*) on Product Category page$/, (expectedPrice) => {
    productCategoryPage.verifyProductPrice(expectedPrice);
});

Then(/^I see the ABV value$/, () => {
    productCategoryPage.verifyAbvValueIsPresentForProduct();
});
