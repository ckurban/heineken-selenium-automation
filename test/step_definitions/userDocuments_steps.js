const {Given, When, Then} = require('cucumber');
const userDocumentsPage = require('../pages/storefront/userDocumentsPage');

When(/^I should be able to see list of documents$/, () => {
    userDocumentsPage.verifyListOfDocumentsExisting();
});

When(/^I can filter documents by type through the dropdown$/, () => {
    userDocumentsPage.filterDocument();
});