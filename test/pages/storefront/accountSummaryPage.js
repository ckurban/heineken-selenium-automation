const accountSummaryPage =  {

    /**
     * Account Summary page
     */

    pageId:                                         {value : '.page-heinekenAccountSummaryPage'},
    sendRequestToDeleteButton:                      {value : '[title="Send request to delete information"]'},
    sendRequestToShowMyDataButton:                  {value : '[title="Send request to show information"]'},

    clickRequestToDeleteDataButton: () =>{
        helpers.click(accountSummaryPage.sendRequestToDeleteButton.value, 0);
    },

    clickRequestToShowMyDataButton: () =>{
            helpers.click(accountSummaryPage.sendRequestToShowMyDataButton.value, 0);
        },

};

module.exports = accountSummaryPage;
