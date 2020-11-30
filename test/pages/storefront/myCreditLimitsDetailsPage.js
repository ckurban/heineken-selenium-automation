const myCreditLimitsDetailsPage =  {

    /**
     * My Credit Limits Details page
     */

    pageId:                             {value : '.page-heinekenPermissionDetailPage'},
    creditLimitNameField:               {value : '[class="form form--credit"] [class="credit__detail__list"]:nth-child(1) dd:nth-child(6)'},
    deleteCreditLimitButton:            {value : 'a[data-modal-target="#delete-credit-limit"]'},
    confirmCreditLimitDeletionButton:   {value : 'div#delete-credit-limit a.button--accept'},



    verifyCreditLimitName: () =>{
        let name = browser.getText(myCreditLimitsDetailsPage.creditLimitNameField.value);
        expect(name).to.equal(helpers.getCreditLimitName());
    },

    clickDeleteCreditLimitButton: () => {
        helpers.click(myCreditLimitsDetailsPage.deleteCreditLimitButton.value);
        helpers.click(myCreditLimitsDetailsPage.confirmCreditLimitDeletionButton.value);
    }
};

module.exports = myCreditLimitsDetailsPage;
