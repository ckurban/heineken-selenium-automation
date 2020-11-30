const orderUtility = require('../utils/orderUtility');

module.exports = new class NavigationUtility {

    navigateToOrderHistoryDetailPage() {
        browser.url(envConfig.url.orderHistory + orderUtility.orderNumber);
    }
    navigateToDeliveryPage(){
        browser.url(envConfig.url.delivery);

    }

    navigateToDashBoardPage(){
        browser.url(envConfig.url.dashboard);
    }

    navigateToOrderHistoryOverViewPage(){
        browser.url(envConfig.url.orderHistoryOverviewPage);
    }
};
