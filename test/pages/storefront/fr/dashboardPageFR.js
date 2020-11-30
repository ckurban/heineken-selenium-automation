
const dashboardPageFR =  {

    /**
     * Dashboard page FR
     */

    pageId:                                       {value : '.page-heinekenDashboardPage'},
    myAccountIcon:                                {value : 'a [class="icon icon--user"]'},
    getInTouchDropDown:                           {value : 'button[data-toggle-target=".get-in-touch__dropdown"]'},
    sendMessageButton:                            {value : 'div.get-in-touch__entry > a'},

    assertPageId: () => {
        helpers.assertPageId(dashboardPageFR.pageId.value);
    },

    clickOnMyAccountLink: () =>{
        helpers.click(dashboardPageFR.myAccountIcon.value);
    },

    clickOnGetInTouchDropDown: () => {
        helpers.clickElementFromListOfElements(dashboardPageFR.getInTouchDropDown.value, 0);
    },


    clickOnSendMessageButton: () => {
        helpers.clickElementFromListOfElements(dashboardPageFR.sendMessageButton.value, 0);
    }
};

module.exports = dashboardPageFR;
