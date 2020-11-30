const main = require('../../main.conf');
const merge = require('deepmerge');
const user = null;
const i18n = require('i18n');

let tags, tag;

exports.config = merge(main.config, {

    specs: [
        // './test/features/basket.feature',
        // './test/features/search.feature',
        // './test/features/bundle.feature',
        // './test/features/salesBlockedUser.feature',
        // './test/features/checkout.feature',
        // './test/features/orderTemplate.feature',
        // './test/features/payments.feature',
        // './test/features/creditLimit.feature',
        // './test/features/gdpr.feature',
        // './test/features/loginLogout.feature',
        // './test/features/registration.feature',
        // './test/features/resetPassword.feature',
        // './test/features/asm.feature',
        // './test/features/getInTouch.feature',
        // './test/features/promotions.feature',
        // './test/features/breadcrumb.feature',
        // './test/features/customer.feature',
        './test/features/**/*.feature',
    ],

    suites:{
        group1:[
            // './test/features/loginLogout.feature',
            // './test/features/registration.feature',
            // './test/features/accountSummary.feature',
            // './test/features/asm.feature',
            // './test/features/breadcrumb.feature',
            // './test/features/bundle.feature',
            // './test/features/creditLimit.feature',
            // './test/features/customer.feature',
            // './test/features/deliveryPage.feature',
            // './test/features/gdpr.feature',
            // './test/features/getInTouch.feature',
            // './test/features/checkout.feature',
        ],
        group2:[
            // './test/features/basket.feature',
            // './test/features/navigation.feature',
            // './test/features/orderReview.feature',
            // './test/features/orderReviewVAT.feature',
            // './test/features/search.feature',
            // './test/features/orderTemplate.feature',
            // './test/features/payments.feature',
            // './test/features/pricing.feature',
            // './test/features/productCategory.feature',
            // './test/features/productDetail.feature',
            // './test/features/promotions.feature',
            // './test/features/resetPassword.feature',
            // './test/features/salesBlockedUser.feature',
        ]

    },

    capabilities: [
        {
            'browserName': 'Chrome',
            'browser_version': '70.0',
            'os': 'Windows',
            'os_version' : '10',
            maxInstances: 1,
            chromeOptions: {
                // args: ['--headless', '--disable-gpu', '--window-size=1600,1200']
            }
            // 'resolution' : '1600x1200',
            // 'browserstack.local': true,
            // 'browserstack.debug': true,
            // 'browserstack.localIdentifier': localIdentifier,
            // 'browserstack.idleTimeout':"30",
        },
    ],

    logLevel: 'silent',

    baseUrl: 'https://accdirect.heineken.co.uk/huk/en/GBP/',

    cucumberOpts: {
        tags: ['@uk', '~@spb', '~@defect', '~@disabledOnPROD', '~@WIP'],
    },

    services: ['selenium-standalone', 'screenshots-cleanup'],
    // services: ['browserstack', 'screenshots-cleanup'],
    // user: process.env.BROWSERSTACK_USERNAME,
    // key: process.env.BROWSERSTACK_ACCESS_KEY,

    // Code to start browserstack local before start of test
    // onPrepare: function (config, capabilities) {
    //     console.log("Connecting BrowserStack Local...");
    //     return new Promise(function (resolve, reject) {
    //         exports.bs_local = new browserstack.Local();
    //         exports.bs_local.start({
    //             'key': exports.config.key,
    //             'force': 'true',
    //             'localIdentifier': localIdentifier
    //         }, function (error) {
    //             if (error) return reject(error);
    //             console.log('Connected. Now testing...');
    //
    //             resolve();
    //         });
    //     });
    // },

    // Code to stop browserstack local after end of test
    // after: function (capabilties, specs) {
    //     exports.bs_local.stop(function() {});
    // },

    before: function () {

        i18n.configure({
            directory: './test/config/locales',
            locales: ['en'],
            fallbacks: {'fr': 'en'},
            defaultLocale: 'en'
        });

        const chai = require('chai'); //eslint-disable-line no-var
        const helpers = require('../../../../utils/helpers');
        const topMenu = require('../../../../utils/topMenu');
        global.envConfig = require('./testData');
        global.constants = require('../../../../utils/constants');
        global.expect = chai.expect;
        global.should = chai.should();
        global.helpers = helpers;
        global.topMenu = topMenu;
        global.userCategory = user;
        global.scenarioTags = tags;
        global.scenarioTag = tag;
        global.logger = require('winston');
        global.i18n = i18n;
    }
});
