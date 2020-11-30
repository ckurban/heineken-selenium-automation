const page = require('../storefront/page');

const hacPage =  {

    pageId:                         {value:  '.logincontainer'},
    usernameInput:                  {value:  '[name="j_username"]'},
    passwordInput:                  {value:  '[name="j_password"]'},
    loginButton:                    {value:  '.button'},
    platformTab:                    {value:  '#platform'},
    configurationOption:            {value:  '[data-menuitem="configuration"]'},
    searchInput:                    {value:  '#props_filter input'},
    searchValue:                    {value:  'sap.interface.mock.order.simulate'},
    searchResult:                   {value:  '#props tbody tr'},
    searchResultActualValue:        {value:  '#props tbody tr input'},
    switch:                         {value:  '.onoffswitch-inner'},
    applyAll:                       {value:  '#applyAllBtn'},
    applyTick:                      {value:  '.applyIconHighOpac'},
    messageField:                   {value:  '#msg'},
    savedStatus:                    {value:  '[id="sap.interface.mock.order.simulate"] div [class="applyIcon"]'},
    messageValue:                   {value:  'Value of Key sap.interface.mock.order.simulate changed.'},


    login: () =>{

        page.open(envConfig.url.hac);
        helpers.assertPageId(hacPage.pageId.value);
        helpers.setValue(hacPage.usernameInput.value, envConfig.users.hac.username);
        helpers.setValue(hacPage.usernameInput.value, envConfig.users.hac.username);
        helpers.setValue(hacPage.passwordInput.value, envConfig.users.hac.password);
        helpers.click(hacPage.loginButton.value);
    },

    sapSimulationAction: (action) =>{

        logger.info(' ==== SAP MOCK ACTION : '+ action.toUpperCase() +' ====');

        browser.url('/'+'hac/platform/config#');
        browser.waitForEnabled(hacPage.searchInput.value);
        helpers.setValue(hacPage.searchInput.value, hacPage.searchValue.value);

        let result = browser.getAttribute(hacPage.searchResult.value, 'id');

        expect(result).to.equal(hacPage.searchValue.value);

        let actualValue = browser.getAttribute(hacPage.searchResultActualValue.value, 'value');

        switch (action){

            case 'stop':
                if (actualValue === 'false') {
                    helpers.setValue(hacPage.searchResultActualValue.value, 'true');
                    browser.click(hacPage.searchResultActualValue.value);
                    browser.keys('Tab');
                    helpers.click(hacPage.applyTick.value);
                    hacPage.verifySavedAction();

                }
                break;

            case 'start':
                if (actualValue === 'true') {
                    helpers.setValue(hacPage.searchResultActualValue.value, 'false');
                    browser.click(hacPage.searchResultActualValue.value);
                    browser.keys('Tab');
                    helpers.click(hacPage.applyTick.value);
                    hacPage.verifySavedAction();

                }
                break;

            default:
                logger.info(' ==== INCORRECT SAP ACTION CHOSEN - PLEASE CHECK YOUR ACTION !!!');
                break;

        }




    },

    verifySavedAction: () => {

        browser.waitUntil(function () {
            return browser.isVisible(hacPage.savedStatus.value) === true
        }, envConfig.defaultWaitUntilTimeout, ' HAC CHANGES NOT SAVED - PLEASE CHECK THE STEPS !!!', envConfig.defaultPollingTime);

    },



};

module.exports = hacPage;
