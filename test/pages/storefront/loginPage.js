const browserTextUtility = require('../../utils/browserTextUtility');
const loginPage =  {

    /**
     * Login page
     */

    pageId:                            {value : '.page-login'},
    asmURL:                            {value : 'login?asm=true'},
    dashboardTitle:                    {value : 'Dashboard | Heineken B2B UK Site'},
    usernameInput:                     {value : '#username'},
    passwordInput:                     {value : '#password'},
    usernameInputASM:                  {value : '[id="asmLoginForm"] input[name="username"]'},
    passwordInputASM:                  {value : '[id="asmLoginForm"] input[name="password"]'},
    customerIDInputField:              {value : 'div.ASM_input_holder.customerId input.ASM-input.ui-autocomplete-input'},
    foundCustomerDropDown:             {value : '[id^="ui-id-"] span[class="email"]'},
    loginButton:                       {value : '[type="submit"]'},
    loginButtonASM:                    {value : '[id="asmLoginForm"] button[type="submit"]'},
    startSessionButton:                {value : '#_asmPersonifyForm fieldset  button'},
    logoutLink:                        {value : '#header > div.container > div.top-header__desktop > ul > li:nth-child(4) > a'},
    forgotPasswordLink:                {value : '[class="form__link"]'},
    errorField:                        {value : '#loginForm > fieldset > div.well.well--message.well--error'},
    errorMessage:                      {value : 'Incorrect login credentials.'},


    login: (username, password) => {

        if ( typeof username === 'undefined' || username == null){
            username = envConfig.users.shipTo.username
        }

        if ( typeof password === 'undefined' || password == null){
            password = envConfig.users.shipTo.password

        }
        helpers.setValue(loginPage.usernameInput.value, username);
        helpers.setValue(loginPage.passwordInput.value, password);
        browser.click(loginPage.loginButton.value);
    },

    loginASM: (username, password) => {

        username = helpers.validateAndGetUsername(username);
        password = helpers.validateAndGetPassword(password);

        helpers.setValue(loginPage.usernameInputASM.value, username);
        helpers.setValue(loginPage.passwordInputASM.value, password);
        browser.click(loginPage.loginButtonASM.value);
    },

    startSessionWithCustomerIdAsASM: () => {
        loginPage.enterCustomerID();
        loginPage.assertCustomerAsASM();
        loginPage.clickOnFoundUser();
        loginPage.clickStartSession();
    },

    enterCustomerID: (username) => {
        username = helpers.validateAndGetUsername(username);
        helpers.setValue(loginPage.customerIDInputField.value, username);
    },

    clickOnForgotPasswordLink: () => {
        helpers.click(loginPage.forgotPasswordLink.value);
    },

    clickOnFoundUser: () => {
        helpers.click(loginPage.foundCustomerDropDown.value);
    },

    clickStartSession: () => {
        helpers.click(loginPage.startSessionButton.value);
    },

    assertCustomerAsASM: (username) => {
        username = helpers.validateAndGetUsername(username);
        let email = browserTextUtility.getText(loginPage.foundCustomerDropDown.value);
        expect(email).to.equal(username);
    },

    assertLoginPage: () => {
        let usernameInputExist = browser.isExisting(loginPage.usernameInput.value);
        expect(usernameInputExist).to.equal(true);
    },

    logout: () => {
        browser.scroll(0, 0);
        helpers.click(loginPage.logoutLink.value);
        browser.waitForExist(loginPage.usernameInput.value);
    }

};

module.exports = loginPage;
