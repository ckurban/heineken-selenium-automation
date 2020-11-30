const checkoutReviewPage = require("../pages/storefront/checkoutReviewPage");
const {Given, When, Then} = require('cucumber');


When(/^a value is entered for the keglines$/, () => {
    checkoutReviewPage.enterKeglineValues();
});