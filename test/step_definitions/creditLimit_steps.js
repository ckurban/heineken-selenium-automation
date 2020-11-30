const {Given, When, Then} = require('cucumber');
const myAccountPage = require('../pages/storefront/myAccountPage');
const myCreditLimitsPage = require('../pages/storefront/myCreditLimitsPage');
const myCreditLimitsAddEditPage = require('../pages/storefront/myCreditLimitsAddEditPage');
const myCreditLimitsDetailsPage = require('../pages/storefront/myCreditLimitsDetailsPage');
const myOrderApprovalsDetailsPage = require('../pages/storefront/myOrderApprovalsDetailsPage');
const myOrderApprovalsPage = require('../pages/storefront/myOrderApprovalsPage');
const topMenu = require('.././utils/topMenu');
const orderUtility = require('.././utils/orderUtility');

Given(/^I set a credit limit per order for a soldTo$/, () => {
    myCreditLimitsPage.clickAddCreditLimitButton();
    myCreditLimitsAddEditPage.fillOutAddCreditLimitForm();
});

Given(/^I delete credit limit if any exist for a soldTo$/, () => {
    myCreditLimitsPage.deleteCreditLimitIfExist();
});

Given(/^I approve all existing orders if any exist$/, () => {
    topMenu.navToMyAccount();
    myAccountPage.clickAwaitingApprovalButton();
    myOrderApprovalsDetailsPage.approveAllExistingOrders();
});

Then(/^I should receive a success notification$/, () => {
    myCreditLimitsAddEditPage.verifyNotification();
});

Then(/^I should see newly created credit limit in My credit limits page$/, () => {
    myCreditLimitsPage.verifyNewlyCreatedCreditLimit();
});

Then(/^I should be able to delete newly created credit limit$/, () => {
    myCreditLimitsPage.getCreditLimitName();
    myCreditLimitsDetailsPage.verifyCreditLimitName();
    myCreditLimitsDetailsPage.clickDeleteCreditLimitButton();
});

When(/^I am on My credit limits page$/, () => {
    topMenu.navToMyAccount();
    myAccountPage.clickManageCreditLimitsButton();
});

When(/^I navigate to My Order Approvals Page$/, () => {
    topMenu.navToMyAccount();
    myAccountPage.clickAwaitingApprovalButton();
});

Then(/^Order (.+) on My Order Approvals list$/, (displayed) => {

    switch (displayed) {
        case 'is':
            logger.info("Checking that order %s is on My Order Approvals list", orderUtility.orderNumber);
            myOrderApprovalsPage.verifyOrderDisplayedOnToBeApprovedList(orderUtility.orderNumber, true);
            break;
        case 'is not':
            logger.info("Checking that order %s is not on My Order Approvals list", orderUtility.orderNumber);
            myOrderApprovalsPage.verifyOrderDisplayedOnToBeApprovedList(orderUtility.orderNumber, false);
            break;
    }
});

Then(/^I (.+) my order$/, (approvalOption) => {

    myOrderApprovalsDetailsPage.clickOnSpecificOrderNumberLink(orderUtility.orderNumber);
    switch (approvalOption) {
        case 'approve':
            myOrderApprovalsDetailsPage.clickOnApproveOrderButton();
            myOrderApprovalsDetailsPage.clickOnYesButtonOnAreYouSureModal();
            break;
        case 'reject':
            myOrderApprovalsDetailsPage.clickOnRejectOrderButton();
            myOrderApprovalsDetailsPage.enterRejectMessageAndSubmit();
            break;
    }
    myOrderApprovalsDetailsPage.verifyMyOrderApprovalsDetailsPageId();
});
