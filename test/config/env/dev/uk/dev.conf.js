const main = require('../../main.conf'),
    merge = require('deepmerge');

exports.config = merge(main.config, {

    specs: [
        './test/features/resetPassword.feature',
        './test/features/loginLogout.feature',
        './test/features/accountSummary.feature',
        './test/features/asm.feature',
        './test/features/breadcrumb.feature',
        './test/features/customer.feature',
        './test/features/deliveryPage.feature',
        './test/features/getInTouch.feature',
        './test/features/navigation.feature',
        './test/features/orderReview.feature',
        './test/features/search.feature',
        './test/features/payments.feature',
        './test/features/pricing.feature',
        './test/features/productCategory.feature',
        './test/features/productDetail.feature',
        './test/features/promotions.feature',
        './test/features/salesBlockedUser.feature',
        './test/features/basket.feature',
        './test/features/registration.feature',
        './test/features/bundle.feature',
        './test/features/checkout.feature',
        './test/features/orderConfirmation.feature',
        './test/features/gdpr.feature',
        './test/features/outOfStock.feature',
        './test/features/facet.feature',
        './test/features/userDocuments.feature',
        './test/features/orderTemplate.feature',
        './test/features/creditLimit.feature',
        './test/features/deliveryRestrictions.feature',
        './test/features/orderHistory.feature',
        './test/features/orderAmend.feature',
        './test/features/orderAmendIntegration.feature',
        './test/features/orderAmendCreditLimit.feature',
        './test/features/orderAmendEmail.feature',
    ],

    capabilities: [
        {
            'browserName': 'Chrome',
            'browser_version': '70.0',
            'os': 'Windows',
            'os_version' : '10',
            'resolution': '2048x1536',
            maxInstances: 1,
            chromeOptions: {
                 args: ['--kiosk']
				// args: ['--headless', '--disable-gpu', '--kiosk']
			},
        },
    ],

    cucumberOpts: {
        tagExpression: '@uk and not @defect and not @wip',
    },

    logLevel: 'silent',
    baseUrl: 'https://localhost:9002/huk/en/GBP/',

    services: ['selenium-standalone', 'screenshots-cleanup'],

});
