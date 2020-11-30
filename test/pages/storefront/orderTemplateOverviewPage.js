let templateName, templateId, menuButton;
const browserTextUtility = require('../../utils/browserTextUtility');

const orderTemplateUtility = require('../../utils/orderTemplateUtility');

const orderTemplateOverviewPage =  {

    /**
     * Order Template Overview page
     */

    pageId:                            {value : '.page-orderTemplateOverviewPage'},
    deletedPageTitle:                  {value : 'pageNotFound'},
    deletedPageBreadcrumb:             {value : '.breadcrumbs__current'},
    deletedPageBreadcrumbValue:        {value : 'Page Not Found'},
    createOrderTemplatePlusButton:     {value : '.card__create-order-template'},
    orderTemplateNameInputField:       {value : '[id="order-template-name"]'},
    orderTemplateSaveButton:           {value : '.atm-createOrderTemplate'},
    deleteTemplateYesButton:           {value : '[class="button button--inverse button--small js-delete-order-template atm-confirm-template-deletion"]'},
    deleteTemplateNoButton:            {value : '[class="button button--inverse button--small atm-cancel-template-deletion"]'},
    orangeCancelNotification:          {value :'#notifications'},

    createOrderTemplate: () => {
        orderTemplateOverviewPage.clickOnOrderTemplatePlusButton();
        orderTemplateOverviewPage.enterOrderTemplateName();
        orderTemplateOverviewPage.saveOrderTemplate();
        orderTemplateOverviewPage.setTemplateIdFromURL();
    },

    clickOnOrderTemplatePlusButton: () => {
        helpers.click(orderTemplateOverviewPage.createOrderTemplatePlusButton.value);
    },

    saveOrderTemplate: () => {
        helpers.click(orderTemplateOverviewPage.orderTemplateSaveButton.value);
    },

    deleteOrderTemplate: () => {
        orderTemplateOverviewPage.clickCustomOrderTemplateBurgerMenuButton();
        orderTemplateOverviewPage.clickCustomOrderTemplateBurgerMenuDeleteButton();
        helpers.clickElementFromListOfElements(orderTemplateOverviewPage.deleteTemplateYesButton.value, 0);
    },

    clickCustomOrderTemplateBurgerMenuDeleteButton: () => {
        let menuDeleteButton = orderTemplateOverviewPage.getOrderTemplateBurgerMenuDeleteButtonSelector();
        helpers.click(menuDeleteButton);
    },

    renameOrderTemplate: () => {
        orderTemplateOverviewPage.clickCustomOrderTemplateBurgerMenuButton();
        const renameButton = orderTemplateOverviewPage.getOrderTemplateBurgerMenuRenameButtonSelector();
        helpers.click(renameButton);
        browser.clearElement(orderTemplateOverviewPage.orderTemplateNameInputField.value);
        browser.click(orderTemplateOverviewPage.orderTemplateNameInputField.value);
        browser.keys(templateName + '_renamed');
        orderTemplateOverviewPage.saveOrderTemplate();
        orderTemplateUtility.templateName = templateName + '_renamed';
    },

    copyOrderTemplate: () => {
        helpers.navigate('orderTemplate');
        orderTemplateOverviewPage.clickCustomOrderTemplateBurgerMenuButton();
        const copyButton = orderTemplateOverviewPage.getOrderTemplateBurgerMenuCopyButtonSelector();
        helpers.click(copyButton);
        const templateName = orderTemplateUtility.templateName + '_copied';
        helpers.setValue(orderTemplateOverviewPage.orderTemplateNameInputField.value, templateName);
        orderTemplateUtility.templateName = templateName;
        orderTemplateOverviewPage.saveOrderTemplate();
    },

    enterOrderTemplateName: () => {
        templateName = envConfig.automatedName + helpers.getCurrentDateTimeFormatted();
        helpers.setValue(orderTemplateOverviewPage.orderTemplateNameInputField.value, templateName);
        orderTemplateUtility.templateName = templateName;
    },

    clickCustomOrderTemplateBurgerMenuButton: () => {
        menuButton = orderTemplateOverviewPage.getOrderTemplateBurgerMenuButtonSelector();
        helpers.click(menuButton);
    },

    verifyOrderTemplateDeleted: () => {
        expect(browser.isExisting(menuButton)).to.equal(false);
        helpers.assertPageId(orderTemplateOverviewPage.pageId.value);
    },

    setTemplateIdFromURL: () => {

        let url = browser.getUrl();
        templateId = url.replace(/.*orderTemplate\/([^\/]+).*/, '$1');
        orderTemplateUtility.templateID = templateId;
    },

    setTemplateId: (templateNumber) => {

        templateId = templateNumber;
    },

    getTemplateName: () => {
        return templateName;
    },

    getTemplateId: () => {
        return templateId;
    },

    getOrderTemplateBurgerMenuButtonSelector: () => {
        return '[data-order-template-id="' + orderTemplateUtility.templateID + '"] [class="hamburger-menu js-hamburger-menu atm-openMenu"]';
    },

    getOrderTemplateBurgerMenuDeleteButtonSelector: () => {
        return '[data-order-template-id="' + orderTemplateUtility.templateID + '"] [class="button js-open-delete-order-template-modal"]';
    },

    getOrderTemplateBurgerMenuRenameButtonSelector: () => {
        return '[data-order-template-id="' + orderTemplateUtility.templateID + '"] [class="button js-open-rename-order-template-modal"]';
    },

    getOrderTemplateBurgerMenuCopyButtonSelector: () => {
        return '[data-order-template-id="' + orderTemplateUtility.templateID + '"] [class="button js-open-copy-order-template-modal"]';
    },

    getOrderTemplateName: () => {
        return browserTextUtility.getText('[data-order-template-id="' + orderTemplateUtility.templateID + '"] [class="card__header"]')
    },

    verifyOrangeCancelNotificationDisplayed:()=>{
        browser.waitForVisible(orderTemplateOverviewPage.orangeCancelNotification.value);
        expect(browser.isExisting(orderTemplateOverviewPage.orangeCancelNotification.value)).to.equal(true);

    },
};

module.exports = orderTemplateOverviewPage;
