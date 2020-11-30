const {Given, When, Then} = require('cucumber');
const productCategoryPage = require('../pages/storefront/productCategoryPage');
const productDetailPage = require('../pages/storefront/productDetailPage');
const searchResultPage = require('../pages/storefront/searchResultPage');
const dashboardPage = require('../pages/storefront/dashboardPage');
const cartPage = require('../pages/storefront/cartPage');
const checkoutReviewPage = require('../pages/storefront/checkoutReviewPage');
const addToCartUtility = require('../utils/addToCartUtility');

When(/^I navigate to (.+) category page$/, (categoryType) => {

    switch (categoryType) {

        case 'Empty Crate':
            helpers.navigate('emptycrate');
            break;

        default:
            browser.url(helpers.getUrl() + envConfig.url.category);
            break;
    }
});

When(/^I navigate to product number (.+) from product type(.+) and category (.+) sorting by (.+)$/, (productDisplayOrderNumber, products, categoryDisplayOrderNumber, sortType) => {
    topMenu.navTo(productDisplayOrderNumber, products, categoryDisplayOrderNumber, sortType);
});

When(/^I add first product to cart over the product category page$/, () => {
    productCategoryPage.addFirstProductToCartOverProductCategory();
});

When(/^I add first bundle product to cart over the product category page$/, () => {
    productCategoryPage.addBundleProductToCartOverProductCategory();
});

When(/^I attempt to add to the basket$/, () => {
    dashboardPage.addToBasketOnSearchOverlayResult();
});

When(/^I go to the basket from product category page$/, () => {
    browser.url('cart');
});

When(/^I search and add (.+) product over product detail page$/, (product) => {
    productDetailPage.goToUrlAndSearchFor(envConfig.products[product]);
    productDetailPage.addProductToCart(envConfig.amounts.amount);
    helpers.clickGoToBasketButtonPopupWindow();
});

When(/^I search for a product (.+) over search results page$/, (product) => {
    searchResultPage.goToUrlForSearchString(envConfig.products[product]);

});

When(/^I search for a product (.+) over product detail page$/, (productName) => {
    productDetailPage.goToUrlAndSearchFor(envConfig.products[productName]);
});

When(/^I search for a product (.+) over product detail page with uppercase productcode$/, (productName) => {
    productDetailPage.goToUrlAndSearchFor(productName);
});

When(/^I add a product with amount (.+) over product detail page$/, (amount) => {
    productDetailPage.addProductToCart(amount);
});

When(/^I add a product with amount (.+) over search results page$/, (amount) => {
    searchResultPage.enterDesiredAmount(amount);
    searchResultPage.clickAddToBasketButton();
});

When(/^I click on (.+) button on pop up window$/, (button) => {

    switch (button) {

        case 'Go to basket':
            helpers.clickGoToBasketButtonPopupWindow();
            break;

        case 'Continue shopping':
            helpers.clickContinueShoppingButtonPopupWindow();
            break;

        default:
            helpers.clickGoToBasketButtonPopupWindow();
            break;
    }
});

Then(/^the product should be in the cart$/, () => {
    if (userCategory === constants.userCategory.fr) {
        cartPage.verifyProductAmount(helpers.getProductQuantity());
    } else {
        cartPage.verifyProductAmount(envConfig.amounts.amount);
    }
    cartPage.verifyProductCode(helpers.getProductCode());
});

Then(/^the product should be in the cart with right product code$/, () => {
    helpers.navigate('cart');
    cartPage.verifyProductCode(helpers.getProductCode());
});

Then(/^the product should be in the cart with right product amount (.+)$/, (amount) => {
    cartPage.verifyProductAmount(amount);
});

Then(/^I should see warning message$/, () => {
    dashboardPage.verifySalesBlockedWarningMessage();
});

Then(/^I should see Subtotal value$/, () => {
    cartPage.verifySubtotalGreaterThanZero();
});

Then(/^I should see VAT value greater than zero$/, () => {
    cartPage.verifyVATGreaterThanZero();
});

Then(/^I should see VAT value equal to zero$/, () => {
    cartPage.verifyVATEqualToZero();
});

Then(/^I should see Total without RPM value$/, () => {
    cartPage.verifyTotalWithoutRPMGreaterThanZero();
});

Then(/^I should see Total with RPM value$/, () => {
    cartPage.verifyTotalWithRPMGreaterThanZero();
});

Then(/^I should see Total with RPM value is equal to Total without RPM value$/, () => {
    cartPage.verifyTotalWithoutRPMEqualToTotalWithRPM();
});

Then(/^I should see Total with RPM value is greater than Total without RPM value$/, () => {
    cartPage.verifyTotalWithoutRPMGreaterThanTotalWithRPM();
});

Then(/^I should see Cash and Invoice payment types$/, () => {
    cartPage.verifyPaymentTypeDisplayed();
});

Then(/^The Cash button has a tool tip$/, () => {
    cartPage.verifyCashButtonTooltipExist();
});

Then(/^Continue button is (disabled|enabled)$/, (status) => {

    if (status === 'disabled') {
        cartPage.verifyContinueButtonDisabled();
    } else {
        cartPage.verifyContinueButtonEnabled();
    }
});

Then(/^I select (Cash|Invoice) payment type$/, (paymentType) => {
    cartPage.selectPaymentType(paymentType);
});

Then(/^I should not see any payment types$/, () => {
    cartPage.verifyNoPaymentTypeDisplayed();
});

Then(/^I (should|should not) see the (.+) price line on the cart page$/, (displayedFlag, priceLineLabel) => {
    checkoutReviewPage.verifyPriceLineVisible(priceLineLabel, helpers.formatToBoolean(displayedFlag));
});

Then(/^I should see the best offer price (.+) on the cart page$/, (bestOfferProductPrice) => {
    cartPage.verifyProductPrice(bestOfferProductPrice);
});

Then(/^I should see the best offer price (.+) on the cart quick\-add overlay$/, (bestOfferProductPrice) => {
    cartPage.verifyProductPrice(bestOfferProductPrice);
});

When(/^I search for (.+) product over the cart quick\-add$/, (productType) => {

    helpers.navigate('cart');

    productType = productType.toLowerCase();

    switch (productType) {
        case 'marketplace1':
            cartPage.inputProductCodeIntoQuickAdd(envConfig.marketPlaceProduct1);
            break;
        case 'marketplace2':
            cartPage.inputProductCodeIntoQuickAdd(envConfig.marketPlaceProduct2);
            break;
        default:
            logger.info('Unsupported product type %s', productType);

    }

});

When(/^I click on the mini basket overlay$/, () => {
    productDetailPage.clickOnMiniBasket();
});

Then(/^I should see the best offer price (.*) on the mini basket overlay$/, (bestOfferProductPrice) => {
    productDetailPage.verifyProductPriceOnMiniBasket(bestOfferProductPrice);
});

Then(/^I should see prompt with warning message$/, () => {
    dashboardPage.verifySalesBlockedWarningMessageOnPrompt();
});

Then(/^the products should be in the cart with the correct product codes$/, () => {
    expect(addToCartUtility.products).to.contains(envConfig.products.product01, envConfig.products.product03)
});