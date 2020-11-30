const brandPage = {

    facetList: {value: '[class="list list--related-categories"]'},
    viewAllButton: {value: 'button=View all'},
    viewLessButton: {value: 'button=View less'},

    navigateToSpecificBrandPage: (brand, type) => {
        const brandEndpoint = 'Brands/' + type + '/' + brand + '/c/' + brand;
        browser.url(helpers.getUrl() + brandEndpoint)
    },

    verifyFacetContainsFiveResultsAfterClickingOnViewLess: (resultsCount) => {
        helpers.click(brandPage.viewLessButton.value);
        brandPage.verifyFacetContainsFiveResults(resultsCount);
    },

    verifyFacetContainsFiveResults: (resultsCount) => {
        helpers.waitElementEnabled(brandPage.facetList.value);
        const length = browser.element(brandPage.facetList.value).$$('[class="list__item"]').length;
        expect(length).to.equal(resultsCount)
    },

    verifyFacetContainsMoreThanFiveResults: (resultsCount) => {
        helpers.click(brandPage.viewAllButton.value);
        const length = browser.element(brandPage.facetList.value).$$('[class*="list__item"]').length;
        browser.waitUntil(() => {
           return expect(length).to.be.above(resultsCount);
        }, envConfig.defaultWaitUntilTimeout, 'The Facet contains less than or equal to 5 results');
    },
};

module.exports = brandPage;

