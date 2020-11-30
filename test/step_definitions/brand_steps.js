const {Given, When, Then} = require('cucumber');
const brandPage = require('./../pages/storefront/brandPage')

When(/^I navigate to (.*) page of (.*)$/,(brand, type) => {
    brandPage.navigateToSpecificBrandPage(brand, type);
});


Then(/^I verify that the facet contains a list of (\d+) results$/,  (resultsCount) => {
    brandPage.verifyFacetContainsFiveResults(resultsCount);
});

When(/^the facet contains more than a list of (\d+) results when I click on view all$/, (resultsCount) => {
    brandPage.verifyFacetContainsMoreThanFiveResults(resultsCount);
});

Then(/^the facet contains a list of (\d+) results when I click on view less button$/, (resultsCount) => {
    brandPage.verifyFacetContainsFiveResultsAfterClickingOnViewLess(resultsCount);
});
