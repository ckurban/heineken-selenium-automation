const main = require('../../main.conf');
const merge = require('deepmerge');
const browserstack = require('browserstack-local');
const localIdentifier = `${Math.round(Math.random() * 100)}_${Date.now()}`;
const moment = require('moment');

exports.config = merge(main.config, {

    suites: {
        group1: [
            './test/features/accountSummary.feature',
            './test/features/navigation.feature',
            './test/features/productCategory.feature',
            './test/features/checkout.feature',
            './test/features/registration.feature',
            './test/features/deliveryPage.feature',
        ],
        group2: [
            './test/features/orderReview.feature',
            './test/features/salesBlockedUser.feature',
            './test/features/outOfStock.feature',
            './test/features/facet.feature',
            './test/features/userDocuments.feature',
            './test/features/resetPassword.feature',
            './test/features/basket.feature',
            './test/features/orderHistory.feature',
        ],
        group3: [
            './test/features/asm.feature',
            './test/features/pricing.feature',
            './test/features/orderConfirmation.feature',
            './test/features/payments.feature',
            './test/features/deliveryRestrictions.feature',
            './test/features/creditLimit.feature',
        ],
        isolation1: [
            './test/features/gdpr.feature',
        ],
        isolation2: [
            './test/features/getInTouch.feature',
        ],
        isolation3: [
            './test/features/search.feature',
        ],
        isolation4: [
            './test/features/orderTemplate.feature',
        ],
        isolation5: [
            './test/features/promotions.feature',
        ],
        isolation6: [
            './test/features/bundle.feature',
        ],
        isolation7:[
            './test/features/orderAmend.feature',
        ],
        isolation8:[
            './test/features/orderAmendIntegration.feature',
        ],
        isolation9:[
            './test/features/orderAmendEmail.feature',
        ],
        isolation10:[
            './test/features/orderAmendCreditLimit.feature',
        ]
    },

    capabilities: [
        {
            'browserName': 'Chrome',
            'browser_version': '70.0',
            'os': 'Windows',
            'os_version' : '10',
            maxInstances: 10,
            chromeOptions: {
                args: ['--kiosk']
            },
            'resolution': '2048x1536',
            'browserstack.debug': true,
            'browserstack.local': true,
            'browserstack.localIdentifier': localIdentifier,
            'browserstack.idleTimeout': "60",
            'project' : 'UK',
            'build' : moment().format('LLLL').toString(),
            'name': 'UK Full Regression'
        },
    ],

    logLevel: 'silent',
    baseUrl: 'https://localhost:9002/huk/en/GBP/',

    cucumberOpts: {
        tagExpression: '@uk and not @defect and not @wip',
    },

    services: ['browserstack', 'screenshots-cleanup'],

    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,

    // Code to start browserstack local before start of test
    onPrepare: function (config, capabilities) {
        console.info("Connecting BrowserStack Local...");
        return new Promise(function (resolve, reject) {
            exports.bs_local = new browserstack.Local();
            exports.bs_local.start({
                'key': exports.config.key,
                'force': 'true',
                'localIdentifier': localIdentifier
            }, function (error) {
                if (error) return reject(error);
                console.log('Connected. Now testing...');

                resolve();
            });
        });
    },

    onComplete: exitCode => {
        exports.bs_local.stop(() => ({}))
    }
});
