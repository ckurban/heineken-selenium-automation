const loginPageFR =  {

    /**
     * Login page FR
     */

    pageId:                            {value : '.page-login'},
    usernameInputFR:                   {value : '[class="form-control autofocus js-usernameInput"]'},
    passwordInput:                     {value : '#password'},
    errorMessage:                      {value : 'Incorrect login credentials.'},
    loginButton:                       {value : '[type="submit"]'},


    login: (userId, password) => {

        helpers.navigate('login');

        if (browser.isVisible(loginPageFR.usernameInputFR.value)) {

            if (typeof userId === 'undefined' || userId == null) {
                userId = envConfig.users.shipTo.username
            }

            if (typeof password === 'undefined' || password == null) {
                password = envConfig.users.shipTo.password
            }
            helpers.setValue(loginPageFR.usernameInputFR.value, userId);
            helpers.setValue(loginPageFR.passwordInput.value, password);
            browser.click(loginPageFR.loginButton.value);
        }
    },

};

module.exports = loginPageFR;
