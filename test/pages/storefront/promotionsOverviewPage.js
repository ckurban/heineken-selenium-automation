const promotionsOverviewPage =  {

    /**
     * Promotions Overview page
     */

    pageId:                             {value : '.page-promotionOverviewPage'},
    firstPromotionButton:               {value : '.promotion-list div div a'},

    clickOnFirstPromotion:() =>{
        helpers.clickElementFromListOfElements(promotionsOverviewPage.firstPromotionButton.value, 0);
    },


};

module.exports = promotionsOverviewPage;
