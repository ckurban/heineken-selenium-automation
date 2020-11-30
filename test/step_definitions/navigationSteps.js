const {Given, When, Then} = require('cucumber');
const dashboardPage = require('../pages/storefront/dashboardPage');
const topMenu = require('../utils/topMenu');

Then(/^I should see below written footer items$/, (table) => {
    data = table.rows();
    dashboardPage.verifyFooter(data);
});

When(/^I click on an item in the header menu$/, () => {
    topMenu.clickMenuItems();
});

