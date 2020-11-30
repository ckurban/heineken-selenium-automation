const userDocumentsPage =  {

    /**
     * User Documents page
     */

    pageId:                            {value : '.page-heinekenUserDocumentPage'},
    usernameInput:                     {value : '#username'},
    passwordInput:                     {value : '#password'},
    loginButton:                       {value : '#loginForm > div.login-start > fieldset > div:nth-child(4) > button'},
    logoutLink:                        {value : '#header > div.container > div.top-header__desktop > ul > li:nth-child(4) > a'},
    errorField:                        {value : '#loginForm > fieldset > div.well.well--message.well--error'},
    errorMessage:                      {value : 'Incorrect login credentials.'},
    documentPageList:                  {value : '.unread'},
    statusCheckboxRead:                {value : '.unread:nth-child(2) label'},
    statusCheckboxUnread:              {value : '.read label'},
    statusDropdown:                    {value : '.dropdown__wrapper'},
    filterDropdown:                    {value : '.top-header__text.dropdown__trigger'},

    verifyListOfDocumentsExisting: () => {
        let documentsCount = helpers.getElementCounts(userDocumentsPage.documentPageList.value);
        if (documentsCount === 0) {
            browser.reload();
            documentsCount = helpers.getElementCounts(userDocumentsPage.documentPageList.value);
            expect(documentsCount).to.be.above(0)
        } else {
            expect(documentsCount).to.be.above(0)
        }
    },

    filterDocument: () => {

        if (userCategory === constants.userCategory.sk) {
            const filterDocDropdown = $(userDocumentsPage.filterDropdown.value).click();
            filterDocDropdown.$('a*=Faktúry').click();
        } else {
            const filterDocDropdown = $(userDocumentsPage.filterDropdown.value).click();
            filterDocDropdown.$('a*=Invoices').click();
        }

        expect(helpers.getElementCounts(userDocumentsPage.documentPageList.value)).to.satisfy(function(docNum) {
            return docNum < 6;
        });

    }

};

module.exports = userDocumentsPage;
