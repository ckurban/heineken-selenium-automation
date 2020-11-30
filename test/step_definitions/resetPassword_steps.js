const {Given, When, Then} = require('cucumber');
const mailtrap = require('../api/mailtrap/mailtrap');
const passwordResetPage = require('../pages/storefront/passwordResetPage');

let token = null;

When(/^I request password reset with my valid email on change password page$/, () => {
    passwordResetPage.enterValidEmail();
    passwordResetPage.clickRequestResetButton();
});

Then(/^I should receive an password (.+) email$/, async (subjectText) => {
    await mailtrap.retrievePasswordResetToken(subjectText).then(response => {
        token = response;
    });
});

Then(/^I click on reset password link$/, async () => {
    passwordResetPage.navigateToPasswordResetPage(token);
});

Then(/^I should see reset password page$/, () => {
    passwordResetPage.verifyResetPasswordPage();
});

