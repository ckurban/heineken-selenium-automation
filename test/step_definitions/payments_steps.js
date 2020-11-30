const {Given, When, Then} = require('cucumber');
const myAccountPage = require('../pages/storefront/myAccountPage');
const topMenu = require('.././utils/topMenu');
const paymentGatewayPage = require('../pages/storefront/paymentGatewayPage');

When(/^I make a payment over the trade summary$/, () => {
    topMenu.navToMyAccount();
    myAccountPage.makePaymentOverTradeSummary();
});

When(/^I make a payment over the selected trade account$/, () => {
    topMenu.navToMyAccount();
    myAccountPage.makePaymentOverTradeAccount();
});

Then(/^I should see success message on your account summary page$/, () => {
    myAccountPage.verifyPaymentAcceptance();

});

Then(/^I am directed to the Ingenico Portal$/, () => {
    expect(browser.getTitle()).to.equal('Test HUK payment gateway');
});

Then(/^can make a payment$/, () => {
    browser.click('input.NCOLINIM');       //clicking on Mastero
    paymentGatewayPage.fillOutCardDetails();
    paymentGatewayPage.submitPayment();
    paymentGatewayPage.clickOk();
});
