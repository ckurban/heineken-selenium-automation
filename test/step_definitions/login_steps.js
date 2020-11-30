const {Given, When, Then} = require('cucumber');
const loginPage = require('../pages/storefront/loginPage');
const loginPageFR = require('../pages/storefront/fr/loginPageFR');
const dashboardPage = require('../pages/storefront/dashboardPage');
const dashboardPageFR = require('../pages/storefront/fr/dashboardPageFR');
const cartPage = require('../pages/storefront/cartPage');
const navigationUtility = require('.././utils/navigationUtility');


Given(/^I am (.+) customer on Heineken (login|registration) site$/, (userType, page) => {
    helpers.navigate(page, userType);
});

Given(/^I am logged in as (.+) user$/, (userType) => {

    switch (userType) {
        case 'ASM':
            helpers.loginASM(envConfig.users.asmManager.username, envConfig.users.asmManager.password);
            break;

        case 'Group':
            helpers.login(envConfig.users.group.username, envConfig.users.group.password);
            break;

        case 'Customer':
            helpers.loginOpcoSpecific(envConfig.users.shipTo.username, envConfig.users.shipTo.password);
            break;

        case 'Sold To Customer':
            helpers.loginOpcoSpecific(envConfig.users.soldTo.username, envConfig.users.soldTo.password);
            break;

        case 'Blocked':
            helpers.loginOpcoSpecific(envConfig.users.soldToBlocked.username, envConfig.users.soldToBlocked.password);
            break;

        default:
            helpers.login(envConfig.users.group.username, envConfig.users.group.password);
            break;

    }
});

When(/^I enter username (.+) password (.+)$/, (username, password) => {
    loginPage.login(username, password);
});

When(/^I enter (.+) customer username password$/, (userType) => {


    switch (userCategory) {
        case constants.userCategory.spb:
            helpers.loginSPB();
            break;

        case constants.userCategory.fr:
            loginPageFR.login();
            break;

        default:
            helpers.login();
            break;
    }
});

When(/^I enter customer username password on FR$/, () => {
    loginPageFR.login();
});

When(/^I enter customer (.+) and password (.+) on FR$/, (username, password) => {
    loginPageFR.login(username, password);
});

When(/^I enter customer (.+) and password (.+) on UK$/, (username, password) => {
    helpers.login(username, password);
});

When(/^I start session with customerID as ASM$/, () => {
    loginPage.startSessionWithCustomerIdAsASM();
});

When(/^I logout over logout button$/, function () {
    loginPage.logout();
});

When(/^I click on Forgot password link$/, function () {
    loginPage.clickOnForgotPasswordLink();
});

Then(/^I should be logged in on Dashboard page$/, () => {
    dashboardPage.assertPageId();
});

Then(/^I should be logged in on Dashboard page on FR$/, () => {
    dashboardPageFR.assertPageId();
});

Then(/^I should be redirected to login page$/, () => {
    loginPage.assertLoginPage();
});

Then(/^I (should|should not) see Customer Specific Price icon in the Product Ad container for it$/, (condition) => {

    if (condition === 'should not') {
        cartPage.verifyButtonIconCustomerSpecificDisplayedForProductAdContainer(false);
    } else {
        cartPage.verifyButtonIconCustomerSpecificDisplayedForProductAdContainer(true);
    }

});


When(/^I navigated to the (.*) page$/, (page) => {
    switch (page) {
        case 'dashBoard':
            navigationUtility.navigateToDashBoardPage();
            break;

        case 'orderHistory Overview':
            navigationUtility.navigateToOrderHistoryOverViewPage();
            break;

        case 'MyAccount':
            helpers.navigate('accountSummary');
            break;

        default:
            logger.info('==== Please define the page to navigate !!!! ====');
            break;

    }


});
