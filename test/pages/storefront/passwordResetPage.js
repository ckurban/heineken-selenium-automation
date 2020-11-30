const browserWaitUtility = require('../../utils/browserWaitUtility');

const passwordResetPage = {

    /**
     * Password Reset page
     */

    pageId:                 {value: '.page-updatePasswordPage'},
    emailInput:             {value: '[id="email"]'},
    resetPasswordButton:    {value: '[id="submitPasswordResetRequest"]'},
    restartProcessButton:   {value: '[id="backToPasswordResetRequest"]'},

    navigateToPasswordResetPage: (token) => {
        browser.url(token);
    },

    enterValidEmail: () => {
        browserWaitUtility.waitUntilDOMCompletelyLoaded();
        browser.click(passwordResetPage.emailInput.value);
        browser.clearElement(passwordResetPage.emailInput.value);
        browser.keys(envConfig.users.soldTo.username);

    },

    clickRequestResetButton:  () => {
        browser.click(passwordResetPage.resetPasswordButton.value);
    },

    verifyResetPasswordPage:() =>{
        helpers.assertPageId(passwordResetPage.pageId.value);
    }
};

module.exports = passwordResetPage;
