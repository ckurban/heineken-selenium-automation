const myAccountPage = require('./myAccountPage');

const myOrderApprovalsDetailsPage =  {
    pageId:                             {value : '.page-order-approval-details'},
    ordersToBeApprovedList:             {value : 'td[data-label="Order Number"] a'},
    buttonApproveOrder:                 {value : 'a[data-modal-target="#order-approval-modal"]'},
    buttonRejectOrder:                  {value : 'a[data-modal-target="#order-cancel-modal"]'},
    buttonYes:                          {value : 'div[id="order-approval-modal"] .button--accept'},
    rejectionMessage:                   {value: 'textarea[id="comment-cancel"]'},
    rejectMessageSubmit:                {value: 'input[value="Yes"]'},

    verifyMyOrderApprovalsDetailsPageId: () => {
        helpers.assertPageId(myOrderApprovalsDetailsPage.pageId.value);
    },

    clickOnSpecificOrderNumberLink: (orderNumber) => {
        let element = helpers.getElementFromListOfElementsWithExpectedValue(myOrderApprovalsDetailsPage.ordersToBeApprovedList.value, orderNumber);
        browser.elementIdClick(element.ELEMENT);
    },

    approveAllExistingOrders: () => {
        let exist = browser.isExisting(myOrderApprovalsDetailsPage.ordersToBeApprovedList.value);

        while (exist) {
            let element = helpers.getFirstElementFromListOfElements(myOrderApprovalsDetailsPage.ordersToBeApprovedList.value);
            browser.elementIdClick(element.ELEMENT);

            myOrderApprovalsDetailsPage.clickOnApproveOrderButton();
            myOrderApprovalsDetailsPage.clickOnYesButtonOnAreYouSureModal();
            myOrderApprovalsDetailsPage.verifyMyOrderApprovalsDetailsPageId();
            topMenu.navToMyAccount();
            myAccountPage.clickAwaitingApprovalButton();
            exist = browser.isExisting(myOrderApprovalsDetailsPage.ordersToBeApprovedList.value);
        }
    },

    clickOnApproveOrderButton: () => {
        helpers.click(myOrderApprovalsDetailsPage.buttonApproveOrder.value);
    },

    clickOnRejectOrderButton: () => {
        helpers.click(myOrderApprovalsDetailsPage.buttonRejectOrder.value);
    },

    enterRejectMessageAndSubmit: () => {
        helpers.setValueWithoutClearingForm(myOrderApprovalsDetailsPage.rejectionMessage.value, 'REJECT');
        browser.waitForVisible(myOrderApprovalsDetailsPage.rejectMessageSubmit.value);
        browser.click(myOrderApprovalsDetailsPage.rejectMessageSubmit.value);
    },

    clickOnYesButtonOnAreYouSureModal: () => {
        helpers.click(myOrderApprovalsDetailsPage.buttonYes.value);
    }
};

module.exports = myOrderApprovalsDetailsPage;