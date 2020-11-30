const browserTextUtility = require('../../../utils/browserTextUtility');
const accountSummaryPageFR =  {

    /**
     * Account Summary page FR
     */

    pageId:                              {value : '.page-heinekenAccountSummaryPage'},
    myAccountTitle:                      {value : '#main > div > div.module > h2'},
    myAccountTitleText:                  {value : 'Mon compte'},


    assertMyAccountTitle: () =>{
        let actual = browserTextUtility.getText(accountSummaryPageFR.myAccountTitle.value);
        expect(actual).to.equal(accountSummaryPageFR.myAccountTitleText.value);
    }

};

module.exports = accountSummaryPageFR;
