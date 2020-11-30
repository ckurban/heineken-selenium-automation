const searchOverlay =  {

    /**
     * Search Overlay
     */

    searchResults: {value : '[class="ui-menu ui-widget ui-widget-content ui-autocomplete global-search__results ui-front"]'},
    searchResultsList: {value: '[class="global-search__result ui-menu-item"]'},
    productTitle: {value: '[class="product-entry__title"]'},

    collectAllSearchResults: (searchResultText) => {
        helpers.waitElementAppear(searchOverlay.searchResults.value);

        const elements = browser.element(searchOverlay.searchResults.value).$$(searchOverlay.searchResultsList.value);

        elements.forEach(element => {
            const productTitle = browser.getText(element.$(searchOverlay.productTitle.value).selector)[0];
            expect(productTitle.toLowerCase()).to.includes(searchResultText);
        })
    }
};

module.exports = searchOverlay;
