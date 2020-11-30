const myOrderApprovalsPage =  {
    pageId:                             {value : '.page-order-approval-dashboard'},
    ordersToBeApprovedList:             {value : 'td[data-label="Order Number"] a'},
    emptyOrderApprovalsListMessage:     {value : '.account-section-content.content-empty'},


    verifyOrderDisplayedOnToBeApprovedList: (orderNumber, displayed) => {
        let element, orderApprovalsListIsEmpty = browser.isExisting(myOrderApprovalsPage.emptyOrderApprovalsListMessage.value);

        if(!orderApprovalsListIsEmpty) {
            element = helpers.getElementFromListOfElementsWithExpectedValue(myOrderApprovalsPage.ordersToBeApprovedList.value, orderNumber);
        }

        if(displayed) {
            should.not.equal(element, undefined);
            let elementDisplayed = browser.elementIdDisplayed(element.ELEMENT).value;
            expect(elementDisplayed).to.be.true;
        } else {
            // no element with given order number was found in the list
            should.equal(element, undefined);
        }

    },

    clickOnOrderNumberLink: (orderNumber) => {
        let element = helpers.getElementFromListOfElementsWithExpectedValue(myOrderApprovalsPage.ordersToBeApprovedList.value, orderNumber);
        browser.elementIdClick(element.ELEMENT);
    }
};

module.exports = myOrderApprovalsPage;