const discountsPage = {

    /**
     * Discounts page
     */

    pageId:                         {value: '.page-heinekenDiscountsPage'},

    assertPageId: () => {
        helpers.assertPageId(discountsPage.pageId.value);
    },


};

module.exports = discountsPage;
