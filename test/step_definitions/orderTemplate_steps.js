const {Given, When, Then} = require('cucumber');
const customerOrderTemplateDetailPage = require('../pages/storefront/customerOrderTemplateDetailPage');
const orderTemplateOverviewPage = require('../pages/storefront/orderTemplateOverviewPage');
const cartPage = require('../pages/storefront/cartPage');
const orderTemplateUtility = require('../utils/orderTemplateUtility');

Given(/^I am on the order template (overview|detail) page$/, (pageType) => {

    switch (pageType) {

        case 'overview':
            helpers.loginAndProceedToOrderTemplateOverviewPage();
            break;

        case 'detail':
            let templateId = orderTemplateOverviewPage.getTemplateId();
            helpers.navigateToSpecificOrderTemplate(templateId);
            break;

        default:
            logger.info(' Invalid page type for Order Template - please check your step!!!');
            break;
    }
});

When(/^I (create|delete|rename|copy) order template page$/, (action) => {

    switch (action) {

        case 'create':
            orderTemplateOverviewPage.createOrderTemplate();
            break;

        case 'delete':
            orderTemplateOverviewPage.deleteOrderTemplate();
            break;

        case 'rename':
            orderTemplateOverviewPage.renameOrderTemplate();
            break;

        case 'copy':
            orderTemplateOverviewPage.copyOrderTemplate();
            break;

        default:
            logger.error(' Invalid action type for Order Template - please check your step!!!');
    }
});

When(/^I (add|remove) a random product (to|from) the order template$/, (action, toFrom) => {

    switch (action) {

        case 'add':
            customerOrderTemplateDetailPage.addRandomProduct(false);
            break;

        case 'remove':
            customerOrderTemplateDetailPage.removeRandomProduct();
            break;

        default:
            logger.info(' Invalid action type for Order Template - please check your step!!!');
            break;
    }

});

When(/^I add product (.+) to the order template$/, (product) => {
    customerOrderTemplateDetailPage.attemptToAddProduct(product);
});

Then(/^I should be redirected to the newly created order template page$/, () => {
    customerOrderTemplateDetailPage.verifyTemplateName();
    orderTemplateOverviewPage.setTemplateIdFromURL();
});

When(/^I reset all quantities for products$/, () => {
    customerOrderTemplateDetailPage.resetQuantitiesForAllProducts();
});

When(/^I increase the quantity of the first product by (.+)$/, (desiredAmount) => {
    customerOrderTemplateDetailPage.increaseQuantityOfFirstEnabledProduct(desiredAmount);
});

When(/^I proceed to the basket page$/, () => {
    customerOrderTemplateDetailPage.proceedToTheBasket();
});

Then(/^The order template should not be displayed on the template overview page$/, () => {
    orderTemplateOverviewPage.verifyOrderTemplateDeleted();

});

Then(/^The selected product with quantity (.+) should be within the basket$/, (desiredAmount) => {
    cartPage.verifyProductCode();
    cartPage.verifyProductAmount(desiredAmount);
});

Then(/^The product (should|should not) be shown on the order template detail page$/, (condition) => {

    switch (condition) {

        case 'should':
            customerOrderTemplateDetailPage.verifyProductAdded();
            break;

        case 'should not':
            customerOrderTemplateDetailPage.verifyProductDeleted();
            break;

        default:
            logger.info(' Invalid action type for Order Template - please check your step!!!');
            break;
    }
});

When(/^I add product (.+) to the order template for Customer Specific Price$/, (productCustomerSpecific) => {
    customerOrderTemplateDetailPage.attemptToAddProductCustomerSpecific(productCustomerSpecific);
});

When(/^I add product (.+) to the order template for Sales Org Specific Price$/, (productSalesOrgSpecific) => {
    customerOrderTemplateDetailPage.attemptToAddProductCustomerSpecific(productSalesOrgSpecific);
});

When(/^I add a product from a product ad container to the order template$/, () => {
    customerOrderTemplateDetailPage.addProductAdContainerToOrderTemplate();
});

Then(/^The product appears on the selected order template details page$/, () => {
    customerOrderTemplateDetailPage.verifyProductOnTemplate();
});

When(/^I add marketplace (.+) product to the order template$/, (marketplaceProductType) => {
    customerOrderTemplateDetailPage.addRandomProduct(true, marketplaceProductType);
});

Then(/^I should see the best offer price (.+) on order template detail page$/, (bestOfferProductPrice) => {
    customerOrderTemplateDetailPage.verifyProductPrice(bestOfferProductPrice);
});

When(/^I search for (.*) over the search overlay$/, (productType) => {

    productType = productType.toLowerCase();

    switch (productType) {
        case 'marketplace1':
            customerOrderTemplateDetailPage.attemptToAddProduct(envConfig.marketPlaceProduct1);
            break;
        case 'marketplace2':
            customerOrderTemplateDetailPage.attemptToAddProduct(envConfig.marketPlaceProduct2);
            break;
        default:
            logger.info('Unsupported product type %s', productType);

    }
});

Then(/^I should see the best offer price (.*) on the order template search overlay$/, (bestOfferProductPrice) => {
    customerOrderTemplateDetailPage.verifyProductPriceOnQuickAddSearchOverlay(bestOfferProductPrice);
});

Given(/^I have created an order template and am on the order template overview page$/, () => {
    helpers.navigate('orderTemplate');
    orderTemplateOverviewPage.createOrderTemplate();
    orderTemplateOverviewPage.setTemplateIdFromURL();
    helpers.navigate('orderTemplate');
});

Given(/^I have created an order template and am on the order template detail page$/, () => {
	helpers.navigate('orderTemplate');
	orderTemplateOverviewPage.createOrderTemplate();
});

Then(/^I remove the order template from the order template overview page$/, () => {
	helpers.navigate('orderTemplate');
	orderTemplateOverviewPage.deleteOrderTemplate();
});

Then(/^the name will be changed on the order template overview page$/, () => {
    const templateName = orderTemplateOverviewPage.getOrderTemplateName();
    expect(templateName).to.equal(orderTemplateUtility.templateName);
});
